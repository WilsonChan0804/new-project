// My Home Adventure: paper-style 2D characters in the 3D home.
// The cats jump onto furniture, crawl under beds and sofas, find the hidden friends,
// and when everyone is found the birthday party starts in the living room.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { HorizontalTiltShiftShader } from 'three/addons/shaders/HorizontalTiltShiftShader.js';
import { VerticalTiltShiftShader } from 'three/addons/shaders/VerticalTiltShiftShader.js';
import { VignetteShader } from 'three/addons/shaders/VignetteShader.js';
import { buildWorld, world, TEX, X, Z, S, ROOMS, DOORS, FLAT, roomAt, groundAt, blocked, free, camHit } from './world.js';
import { makeRoomFx } from './roomfx.js';
import { environment } from './hifi.js';
import { makeMusic } from './music.js';
import { HIFI } from './world.js';
import { makeChores } from './chores.js';
import { makePaperItems } from './paperize.js';
import { makeDoorSigns } from './signs.js';
import { makeMagic } from './magic.js';

// ---------------------------------------------------------------- the birthday (to fill in later)
const BIRTHDAY = { name: '', message: '' };
const CAT_NAMES = ['White kitty', 'Ginger kitty'];   // the real names go here

const canvas = document.getElementById('c');
const TOUCH = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window || /[?&]touch/.test(location.search);
if (TOUCH) document.body.classList.add('touch');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, TOUCH ? 1.5 : 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = HIFI ? .97 : 1.05;

const scene = new THREE.Scene();
buildWorld();
scene.add(world.group);
scene.background = TEX.sky;
scene.fog = new THREE.Fog('#b9d4e6', 20, 72);
const hemi = new THREE.HemisphereLight('#cfe0ff', '#9a7458', HIFI ? .52 : .8);
if (HIFI) environment(renderer, scene);
const sun = new THREE.DirectionalLight('#ffd6a0', 3.1);
sun.position.set(X(-250), 7.5, Z(80)); sun.target.position.set(X(420), 0, Z(430));
sun.castShadow = true; sun.shadow.mapSize.set(TOUCH ? 2048 : 4096, TOUCH ? 2048 : 4096); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; sun.shadow.radius = 3;
Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 });
scene.add(hemi, sun, sun.target);

// ---------------------------------------------------------------- paper characters
const SPR = document.body.dataset.sprites ?? '../paper/';
const loader = new THREE.TextureLoader();
function paper(src, { cw, ch, cols = 8, m, foot = 2, shadow = .5, ghost: seeThrough = true }) {
  const tex = loader.load(src); tex.colorSpace = THREE.SRGBColorSpace; tex.repeat.set(1 / cols, 1);
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: .3, roughness: 1, side: THREE.DoubleSide });
  const geo = new THREE.PlaneGeometry(cw * m, ch * m); geo.translate(0, ch * m / 2 - foot * m, 0);
  const mesh = new THREE.Mesh(geo, mat);
  // seen through furniture: a soft glowing copy that only draws where something is in front
  const ghost = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, color: '#fff2c0', transparent: true, opacity: .55, alphaTest: .3, depthWrite: false, depthFunc: THREE.GreaterDepth }));
  ghost.renderOrder = 20; if (seeThrough) mesh.add(ghost);
  const card = new THREE.Group(); card.add(mesh);          // turns like a card when the facing changes
  const pivot = new THREE.Group(); pivot.add(card);        // faces the camera
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(shadow, shadow * .5), new THREE.MeshBasicMaterial({ map: TEX.blob, transparent: true, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2;
  const g = new THREE.Group(); g.add(pivot); scene.add(g, sh);
  const p = { tex, mat, mesh, card, pivot, g, sh, cols, rows: 1, face: 0, faceA: 0 };
  const img = new Image(); img.onload = () => { p.rows = Math.round(img.height / ch); tex.repeat.set(1 / cols, 1 / p.rows); }; img.src = src;
  p.frame = i => tex.offset.set((i % cols) / cols, 1 - (Math.floor(i / cols) + 1) / p.rows);
  return p;
}
function placePaper(p, px, py, y, ground, dt, { sx = 1, sy = 1, hop = 0 } = {}) {
  p.faceA += (p.face - p.faceA) * Math.min(1, dt * 14);   // the paper flip
  p.card.rotation.y = p.faceA;
  p.mesh.scale.set(sx, sy, 1);
  p.g.position.set(X(px), y + hop, Z(py));
  p.pivot.rotation.set(-cam.pitch * .25, cam.yaw, 0, 'YXZ');
  p.sh.position.set(X(px), ground + .012, Z(py));
  const k = Math.max(.35, 1 - (y + hop - ground) * .9); p.sh.scale.set(k, k, 1); p.sh.material.opacity = k;
}

// ---------------------------------------------------------------- the cats
const A = { idle: [0, 1, 2, 3, 4, 5, 6, 7], walk: [8, 9, 10, 11, 12, 13, 14, 15], run: [16, 17, 18, 19, 20, 21, 22, 23], down: [24, 25, 26, 27, 28, 29], up: [42, 43, 44, 45, 46, 47], sit: [48], lie: [49], happy: [50], meow: [51], sleep: [52] };
const CAT_M = .004, STRIDE = { walk: .4, v: .34, run: .64 }, SPEED = [.85, 1.8];
const GRAV = 15, JUMP = 5.7, BODY = .28, CROUCH = .15;
function makeCat(src, px, py, name, pitch) {
  return { name, pitch, energy: 100, rest: false, nap: false, lunge: 0, p: paper(src, { cw: 128, ch: 104, m: CAT_M, shadow: .36 }), px, py, y: 0, vy: 0, air: false, crouch: 0, crouchT: 0, dir: 'right', hx: 1, moving: false, run: false, dist: 0, still: 0, t: 0, squash: 0, act: null, actT: 0 };
}
let cat = makeCat(SPR + 'cat1.png', 415, 712, CAT_NAMES[0], 1.1), pal = makeCat(SPR + 'cat2.png', 395, 732, CAT_NAMES[1], .9);
const CATS = [cat, pal];   // fixed order for the energy bars; `cat` is the one you control
let chores = null;
const trail = [];
function catFrame(c) {
  const cyc = (len, set) => set[Math.floor(((c.dist / len) % 1) * set.length) % set.length];
  if (c.act) return A[c.act][0];
  if (c.air) {
    if (c.dir === 'up' || c.dir === 'down') return A[c.dir][c.vy > 0 ? 1 : 4];
    return A.run[c.vy > 0 ? 3 : 5];
  }
  if (c.moving) {
    if (c.dir === 'up' || c.dir === 'down') return cyc(c.run ? STRIDE.v * 1.4 : STRIDE.v, A[c.dir]);
    return c.run && c.crouch < .5 ? cyc(STRIDE.run, A.run) : cyc(STRIDE.walk, A.walk);
  }
  if (c.nap || c.still > 18) return A.sleep[0];
  if (c.still > 11) return A.lie[0];
  if (c.still > 6) return A.sit[0];
  if (c.dir === 'up' || c.dir === 'down') return A[c.dir][0];
  return A.idle[Math.floor(c.t * 8) % 8];
}
function drawCat(c, dt) {
  c.p.frame(catFrame(c));
  c.p.face = c.hx < 0 ? Math.PI : 0;
  c.squash = Math.max(0, c.squash - dt * 5);
  const cr = c.crouch, sq = c.squash; c.lunge = Math.max(0, c.lunge - dt * 4);
  placePaper(c.p, c.px, c.py, c.y, groundAt(c.px, c.py, c.y + .01), dt, { sx: 1 + cr * .12 + sq * .18 + c.lunge * .3, sy: 1 - cr * .42 - sq * .22 + (c.air ? .06 : 0) });
}

// ---------------------------------------------------------------- the little friends
// where they hide (plan px, height m) and where they wait for the party
const FRIENDS = [
  { id: 'kappa', name: 'Kappa Doll', src: 'kappa-doll.png', px: 684, py: 326, y: .12, seat: [212, 445, .5], hint: 'Kappa loves water...', clues: ['Kappa loves water...', 'I can hear dripping somewhere with shiny tiles.', 'Splish splash! Look in the Bathroom.'],
    lines: ['Splash! Oh, you found me!', 'I was keeping cool in the bathtub. Is it party time already?', "Hmm... the tables and the sofa are so messy. Claws out! Stand next to things that don't belong and press E to swipe them away.", "I'll come with you and help tidy up as we go!"],
    info: { about: 'A little water sprite with a leaf hat and a tiny satchel. Always a bit damp, always smiling.', likes: 'Cucumbers, bubble baths and splashing in puddles', spot: 'Keeping cool in the bathtub', skill: 'Swipes clutter off tables in a flash' } },
  { id: 'brown', name: 'Brown Doll', src: 'brown-doll.png', px: 731, py: 226, y: 2.13, seat: [212, 500, .5], hint: 'Brown loves high places...', clues: ['Brown loves high places...', 'Brown wanted to sleep where the grown-ups sleep, but higher than the bed.', 'Climb up high in the Master Bedroom!'],
    lines: ['Wow, you climbed all the way up here!', 'I was looking for the birthday decorations up high.', 'Did you notice? Some things have moved. Walk into them to push them back into their dotted outlines.', "If you get tired, eat at your bowls or take a nap. I'll tag along and help!"],
    info: { about: 'A fluffy, toothy bunny-ish plush with a red bow tie. Very brave about heights.', likes: 'Climbing, bow ties and birthday cake', spot: 'Up on top of the wardrobe in the Master Bedroom', skill: 'Pushes things back where they belong' } },
];
const DOLL_A = { idle: [0, 1, 2, 3, 4, 5, 6, 7], walk: [16, 17, 18, 19, 20, 21, 22, 23], sit: [56], happy: [57], cheer: [59], face: 64, smile: 65 };
for (const f of FRIENDS) {
  f.p = paper(SPR + f.src, { cw: 176, ch: 176, m: .003, foot: 5, shadow: .33, ghost: false });
  f.found = false; f.t = Math.random() * 5; f.cheer = 0;
  f.sparkle = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(24 * 3), 3)),
    new THREE.PointsMaterial({ map: TEX.glow, size: .09, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: '#fff1a8' }));
  f.sparkle.frustumCulled = false; scene.add(f.sparkle);
}
for (const f of FRIENDS) f.room = roomAt(f.px, f.py);
const state = { clue: 1, clueT: 0, found: 0, party: false, partyPending: false, cut: false, checkParty: false };

// ---------------------------------------------------------------- camera
const camera = new THREE.PerspectiveCamera(30, 16 / 9, .05, 80);
const PRESETS = {
  paper: { fov: 31, back: 2.9, up: 1.32, look: .3, ahead: .05 },      // paper view: low and close, like a stage seen from the front
  cat:   { fov: 58, back: .9, up: .25, look: .22, ahead: 1.4 },      // the cat's own eye level
  party: { fov: 40, back: 4.4, up: 2.6, look: .75, ahead: .3, at: [200, 470] },
  over:  { fov: 34, back: 8.5, up: 11.5, look: 0, ahead: 0, at: [410, 400] },
};
// two heights for the paper view: 'side' (low, close, the default) and 'high' (the older view from above)
const VIEWS = { side: { ...PRESETS.paper }, high: { fov: 30, back: 3.3, up: 2.9, look: .2, ahead: -.15 } };
let viewH = (() => { try { return localStorage.getItem('view2') === 'high' ? 'high' : 'side'; } catch (e) { return 'side'; } })();
Object.assign(PRESETS.paper, VIEWS[viewH]);
const cam = { mode: 'paper', yaw: 0, yawT: 0, inYaw: null, auto: true, autoT: 0, manualT: 0, blockedT: 0, pitch: .5, pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 30, snap: true, fy: 0 };
// how far (m) from the cat, going towards the camera, until the line leaves the room the cat is in
const LINKS = { living: ['balcony'], balcony: ['living'] };
function roomExit(fx, fz, maxD) {
  const id = roomAt(cat.px, cat.py); if (!id) return maxD;
  const rects = [...ROOMS[id].floor, ...(LINKS[id] || []).flatMap(k => ROOMS[k].floor), ...DOORS];
  let d = 0;
  for (; d < maxD; d += .05) { const px = cat.px + fx * d / S, py = cat.py + fz * d / S; if (!rects.some(r => px >= r[0] - 2 && px <= r[2] + 2 && py >= r[1] - 2 && py <= r[3] + 2)) break; }
  return d;
}
// how much stands between a camera at this angle and the cat (furniture counts fully, walls a little)
function viewCost(yaw) {
  const p = PRESETS.paper, fx = Math.sin(yaw), fz = Math.cos(yaw), tx = X(cat.px), tz = Z(cat.py), fy = groundAt(cat.px, cat.py, cat.y + .01);
  const c = { x: tx + fx * p.back, y: p.up + fy, z: tz + fz * p.back };
  let cost = 0;
  for (const h of [.08, .22]) {
    const q = { x: tx, y: cat.y + h, z: tz };
    for (const s of world.solids) {
      if (s.y1 < cat.y + .1 || (s.r[2] - s.r[0]) * (s.r[3] - s.r[1]) < 30) continue;
      if (viewH === 'side' && roomAt((s.r[0] + s.r[2]) / 2, (s.r[1] + s.r[3]) / 2) !== roomAt(cat.px, cat.py)) continue;   // cut away by the camera
      const wall = s.y1 > 3;
      if (wall) continue;
      if (segHitsBox(c, q, { x: X(s.r[0]), y: s.y0, z: Z(s.r[1]) }, { x: X(s.r[2]), y: s.y1, z: Z(s.r[3]) })) cost += 1;
    }
    for (const w of world.walls) if (segHitsBox(c, q, { x: X(w.r[0]), y: 0, z: Z(w.r[1]) }, { x: X(w.r[2]), y: 2.4, z: Z(w.r[3]) })) cost += .35;
  }
  return cost;
}
function autoCamera(dt) {
  if (cam.manualT > 0) cam.manualT -= dt;
  if (!cam.auto || cam.mode !== 'paper' || cam.manualT > 0 || state.party || state.cut) return;
  cam.autoT -= dt; if (cam.autoT > 0) return;
  cam.autoT = .3;
  const now = viewCost(cam.yawT);
  if (now < 1) { cam.blockedT = 0; return; }
  cam.blockedT += .3; if (cam.blockedT < .6) return;
  let best = cam.yawT, bc = now;
  for (let k = 1; k < 8; k++) for (const sgn of [1, -1]) {
    if (k > 4) continue;
    const y = cam.yawT + sgn * k * Math.PI / 4, c = viewCost(y) + k * .25;
    if (c < bc - .8) { bc = c; best = y; }
  }
  if (best !== cam.yawT) { cam.yawT = best; cam.autoT = 1.6; cam.blockedT = 0; }
}
function updateCamera(dt) {
  const cc = window.game?.customCam;   // a fixed camera for screenshots: [px, py, yaw, distance, height]
  if (cc) { const [px, py, yw, d, hh] = cc; camera.fov = 40; camera.near = .05; camera.updateProjectionMatrix(); camera.position.set(X(px) + Math.sin(yw) * d, hh, Z(py) + Math.cos(yw) * d); camera.lookAt(X(px), 0, Z(py)); return; }
  autoCamera(dt);
  cam.yaw += (cam.yawT - cam.yaw) * (cam.snap ? 1 : Math.min(1, dt * 6));
  const p = PRESETS[cam.mode], fx = Math.sin(cam.yaw), fz = Math.cos(cam.yaw);
  const tx = p.at ? X(p.at[0]) : X(cat.px), tz = p.at ? Z(p.at[1]) : Z(cat.py);
  // follow the height of what the cat stands on, not every little hop
  const gy = p.at ? 0 : groundAt(cat.px, cat.py, cat.y + .01);
  cam.fy += ((cat.air ? Math.max(gy, cam.fy) : gy) - cam.fy) * (cam.snap ? 1 : Math.min(1, dt * 3));
  // the low camera comes closer instead of ending up inside furniture or a wall
  const narrow = cam.mode === 'paper' ? Math.max(1, 1 + (1.3 - camera.aspect) * .7) : 1;
  let back = p.back * narrow;
  if (cam.mode === 'cat') for (let b = .25; b <= back; b += .05) if (camHit(tx + fx * b, tz + fz * b, p.up + cam.fy)) { back = Math.max(.25, b - .08); break; }
  cam.back = cam.snap || cam.back === undefined ? back : cam.back + (back - cam.back) * Math.min(1, dt * (back < cam.back ? 12 : 3));
  const pos = new THREE.Vector3(tx + fx * cam.back, p.up * (narrow > 1 ? (1 + (narrow - 1) * .9) : 1) + cam.fy, tz + fz * cam.back);
  const look = new THREE.Vector3(tx - fx * p.ahead, p.look + cam.fy, tz - fz * p.ahead);
  const a = cam.snap ? 1 : Math.min(1, dt * 4.5);
  cam.pos.lerp(pos, a); cam.look.lerp(look, a); cam.fov += (p.fov - cam.fov) * a; cam.snap = false;
  camera.position.copy(cam.pos); camera.lookAt(cam.look); camera.fov = cam.fov;
  // cutaway: in the low view, nothing between the camera and the edge of the cat's room is drawn,
  // so the next room's furniture never blocks the view (like the open side of a doll's house)
  // and in this room too, whatever stands between the camera and a little in front of the cat is cut away
  // (not just faded), as long as the floor at the bottom of the screen is still drawn
  let near = .05;
  if (cam.mode === 'paper' && viewH === 'side' && !p.at) {
    const ex = roomExit(fx, fz, cam.back), dw = cam.back - ex;
    if (dw > .05) near = Math.max(near, dw * Math.cos(cam.pitch) - .12);
    const vd = new THREE.Vector3().subVectors(cam.look, cam.pos).normalize();
    const catDepth = new THREE.Vector3(X(cat.px), cat.y + .15, Z(cat.py)).sub(cam.pos).dot(vd);
    const half = THREE.MathUtils.degToRad(cam.fov) / 2, h = cam.pos.y - Math.min(cam.fy, cat.y);
    const floorDepth = h / Math.sin(Math.min(1.5, cam.pitch + half)) * Math.cos(half);   // the floor at the bottom edge of the screen
    let cut = Math.min(catDepth - .85, floorDepth - .15);
    for (const k of [pal, ...FRIENDS.filter(f => f.found)]) cut = Math.min(cut, new THREE.Vector3(X(k.px), k.y + .15, Z(k.py)).sub(cam.pos).dot(vd) - .3);   // never slice a friend
    near = Math.max(near, cut);
  }
  cam.near = cam.near === undefined ? near : cam.near + (near - cam.near) * Math.min(1, dt * 8);
  camera.near = cam.near; camera.updateProjectionMatrix();
  const d = new THREE.Vector3().subVectors(cam.look, cam.pos); cam.pitch = Math.atan2(-d.y, Math.hypot(d.x, d.z));
}

// walls and tall furniture between the camera and the cat get out of the way
function segHitsBox(p, q, mn, mx) {
  let t0 = 0, t1 = 1;
  for (const k of ['x', 'y', 'z']) {
    const d = q[k] - p[k];
    if (Math.abs(d) < 1e-9) { if (p[k] < mn[k] || p[k] > mx[k]) return false; continue; }
    let a = (mn[k] - p[k]) / d, b = (mx[k] - p[k]) / d; if (a > b) [a, b] = [b, a];
    t0 = Math.max(t0, a); t1 = Math.min(t1, b); if (t0 > t1) return false;
  }
  return true;
}
function updateWalls(dt) {
  const p = PRESETS[cam.mode], tx = p.at ? X(p.at[0]) : X(cat.px), tz = p.at ? Z(p.at[1]) : Z(cat.py), ty = p.at ? 0 : cat.y;
  const fx = Math.sin(cam.yaw), fz = Math.cos(cam.yaw), lx = fz, lz = -fx;
  const samples = [];
  for (const back of [0, .7, 1.3]) for (const side of [-.75, -.38, 0, .38, .75]) samples.push(new THREE.Vector3(tx + fx * back + lx * side, ty + .15, tz + fz * back + lz * side));
  samples.push(new THREE.Vector3(tx, ty + .35, tz));
  // furniture only fades when it hides a cat or a friend being looked for
  const cats = [cat, pal].map(k => new THREE.Vector3(X(k.px), k.y + .12, Z(k.py)));
  const nf = nearFriend(); if (nf) cats.push(new THREE.Vector3(X(nf.px), nf.y + .15, Z(nf.py)));
  const c = camera.position, over = cam.mode === 'over';
  for (const w of world.walls) {
    const r = w.r, mn = { x: X(r[0]), y: 0, z: Z(r[1]) }, mx = { x: X(r[2]), y: 2.4, z: Z(r[3]) };
    if (!over && samples.some(q => segHitsBox(c, q, mn, mx))) w.hold = .4; else w.hold = (w.hold || 0) - dt;
    const goal = over ? .42 : w.hold > 0 ? .06 : 1;
    w.h += (goal - w.h) * Math.min(1, dt * 7); w.g.scale.y = w.h; w.g.visible = w.h > .02;
  }
  for (const o of world.occluders) {
    const r = o.r, mn = { x: X(r[0]), y: 0, z: Z(r[1]) }, mx = { x: X(r[2]), y: o.top, z: Z(r[3]) };
    const goal = !over && !window.game?.customCam && (cats.some(q => segHitsBox(c, q, mn, mx)) || (o.top > 1.2 && samples.some(q => segHitsBox(c, q, mn, mx)))) ? .12 : 1;
    if (Math.abs(goal - o.o) < .002) continue;
    o.o += (goal - o.o) * Math.min(1, dt * 7);
    for (const m of o.meshes) m.traverse(k => { if (k.isMesh) { k.material.opacity = o.o; k.material.depthWrite = o.o > .9; if (k.userData.glow !== undefined) k.material.emissiveIntensity = k.userData.glow * o.o; } });
  }
}

// ---------------------------------------------------------------- post-processing
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples: HIFI ? 4 : 0 }));
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(960, 540), HIFI ? .32 : .32, .55, HIFI ? .86 : .9));
const hts = new ShaderPass(HorizontalTiltShiftShader), vts = new ShaderPass(VerticalTiltShiftShader);
composer.addPass(hts); composer.addPass(vts); composer.addPass(new OutputPass());
// the painted look: richer colour, cool blue-violet shadows and warm golden light (like a hand-painted
// animated film), blacks lifted to a soft navy, and a faint watercolour-paper grain
if (HIFI) composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  void main() {
    vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb;
    float l = dot(x, vec3(.299, .587, .114));
    x = mix(vec3(l), x, 1.2);
    x *= mix(vec3(.84, .9, 1.1), vec3(1.07, 1.01, .9), smoothstep(.04, .8, l));
    x = (x - .5) * 1.05 + .5;
    x = x * .95 + vec3(.03, .035, .06);
    vec2 p = gl_FragCoord.xy;
    float n = noise(p * .45) * .45 + noise(p * .11) * .35 + noise(p * .025) * .2;
    x *= .968 + n * .064;
    gl_FragColor = vec4(clamp(x, 0.0, 1.0), c.a);
  }` }));
const vig = new ShaderPass(VignetteShader); vig.uniforms.offset.value = .95; vig.uniforms.darkness.value = 1.05; composer.addPass(vig);
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight, pr = renderer.getPixelRatio();
  renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
  hts.uniforms.h.value = .6 / (w * pr); vts.uniforms.v.value = .6 / (h * pr);
}
addEventListener('resize', resize);

// ---------------------------------------------------------------- sound (made in code)
let ac = null;
const AC = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
// iPhone: play as media so the silent switch doesn't mute the game, and unlock the sound on the first
// real tap (iOS only counts touchend / click, not touchstart / pointerdown)
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
const SILENT = (() => { const n = 2205, b = new Uint8Array(44 + n * 2), v = new DataView(b.buffer), w = (o, t) => [...t].forEach((c, i) => b[o + i] = c.charCodeAt(0));
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 22050, true); v.setUint32(28, 44100, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
  let s = ''; b.forEach(x => s += String.fromCharCode(x)); return 'data:audio/wav;base64,' + btoa(s); })();
let mediaTag = null;
function unlockAudio() {
  try {
    if (!mediaTag) { mediaTag = new Audio(SILENT); mediaTag.loop = true; mediaTag.setAttribute('playsinline', ''); mediaTag.volume = .01; }
    mediaTag.play().catch(() => { });
    AC(); const src = ac.createBufferSource(); src.buffer = ac.createBuffer(1, 1, 22050); src.connect(ac.destination); src.start(0);
    if (ac.state === 'running') ['touchend', 'pointerup', 'click', 'keydown'].forEach(k => removeEventListener(k, unlockAudio, true));
  } catch (e) { }
}
['touchend', 'pointerup', 'click', 'keydown'].forEach(k => addEventListener(k, unlockAudio, true));
// coming back to the tab: iOS suspends the sound, wake it again
document.addEventListener('visibilitychange', () => { if (!document.hidden && ac && ac.state !== 'running') ac.resume(); });
const music = makeMusic(() => ac);
function tone(freq, at, len, type = 'triangle', vol = .1, slide = 0) {
  try { AC(); const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + len);
    g.gain.setValueAtTime(vol * 1.7, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .02); } catch (e) { }
}
const sfx = {
  jump: () => tone(320, 0, .16, 'sine', .08, 2.2),
  land: () => tone(140, 0, .09, 'sine', .07, .6),
  found: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * .09, .35, 'triangle', .09)),
  poof: () => [1200, 1500, 1800].forEach((f, i) => tone(f, i * .04, .2, 'sine', .05)),
  blip: () => tone(600 + Math.random() * 100, 0, .05, 'square', .02),
  swipe: () => { tone(900, 0, .08, 'sawtooth', .04, .3); tone(1500, .04, .07, 'sawtooth', .03, .4); },
  munch: () => [0, .13, .26].forEach(t => tone(170 + Math.random() * 60, t, .07, 'square', .045, .7)),
  tired: () => tone(300, 0, .4, 'sine', .06, .5),
  chime: () => [1568, 2093, 2637, 3136, 2637].forEach((f, i) => { tone(f, i * .07, .9, 'sine', .035); tone(f * 2.01, i * .07, .4, 'sine', .01); }),
};
function meow(pitch = 1) { try { AC(); const t = ac.currentTime, o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(); o.type = 'sawtooth'; f.type = 'bandpass'; f.Q.value = 5;
  o.frequency.setValueAtTime(480 * pitch, t); o.frequency.linearRampToValueAtTime(820 * pitch, t + .13); o.frequency.linearRampToValueAtTime(430 * pitch, t + .5);
  f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(2000, t + .15); f.frequency.linearRampToValueAtTime(700, t + .5);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .05); g.gain.linearRampToValueAtTime(0, t + .55); o.connect(f).connect(g).connect(ac.destination); o.start(t); o.stop(t + .6); } catch (e) { } }
function birthdaySong() { // the traditional tune
  const N = { G4: 392, A4: 440, B4: 494, C5: 523, D5: 587, E5: 659, F5: 698, G5: 784 };
  const song = [['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2], ['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
    ['G4', .75], ['G4', .25], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 2], ['F5', .75], ['F5', .25], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 2.5]];
  let t = .3; const beat = .42;
  for (const [n, d] of song) { tone(N[n], t, d * beat * .95, 'triangle', .1); tone(N[n] / 2, t, d * beat * .9, 'sine', .05); t += d * beat; }
}

// ---------------------------------------------------------------- dialogue and quest
const dlg = { on: false, lines: [], i: 0, after: null };
const $ = id => document.getElementById(id);
function say(name, lines, after) { Object.assign(dlg, { on: true, lines, i: 0, after }); $('dlg').hidden = false; document.body.classList.add('talking'); $('dName').textContent = name; $('dText').textContent = lines[0]; }
function nextLine() {
  if (!dlg.on) return;
  dlg.i++; sfx.blip();
  if (dlg.i < dlg.lines.length) { $('dText').textContent = dlg.lines[dlg.i]; return; }
  dlg.on = false; $('dlg').hidden = true; document.body.classList.remove('talking'); const a = dlg.after; dlg.after = null; a && a();
}
$('dNext').addEventListener('click', e => { e.stopPropagation(); nextLine(); });
function quest() {
  album();
  $('count').textContent = `${state.found} / ${FRIENDS.length}`;
  const left = FRIENDS.filter(f => !f.found);
  const c = chores && chores.ch, tidy = c && chores.left();
  $('qText').textContent = state.party ? 'Happy birthday!' : left.length ? left.map(f => '🔍 ' + f.clues.slice(0, state.clue).join(' ')).join('\n') : state.partyPending ? 'Everyone is found! Go to the living room.'
    : tidy ? `Everyone is found! ${tidy} more to tidy. Your friends are helping.` : 'Everyone is found!';
  if (c) { $('cleanN').textContent = `${c.tidied + c.pushed + c.binned} / ${c.total}`; $('qChores').textContent = `Clutter ${c.tidied}/${c.clutter.length} · Put back ${c.pushed}/${c.push.length} · Rubbish ${c.binned}/${c.trash.length}`; }
}
let toastT = 0;
function toast(msg, sec = 2.6) { const el = $('toast'); el.textContent = msg; el.hidden = false; toastT = sec; }

// ---------------------------------------------------------------- input
const keys = new Set(), stick = { on: false, id: null, ox: 0, oy: 0, mx: 0, my: 0, run: false };
let runToggle = false, jumpQueued = false;
function setMode(m) { cam.mode = m; document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === m)); $('viewB').classList.toggle('on', m === 'cat'); }
const turn = s => { cam.yawT += s * Math.PI / 2; cam.manualT = 10; };
function action() { // talk / look around
  AC();
  if (cardOpen) return closeCard();
  if (dlg.on) return nextLine();
  if ($('end').classList.contains('on') || state.cut) return;
  const f = nearFriend();
  if (f) return findFriend(f);
  if (cat.carry) { if (chores.nearBin(cat)) { const n = cat.carry.name; chores.binIt(cat.carry, cat); cat.act = 'happy'; cat.actT = 1; toast(`${n} in the bin!`); } else chores.drop(cat); return; }
  const it = chores.nearClutter(cat), tr = chores.nearTrash(cat);
  if (tr && (!it || Math.hypot(tr.px - cat.px, tr.py - cat.py) < Math.hypot(it.px - cat.px, it.py - cat.py))) { chores.pickUp(cat, tr); toast(`Got the ${tr.name.toLowerCase()}! Take it to the bin by the kitchen.`); return; }
  if (it) return chores.swipe(cat, it);
  const food = chores.nearFood(cat); if (food) return chores.eat(cat, food);
  if (cat.energy < 85 && !cat.air && !state.party) { cat.nap = true; cat.still = 19; toast('Zzz... a little nap. Move to wake up.'); return; }
  meow(cat.pitch); cat.act = 'meow'; cat.actT = .7; cat.still = 0;
}
function actionLabel() {
  if (cardOpen) return 'OK';
  if (dlg.on) return 'Next';
  if (state.party || state.cut) return 'Meow';
  if (nearFriend()) return 'Talk';
  if (cat.carry) return chores.nearBin(cat) ? 'Bin it' : 'Drop';
  const it = chores.nearClutter(cat), tr = chores.nearTrash(cat);
  if (tr && (!it || Math.hypot(tr.px - cat.px, tr.py - cat.py) < Math.hypot(it.px - cat.px, it.py - cat.py))) return 'Pick up';
  if (it) return 'Swipe';
  if (chores.nearFood(cat)) return 'Eat';
  if (cat.energy < 85 && !cat.air) return 'Nap';
  return 'Meow';
}
// play as the other cat; the one left behind has a nap where it is
function switchCat() {
  if (state.party || dlg.on || state.cut) return;
  if (cat.carry) chores.drop(cat);
  [cat, pal] = [pal, cat]; trail.length = 0;
  Object.assign(pal, { rest: true, nap: true, moving: false }); Object.assign(cat, { rest: false, nap: false, still: 0 });
  cam.fy = groundAt(cat.px, cat.py, cat.y + .01); meow(cat.pitch); toast(`Now playing as ${cat.name}. ${pal.name} has a nap.`);
}
// tell the other cat to stay (and rest) or to come along
function callPartner() {
  if (state.party || dlg.on || state.cut) return;
  if (!pal.rest) { Object.assign(pal, { rest: true, nap: true, moving: false }); toast(`${pal.name} stays here for a nap.`); return; }
  poof(pal.px, pal.py, pal.y, 16);
  const spots = [[-26 * cat.hx, 0], [26 * cat.hx, 0], [0, 24], [0, -24], [0, 0]].map(([dx, dy]) => [cat.px + dx, cat.py + dy]);
  const [px, py] = spots.find(([x, y]) => free(x, y, cat.y) && Math.abs(groundAt(x, y, cat.y + .05) - cat.y) < .05) || [cat.px, cat.py];
  Object.assign(pal, { px, py, y: cat.y, rest: false, nap: false, still: 0, air: false }); trail.length = 0; poof(px, py, cat.y, 16);
  meow(pal.pitch); toast(`${pal.name} is coming along!`);
}
addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (k === ' ' || k === 'tab' || k.startsWith('arrow')) e.preventDefault();
  keys.add(k);
  if (e.repeat) return;
  if (k === ' ') { if (dlg.on) nextLine(); else jumpQueued = true; }
  if (k === 'e' || k === 'enter') action();
  if (k === 'c' && !state.party) setMode(cam.mode === 'paper' ? 'cat' : 'paper');
  if (k === 'z') turn(-1); if (k === 'x') turn(1);
  if (k === 'q' || k === 'tab') { e.preventDefault(); switchCat(); }
  if (k === 'r') callPartner();
});
addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
addEventListener('blur', () => keys.clear());
// the joystick: touch anywhere on the left side, it appears under the finger
const joy = $('joy'), knob = $('knob'), JR = 52;
function joyHome() { const r = innerHeight < 430 ? 56 : 62; joy.style.left = `calc(${r + 26}px + env(safe-area-inset-left, 0px))`; joy.style.top = (innerHeight - r - 26) + 'px'; }
joyHome(); addEventListener('resize', joyHome);
$('joyZone').addEventListener('pointerdown', e => {
  e.preventDefault(); AC(); if (dlg.on) { nextLine(); return; }
  if (stick.on) return;
  Object.assign(stick, { on: true, id: e.pointerId, ox: e.clientX, oy: e.clientY, mx: 0, my: 0, run: false });
  const jr = joy.offsetWidth / 2 + 6; joy.style.left = Math.max(jr, e.clientX) + 'px'; joy.style.top = Math.min(innerHeight - jr, Math.max(jr + 50, e.clientY)) + 'px';
  stick.ox = parseFloat(joy.style.left); stick.oy = parseFloat(joy.style.top); joy.classList.add('on'); knob.style.transform = '';
  $('joyZone').setPointerCapture(e.pointerId);
});
$('joyZone').addEventListener('pointermove', e => {
  if (!stick.on || e.pointerId !== stick.id) return;
  let dx = e.clientX - stick.ox, dy = e.clientY - stick.oy; const d = Math.hypot(dx, dy);
  stick.run = d > JR * 1.45; joy.classList.toggle('run', stick.run);
  if (d > JR) { dx *= JR / d; dy *= JR / d; }
  stick.mx = dx / JR; stick.my = dy / JR; knob.style.transform = `translate(${dx}px, ${dy}px)`;
});
const endStick = e => { if (e.pointerId !== stick.id) return; Object.assign(stick, { on: false, id: null, mx: 0, my: 0, run: false }); joy.classList.remove('on', 'run'); knob.style.transform = ''; joyHome(); };
$('joyZone').addEventListener('pointerup', endStick); $('joyZone').addEventListener('pointercancel', endStick);
// the rest of the screen: tap to go on talking, swipe sideways to turn the camera
const swipeT = { id: null, x: 0, y: 0 };
canvas.addEventListener('pointerdown', e => { AC(); if (dlg.on) { nextLine(); return; } Object.assign(swipeT, { id: e.pointerId, x: e.clientX, y: e.clientY }); });
canvas.addEventListener('pointerup', e => {
  if (e.pointerId !== swipeT.id) return; swipeT.id = null;
  const dx = e.clientX - swipeT.x, dy = e.clientY - swipeT.y;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3 && !state.party) turn(dx > 0 ? -1 : 1);
});
$('dlg').addEventListener('pointerdown', e => { if (e.target.id !== 'dNext') nextLine(); });
document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => { if (!state.party) { setMode(b.dataset.mode); closeMenu(); } }));
// buttons react on touch-down (no click delay); the class gives a pressed look
const press = (id, fn) => { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); AC(); b.classList.add('press'); fn(e); });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(ev, () => b.classList.remove('press')); };
press('turnR', () => turn(1));
press('viewB', () => { if (!state.party) setMode(cam.mode === 'cat' ? 'paper' : 'cat'); });
// one big button: does whatever is nearby, and jumps when there is nothing to do
const SMART = { Talk: 'Talk', 'Bin it': 'Bin it!', 'Pick up': 'Pick up', Swipe: 'Swipe!', Eat: 'Eat', Ask: 'Ask' };
press('jumpB', () => { if (dlg.on) nextLine(); else jumpQueued = true; });
press('actB', () => action());
press('runB', () => { runToggle = !runToggle; $('runB').classList.toggle('on', runToggle); });
press('swapB', () => switchCat()); press('stayB', () => callPartner());
// menu
function openMenu() { $('menu').hidden = false; keys.clear(); }
function closeMenu() { $('menu').hidden = true; }
$('menuB').onclick = openMenu; $('helpB').onclick = openMenu; $('roomB').onclick = openMenu; $('menuClose').onclick = closeMenu; $('menu').addEventListener('click', e => { if (e.target.id === 'menu') closeMenu(); });
$('mTurnL').onclick = () => turn(-1); $('mTurnR').onclick = () => turn(1);
$('musicB').textContent = music.label; $('musicB').onclick = () => { AC(); $('musicB').textContent = music.cycle(); };
$('gfxB').textContent = `Graphics: ${HIFI ? 'High' : 'Fast'}`;
const viewLabel = () => `Camera: ${viewH === 'side' ? 'Low (side)' : 'High (above)'}`;
$('heightB').textContent = viewLabel();
$('heightB').onclick = () => { viewH = viewH === 'side' ? 'high' : 'side'; Object.assign(PRESETS.paper, VIEWS[viewH]); try { localStorage.setItem('view2', viewH); } catch (e) { } $('heightB').textContent = viewLabel(); setMode('paper'); cam.near = undefined; closeMenu(); };
$('gfxB').onclick = () => { try { localStorage.setItem('gfx', HIFI ? 'fast' : 'high'); } catch (e) { } location.reload(); };
$('autoB').onclick = () => { cam.auto = !cam.auto; $('autoB').classList.toggle('on', cam.auto); $('autoB').textContent = `Auto camera: ${cam.auto ? 'on' : 'off'}`; };
$(TOUCH ? 'howKeys' : 'howTouch').hidden = true;
const fsEl = document.documentElement;
if (fsEl.requestFullscreen && document.fullscreenEnabled) { $('fullB').hidden = false; $('fullB').onclick = () => { (document.fullscreenElement ? document.exitFullscreen() : fsEl.requestFullscreen().then(() => screen.orientation?.lock?.('landscape').catch(() => {}))).catch?.(() => {}); closeMenu(); }; }
$('quest').onclick = () => { $('quest').classList.remove('newclue'); const open = $('quest').classList.toggle('open'); $('qDetail').hidden = !open; };
// little cat pictures in the interface, cut from the sprite sheets (8 frames a row, 128 x 104 each)
document.querySelectorAll('[data-spr]').forEach(el => {
  const img = new Image(); img.onload = () => {
    const rows = Math.round(img.height / 104), f = +el.dataset.frame, col = f % 8, row = Math.floor(f / 8);
    Object.assign(el.style, { backgroundImage: `url(${img.src})`, backgroundSize: `800% ${rows * 100}%`, backgroundPosition: `${col / 7 * 100}% ${rows > 1 ? row / (rows - 1) * 100 : 0}%` });
  }; img.src = SPR + el.dataset.spr;
});
// phone held upright: suggest turning it (once)
let turnShown = false;
function checkTurn() { const up = TOUCH && innerHeight > innerWidth * 1.1; if (up && !turnShown) { turnShown = true; $('turn').hidden = false; } if (!up) $('turn').hidden = true; }
$('turnOk').onclick = () => $('turn').hidden = true; addEventListener('resize', checkTurn); checkTurn();
$('again').onclick = () => $('end').classList.remove('on');

// ---------------------------------------------------------------- moving, jumping and crawling
function physics(c, dt, wx, wz, speed) {
  // across the floor: crouch to fit under low things when that is what it takes
  let moved = 0;
  if (wx || wz) {
    let sp = speed * dt / S;
    if (c === cat && chores) { const k = .65, pr = chores.push(c, c.px + wx * sp * k, c.py + wz * sp * k, wx * sp * k, wz * sp * k); if (pr) sp *= k; }
    const stuck = blocked(c.px, c.py, c.y, CROUCH);   // safety: never trap a cat inside furniture
    const fits = (nx, ny) => {
      if (!blocked(nx, ny, c.y, BODY)) return true;
      if (stuck && groundAt(nx, ny, c.y + .01) >= 0) return true;
      if (!c.air && !blocked(nx, ny, c.y, CROUCH)) { c.crouchT = 1; return true; }
      return false;
    };
    const nx = c.px + wx * sp, ny = c.py + wz * sp;
    if (fits(nx, ny)) { c.px = nx; c.py = ny; moved = sp; }
    else if (wx && fits(nx, c.py)) { c.px = nx; moved = Math.abs(wx * sp); }
    else if (wz && fits(c.px, ny)) { c.py = ny; moved = Math.abs(wz * sp); }
  }
  c.crouchT = !c.air && blocked(c.px, c.py, c.y, BODY) && !blocked(c.px, c.py, c.y, CROUCH) ? 1 : 0;   // stay low while something low is overhead
  c.crouch += (c.crouchT - c.crouch) * Math.min(1, dt * 12);
  // up and down
  const g = groundAt(c.px, c.py, c.y + .01);
  if (!c.air && g < c.y - .02) { c.air = true; c.vy = 0; }       // walked off an edge
  if (c.air) {
    c.vy -= GRAV * dt;
    const ny = c.y + c.vy * dt;
    if (c.vy > 0 && blocked(c.px, c.py, ny, BODY * .8, 5)) c.vy = 0;   // bumped its head
    else c.y = ny;
    const g2 = groundAt(c.px, c.py, c.y + Math.max(0, -c.vy * dt) + .01);
    if (c.vy <= 0 && c.y <= g2) { c.y = g2; c.air = false; c.vy = 0; c.squash = 1; if (c === cat) sfx.land(); }
  } else c.y = g;
  return moved;
}
function jump(c) {
  if (c.air || c.crouch > .5) return false;
  if (c.energy <= 0) { if (c === cat) { sfx.tired(); toast(`${c.name} is too sleepy to jump. Eat or have a nap!`); } return false; }
  c.air = true; c.vy = JUMP * (c.energy < 15 ? .86 : 1); c.still = 0; c.nap = false; c.squash = .6; c.energy = Math.max(0, c.energy - 2.5); return true;
}
function move(dt) {
  let ix = 0, iy = 0;
  const locked = dlg.on || state.cut;
  if (!locked) {
    if (keys.has('arrowleft') || keys.has('a')) ix--; if (keys.has('arrowright') || keys.has('d')) ix++;
    if (keys.has('arrowup') || keys.has('w')) iy--; if (keys.has('arrowdown') || keys.has('s')) iy++;
    if (stick.on && Math.hypot(stick.mx, stick.my) > .2) { ix = stick.mx; iy = stick.my; }
  }
  const m = Math.hypot(ix, iy), gentle = stick.on && m > 0 && m < .55 ? .6 : 1;   // a small push on the joystick walks slowly
  cat.run = (keys.has('shift') || runToggle || (stick.on && stick.run)) && cat.crouch < .5 && cat.energy >= 15;
  const tired = cat.energy <= 0 ? .55 : cat.energy < 15 ? .8 : 1;
  cat.t += dt; pal.t += dt;
  for (const c of [cat, pal]) if (c.actT > 0) { c.actT -= dt; if (c.actT <= 0) c.act = null; }
  let wx = 0, wz = 0;
  if (m === 0) cam.inYaw = null;
  if (m > 0) {
    ix /= m; iy /= m;
    if (cam.inYaw === null) cam.inYaw = cam.yawT;
    const cy = Math.cos(cam.inYaw), sy = Math.sin(cam.inYaw);
    wx = ix * cy + iy * sy; wz = -ix * sy + iy * cy;
    if (Math.abs(iy) > Math.abs(ix) * 1.2) cat.dir = iy < 0 ? 'up' : 'down'; else { cat.dir = ix < 0 ? 'left' : 'right'; cat.hx = ix < 0 ? -1 : 1; }
    if (!state.party) cat.act = null;
  }
  if (jumpQueued) { jumpQueued = false; if (!locked && jump(cat)) sfx.jump(); }
  if (chores.slip(cat)) { cat.slide = { t: .7, wx, wz }; if (cat.carry) chores.drop(cat); sfx.tired(); toast('Whoops! Slipped on the banana peel. Walk, don\'t run, to pick it up.', 3); }
  if (cat.slide) { cat.slide.t -= dt; wx = cat.slide.wx; wz = cat.slide.wz; cat.run = true; cat.p.card.rotation.z = Math.sin(cat.slide.t * 18) * .5; if (cat.slide.t <= 0) { cat.slide = null; cat.p.card.rotation.z = 0; cat.squash = 1; } }
  const moved = physics(cat, dt, wx, wz, SPEED[cat.run ? 1 : 0] * (cat.crouch > .5 ? .55 : 1) * tired * (cat.run ? 1 : gentle));
  if (moved > 0) cat.nap = false;
  cat.moving = moved > 0; cat.dist += moved * S;
  if (cat.moving || cat.air) cat.still = 0; else cat.still += dt;
  if (cat.moving || cat.air) { trail.push([cat.px, cat.py, cat.y]); if (trail.length > 600) trail.shift(); }
  followTrail(dt);
}
// the orange cat follows the white cat's path, jumps and all
function followTrail(dt) {
  if (pal.rest) { pal.moving = false; pal.still += dt; pal.air = false; return; }
  let target = null, acc = 0;
  for (let i = trail.length - 1; i > 0; i--) {
    acc += Math.hypot(trail[i][0] - trail[i - 1][0], trail[i][1] - trail[i - 1][1]) * S + Math.abs(trail[i][2] - trail[i - 1][2]);
    if (acc > .55) { target = trail[i]; break; }
  }
  if (!target) { pal.moving = false; pal.still += dt; return; }
  const dx = target[0] - pal.px, dy = target[1] - pal.py, d = Math.hypot(dx, dy) * S;   // d in metres
  const sp = Math.min(d, SPEED[cat.run ? 1 : 0] * 1.15 * dt);
  if (d > .001) { pal.px += dx / (d / S) * sp / S; pal.py += dy / (d / S) * sp / S; }
  const prevY = pal.y; pal.y += (target[2] - pal.y) * Math.min(1, dt * 12);
  pal.air = pal.y > groundAt(pal.px, pal.py, pal.y + .01) + .03; pal.vy = (pal.y - prevY) / Math.max(dt, 1e-4);
  pal.moving = sp > .0005; pal.run = cat.run; pal.dist += sp;
  if (pal.moving || pal.air) pal.still = 0; else pal.still += dt;
  const c2 = Math.cos(cam.yawT), s2 = Math.sin(cam.yawT), sx = dx * c2 - dy * s2, sz = dx * s2 + dy * c2;
  if (pal.moving) { if (Math.abs(sz) > Math.abs(sx) * 1.2) pal.dir = sz < 0 ? 'up' : 'down'; else { pal.dir = sx < 0 ? 'left' : 'right'; pal.hx = sx < 0 ? -1 : 1; } }
  pal.crouch += ((!pal.air && blocked(pal.px, pal.py, pal.y, BODY, 4) && !blocked(pal.px, pal.py, pal.y, CROUCH, 4) ? 1 : 0) - pal.crouch) * Math.min(1, dt * 12);
}

// ---------------------------------------------------------------- finding friends
function nearFriend() {
  if (state.party) return null;
  return FRIENDS.find(f => !f.found && Math.hypot(f.px - cat.px, f.py - cat.py) * S < .55 && Math.abs(f.y - cat.y) < .45);
}
const confetti = [];
chores = makeChores({ scene, world, X, Z, S, TEX, blocked, groundAt, sfx, say, poof: (...a) => poof(...a), cats: () => ({ cat, pal }), yaw: () => cam.yaw, camPos: () => camera.position, lit: (px, py) => roomFx.litAt(px, py), FRIENDS, roomAt, onHelp: (f, it) => friendHelped(f, it),
  onDone: () => { state.checkParty = true; if (state.found < FRIENDS.length) toast('The home is spotless! Now find the rest of the friends.', 3.5); } });
// everything the cats can swipe, push, carry or roll is a paper cut-out
const paperItems = makePaperItems({ renderer, scene, TEX });
// a little magic around the home; the crystals ring when a cat comes close
const magic = makeMagic({ scene, X, Z, S, groundAt, blocked, lit: (px, py) => roomFx.litAt(px, py), onNear: c => { if (state.party || dlg.on) return; sfx.chime(); poof(c.px, c.py, c.g.position.y - .2, 18); } });
for (const it of [...world.items.filter(i => /^(swat|trash|push|ball)$/.test(i.kind)), ...chores.ch.treats]) paperItems.paperize(it);
function poof(px, py, y, n = 30) {
  for (let i = 0; i < n; i++) confetti.push({ x: X(px), y: y + .2, z: Z(py), vx: (Math.random() - .5) * 1.6, vy: Math.random() * 1.8, vz: (Math.random() - .5) * 1.6, life: .9, col: new THREE.Color('#fff4b0') });
}
function checkParty() {
  if (state.party || state.partyPending || state.found < FRIENDS.length) return;
  if (chores.done()) say('', ['Everyone is found and the home is spotless!', "Let's all go to the living room... it's party time!"], () => { state.partyPending = true; quest(); });
  else say('', ['Everyone is found!', `But the home is still a little messy: ${chores.left()} more to tidy.`, 'Your friends will keep helping you tidy.']);
}
function findFriend(f) {
  sfx.found(); cat.act = 'happy'; cat.actT = 2; f.cheer = 1.5;
  say(f.name, f.lines, () => {
    f.found = true; state.found++; sfx.poof(); poof(f.px, f.py, f.y);
    f.cheer = 0; f.cool = 5; f.order = state.found - 1;
    quest(); showFriend(f, true);
    state.checkParty = true;
  });
}

// ---------------------------------------------------------------- the party
const party = { group: new THREE.Group(), balloons: [], flames: [], t: 0 };
const confettiGeo = new THREE.BufferGeometry(), CMAX = 800;
confettiGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(CMAX * 3), 3));
confettiGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(CMAX * 3), 3));
const confettiPts = new THREE.Points(confettiGeo, new THREE.PointsMaterial({ size: .045, vertexColors: true, transparent: true, depthWrite: false }));
confettiPts.frustumCulled = false; scene.add(confettiPts);
const PARTY_COLS = ['#e85d75', '#f4c95d', '#6fb7e8', '#9be08a', '#c49be8', '#f59c5b'];
function buildParty() {
  const g = party.group; g.visible = false; scene.add(g);
  const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: .5 });
  // a cake on the coffee table
  const cx = X(168), cz = Z(452), top = .45;
  const layer = (r, h, y, c) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28), mat(c)); m.position.set(cx, y + h / 2, cz); m.castShadow = true; g.add(m); };
  layer(.17, .1, top, '#f6e3c8'); layer(.175, .02, top + .1, '#ffffff'); layer(.12, .08, top + .12, '#f6c6cf'); layer(.125, .015, top + .2, '#ffffff');
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, b = new THREE.Mesh(new THREE.SphereGeometry(.018, 8, 6), mat('#e0413a')); b.position.set(cx + Math.cos(a) * .15, top + .115, cz + Math.sin(a) * .15); g.add(b); }
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2, x = cx + Math.cos(a) * .07, z = cz + Math.sin(a) * .07;
    const cd = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .07, 6), mat(['#8fc1d4', '#f2a0b5', '#f4d03f'][i % 3])); cd.position.set(x, top + .25, z); g.add(cd);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(.012, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffd27a' })); fl.scale.y = 1.6; fl.position.set(x, top + .3, z); g.add(fl); party.flames.push(fl);
  }
  const cl = new THREE.PointLight('#ffb050', 0, 3, 1.4); cl.position.set(cx, top + .4, cz); g.add(cl); party.candle = cl;
  // balloons
  [[140, 380], [170, 470], [290, 395], [280, 470], [120, 520], [330, 380], [200, 360], [250, 520], [150, 430]].forEach(([px, py], i) => {
    const b = new THREE.Group(); b.position.set(X(px), 1.55 + (i % 3) * .18, Z(py)); g.add(b);
    const s = new THREE.Mesh(new THREE.SphereGeometry(.13, 18, 14), new THREE.MeshStandardMaterial({ color: PARTY_COLS[i % PARTY_COLS.length], roughness: .25 })); s.scale.y = 1.2; s.castShadow = true; b.add(s);
    const knot = new THREE.Mesh(new THREE.ConeGeometry(.02, .03, 6), s.material); knot.position.y = -.16; knot.rotation.x = Math.PI; b.add(knot);
    const str = new THREE.Mesh(new THREE.CylinderGeometry(.002, .002, .7, 3), mat('#ffffff')); str.position.y = -.52; b.add(str);
    party.balloons.push({ b, base: b.position.y, ph: Math.random() * 6 });
  });
  // a banner across the balcony glass
  const c = document.createElement('canvas'); c.width = 1024; c.height = 160; const k = c.getContext('2d');
  const word = BIRTHDAY.name ? `Happy Birthday, ${BIRTHDAY.name}!` : 'Happy Birthday!';
  for (let i = 0; i < 15; i++) { k.fillStyle = PARTY_COLS[i % PARTY_COLS.length]; k.beginPath(); k.moveTo(i * 1024 / 15, 0); k.lineTo((i + 1) * 1024 / 15, 0); k.lineTo((i + .5) * 1024 / 15, 70); k.fill(); }
  k.font = 'bold 64px Fredoka, sans-serif'; k.textAlign = 'center'; k.lineWidth = 10; k.strokeStyle = '#5a3a20'; k.strokeText(word, 512, 136); k.fillStyle = '#fff3d6'; k.fillText(word, 512, 136);
  const bt = new THREE.CanvasTexture(c); bt.colorSpace = THREE.SRGBColorSpace;
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .41), new THREE.MeshBasicMaterial({ map: bt, transparent: true, side: THREE.DoubleSide }));
  banner.position.set(X(208), 1.9, Z(347)); g.add(banner);
}
buildParty();
function startParty() {
  state.party = true; state.partyPending = false; state.cut = true; party.t = 0; party.group.visible = true;
  setMode('party'); quest(); $('tag').hidden = true;
  Object.assign(cat, { px: 168, py: 402, y: 0, air: false, vy: 0, dir: 'right', hx: 1 });
  Object.assign(pal, { px: 168, py: 506, y: 0, air: false, vy: 0, dir: 'left', hx: -1, rest: false, nap: false }); cat.nap = false; trail.length = 0;
  for (const f of FRIENDS) { if (f.help) { f.help.it.claimed = false; f.help = null; } [f.px, f.py, f.y] = f.seat; f.p.face = 0; }
  world.pendant.meshes.forEach(m => m.visible = false); world.pendant.light.visible = false;   // candlelight only
  birthdaySong(); music.pause(13);
  setTimeout(() => {
    $('endTitle').textContent = BIRTHDAY.name ? `Happy Birthday, ${BIRTHDAY.name}!` : 'Happy Birthday!';
    $('endMsg').textContent = BIRTHDAY.message || 'With love, from all of us.';
    $('end').classList.add('on'); state.cut = false;
  }, 11500);
}
function updateParty(dt) {
  if (!state.party) return;
  party.t += dt;
  const dim = Math.min(1, party.t / 2.5);
  hemi.intensity = .95 - dim * .55; sun.intensity = 2.6 - dim * 2.1; party.candle.intensity = dim * 2.2 * (1 + Math.sin(party.t * 23) * .08);
  for (const fl of party.flames) fl.scale.set(1, 1.6 + Math.sin(party.t * 20 + fl.position.x * 50) * .3, 1);
  for (const b of party.balloons) { b.b.position.y = b.base + Math.sin(party.t * 1.3 + b.ph) * .05; b.b.rotation.z = Math.sin(party.t + b.ph) * .1; }
  if (party.t > 1.5 && Math.random() < dt * 30) for (let i = 0; i < 4; i++)
    confetti.push({ x: X(130 + Math.random() * 220), y: 2.2, z: Z(360 + Math.random() * 180), vx: (Math.random() - .5) * .3, vy: -.3, vz: (Math.random() - .5) * .3, life: 6, col: new THREE.Color(PARTY_COLS[Math.floor(Math.random() * PARTY_COLS.length)]), flutter: Math.random() * 6 });
  for (const c of [cat, pal]) { c.act = 'happy'; c.actT = .2; }
}
function updateConfetti(dt) {
  const pos = confettiGeo.attributes.position, col = confettiGeo.attributes.color;
  for (let i = confetti.length - 1; i >= 0; i--) {
    const c = confetti[i]; c.life -= dt;
    if (c.life <= 0 || c.y < 0) { confetti.splice(i, 1); continue; }
    if (c.flutter !== undefined) { c.vy = Math.max(c.vy - dt * .5, -.45); c.vx += Math.sin(c.life * 4 + c.flutter) * dt * .6; } else { c.vy -= dt * 3; c.vx *= .96; c.vz *= .96; }
    c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt;
  }
  const n = Math.min(confetti.length, CMAX);
  for (let i = 0; i < n; i++) { const c = confetti[i]; pos.setXYZ(i, c.x, c.y, c.z); col.setXYZ(i, c.col.r, c.col.g, c.col.b); }
  confettiGeo.setDrawRange(0, n); pos.needsUpdate = true; col.needsUpdate = true;
}

// ---------------------------------------------------------------- the friend pages
const dollImgs = {};
function dollPic(f, frame, cv) {
  const img = dollImgs[f.id] || (dollImgs[f.id] = Object.assign(new Image(), { src: SPR + f.src }));
  const draw = () => { const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(img, (frame % 8) * 176, Math.floor(frame / 8) * 176, 176, 176, 0, 0, cv.width, cv.height); };
  if (img.complete && img.naturalWidth) draw(); else img.addEventListener('load', draw, { once: true });
}
const friendNow = f => f.help ? `Tidying up the ${f.help.it.name.toLowerCase()}` : `Following ${cat.name} around` + (f.jobs ? `. Tidied ${f.jobs} thing${f.jobs > 1 ? 's' : ''} so far!` : ', looking for mess');
let cardOpen = null;
function showFriend(f, isNew) {
  $('fNew').hidden = !isNew; $('fName').textContent = f.name; $('fAbout').textContent = f.info.about;
  $('fLikes').textContent = f.info.likes; $('fSpot').textContent = f.info.spot; $('fSkill').textContent = f.info.skill; $('fNow').textContent = friendNow(f);
  dollPic(f, isNew ? DOLL_A.smile : DOLL_A.face, $('fPic'));
  $('fcard').hidden = false; keys.clear(); cardOpen = f; if (isNew) sfx.found();
}
function closeCard() { if (!cardOpen) return; $('fcard').hidden = true; cardOpen = null; sfx.blip(); }
$('fOk').onclick = e => { e.stopPropagation(); closeCard(); };
$('fcard').onclick = e => { if (e.target.id === 'fcard') closeCard(); };
function album() {
  const al = $('album');
  if (!al.childElementCount) FRIENDS.forEach(f => {
    const b = document.createElement('button'), cv = document.createElement('canvas'); cv.width = cv.height = 64; b.append(cv); b.title = '?';
    b.onclick = e => { e.stopPropagation(); if (f.found) showFriend(f, false); else toast('Still hiding... read the clue below!'); };
    al.append(b); f.albumB = b; f.albumCv = cv;
  });
  for (const f of FRIENDS) { f.albumB.classList.toggle('found', f.found); if (f.found && !f.albumDrawn) { f.albumDrawn = true; f.albumB.title = f.name; dollPic(f, DOLL_A.face, f.albumCv); } }
}
function friendHelped(f, it) {
  f.jobs = (f.jobs || 0) + 1; f.cheer = 1;
  if (roomAt(f.px, f.py) === roomShown && !dlg.on) toast(`${f.name} ${it.kind === 'push' ? 'put back' : it.kind === 'trash' ? 'binned' : 'swiped away'} the ${it.name.toLowerCase()}!`, 2);
}

// ---------------------------------------------------------------- found friends come along
// they walk behind the cats on the white cat's path, and go off by themselves to tidy (see chores.autoHelp)
function followFriend(f, dt) {
  const far = Math.hypot(f.px - cat.px, f.py - cat.py) * S;
  if (far > 6) { poof(f.px, f.py, f.y, 10); Object.assign(f, { px: pal.px, py: pal.py, y: pal.y, lx: null, ly: null }); poof(f.px, f.py, f.y, 14); return; }
  const want = 1 + (f.order || 0) * .45;   // metres behind the cat
  let target = null, acc = 0;
  for (let i = trail.length - 1; i > 0; i--) {
    acc += Math.hypot(trail[i][0] - trail[i - 1][0], trail[i][1] - trail[i - 1][1]) * S + Math.abs(trail[i][2] - trail[i - 1][2]);
    if (acc > want) { target = trail[i]; break; }
  }
  if (!target) return;
  const dx = target[0] - f.px, dy = target[1] - f.py, d = Math.hypot(dx, dy) * S;
  if (d < .04) return;
  const sp = Math.min(d, (d > 1.2 ? 3 : 1.9) * dt);
  f.px += dx / (d / S) * sp / S; f.py += dy / (d / S) * sp / S; f.y += (target[2] - f.y) * Math.min(1, dt * 10);
}

// ---------------------------------------------------------------- friends on screen
const tagEl = $('tag');
function updateFriends(dt) {
  FRIENDS.forEach((f, n) => {
    f.t += dt;
    const partying = state.party;
    if (f.found && !partying && !state.cut) { if (!f.help) followFriend(f, dt); chores.autoHelp(f); }
    // which way it walks, for the walking pictures and the paper flip
    const mx = f.px - (f.lx ?? f.px), my = f.py - (f.ly ?? f.py), step = Math.hypot(mx, my); f.lx = f.px; f.ly = f.py;
    const moving = step > .03; f.dist = (f.dist || 0) + step * S;
    if (moving) { const sx = mx * Math.cos(cam.yawT) - my * Math.sin(cam.yawT); if (Math.abs(sx) > step * .3) f.p.face = sx < 0 ? Math.PI : 0; }
    const working = f.help && f.help.phase === 'work';
    f.p.frame(partying ? DOLL_A.cheer[0] : working ? DOLL_A.cheer[0] : f.cheer > 0 ? DOLL_A.happy[0] : moving ? DOLL_A.walk[Math.floor(f.dist / .05) % 8] : DOLL_A.idle[Math.floor(f.t * 6) % 8]);
    if (f.cheer > 0) f.cheer -= dt;
    const hop = partying ? Math.abs(Math.sin(f.t * 5 + n * 1.7)) * .08 : f.cheer > 0 || working ? Math.abs(Math.sin(f.t * 9)) * .05 : 0;
    placePaper(f.p, f.px, f.py, f.y, f.found ? groundAt(f.px, f.py, f.y + .02) : f.y, dt, { hop });
    f.sparkle.visible = !f.found;
    if (!f.found) {
      const ps = f.sparkle.geometry.attributes.position;
      for (let k = 0; k < 24; k++) { const a = k * 2.4 + f.t * .8, r = .18 + (k % 5) * .04; ps.setXYZ(k, X(f.px) + Math.cos(a) * r, f.y + .05 + ((k * .13 + f.t * .25) % 1) * .4, Z(f.py) + Math.sin(a) * r * .6); }
      ps.needsUpdate = true; f.sparkle.material.opacity = .5 + Math.sin(f.t * 3) * .3;
    }
  });
  let near = dlg.on || state.cut ? null : nearFriend();
  if (near) near = { x: near.px, y: near.py, h: near.y + .42, text: 'Talk' };
  else if (!dlg.on && !state.party && !state.cut) near = chores.hint(cat);
  if (near) {
    tagEl.textContent = near.text;
    const v = new THREE.Vector3(X(near.x), near.h, Z(near.y)).project(camera);
    tagEl.style.left = ((v.x + 1) / 2 * canvas.clientWidth) + 'px'; tagEl.style.top = ((1 - v.y) / 2 * canvas.clientHeight) + 'px';
    tagEl.hidden = false;
  } else tagEl.hidden = true;
}

const eRows = CATS.map((c, i) => { const row = $('e' + i); row.querySelector('.nm').textContent = c.name; return { c, row, bar: row.querySelector('i'), st: row.querySelector('.st') }; });
let hudKey = '', actLbl = '';
function updateHud(dt) {
  for (const r of eRows) {
    r.bar.style.width = r.c.energy.toFixed(1) + '%';
    r.bar.className = r.c.energy < 15 ? 'low' : r.c.energy < 40 ? 'mid' : '';
    r.row.classList.toggle('on', r.c === cat);
    r.st.textContent = r.c === cat ? 'you' : r.c.rest ? 'napping' : 'with you'; r.row.title = r.c.name;
  }
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('toast').hidden = true; }
  const k = chores.ch.tidied + ':' + chores.ch.pushed + ':' + chores.ch.binned + ':' + state.found + ':' + state.partyPending + ':' + state.party;
  if (k !== hudKey) { hudKey = k; quest(); }
  const al = actionLabel(); if (al !== actLbl) {
    actLbl = al; const ctx = SMART[al];
    $('actB').classList.toggle('ctx', !!ctx); $('actL').textContent = ctx || al;
  }
  $('stayB').classList.toggle('on', pal.rest);
  if (state.checkParty && !dlg.on) { state.checkParty = false; checkParty(); }
  // clues get clearer with time and with tidying
  if (!dlg.on) state.clueT += dt;
  const c = chores.ch, lvl = Math.min(3, 1 + Math.floor(state.clueT / 75) + Math.floor((c.tidied + c.pushed + c.binned) / 6));
  if (lvl > state.clue) { state.clue = lvl; quest(); if (FRIENDS.some(f => !f.found)) { toast('New clue! Tap the quest card to read it.', 3); $('quest').classList.add('newclue'); } }
  const warm = FRIENDS.some(f => !f.found && f.room === roomShown);
  $('qFind').classList.toggle('warm', warm);
}
let roomShown = null;
const roomFx = makeRoomFx({ scene, ROOMS, DOORS, X, Z, FLAT, LINK: { living: ['balcony'], balcony: ['living'] } });
const doorSigns = makeDoorSigns({ scene, ROOMS, DOORS, X, Z, S });
function updateRoom(dt) {
  const id = roomAt(cat.px, cat.py);
  roomFx.update(dt, id, cam.mode !== 'over' && !/[?&]allrooms/.test(location.search));
  if (id && id !== roomShown) { roomShown = id;
    if (!state.party && FRIENDS.some(f => !f.found && f.room === id) && !dlg.on) { toast(`*sniff sniff* ${cat.name} smells a friend hiding in this room!`, 3.2); cat.act = 'meow'; cat.actT = .8; meow(cat.pitch); } $('room').textContent = ROOMS[id].name; const el = $('roomB'); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  doorSigns.update(dt, roomFx.room, !state.party && !state.cut && !dlg.on && cam.mode !== 'over', [cat.px, cat.py], camera.position);
  if (state.partyPending && id === 'living' && !dlg.on) startParty();
}

// ---------------------------------------------------------------- main loop
let last = performance.now(), T = 0;
// keep it smooth on slower phones: lower the resolution a step when frames run slow
const perf = { t: 0, n: 0, pr: renderer.getPixelRatio(), min: TOUCH ? .75 : 1 };
function adapt(raw) {
  if (document.hidden || dlg.on) { perf.t = perf.n = 0; return; }
  perf.t += raw; perf.n++;
  if (perf.t < 3) return;
  const fps = perf.n / perf.t; perf.t = perf.n = 0;
  if (fps < 40 && perf.pr > perf.min) { perf.pr = Math.max(perf.min, +(perf.pr - .25).toFixed(2)); renderer.setPixelRatio(perf.pr); resize(); }
}
function frame(now) {
  const raw = Math.max(0, (now - last) / 1000), dt = Math.min(.05, raw); last = now; T += dt;
  if (!window.game?.noAdapt) adapt(Math.min(raw, .5));
  music.update(dt, { room: roomShown, nap: cat.nap || cat.still > 18, party: state.party });
  move(dt); chores.update(dt); updateRoom(dt); updateCamera(dt); updateHud(dt); updateWalls(dt); updateParty(dt); updateConfetti(dt);
  drawCat(cat, dt); drawCat(pal, dt); updateFriends(dt); paperItems.update(cam.yaw, cam.pitch); magic.update(dt, T, cat); for (const t of world.swayToys || []) t.rotation.z = Math.sin(T * 1.3 + t.position.x * 9) * .07;
  world.motes[0].position.y = Math.sin(T * .4) * .05;
  for (const c of world.clouds) { c.a += c.v * dt; c.s.position.x = X(410) + Math.cos(c.a) * c.d; c.s.position.z = Z(400) + Math.sin(c.a) * c.d; }
  world.motes[1].material.opacity = .6 + Math.sin(T * 2.3) * .3;
  for (const b of world.beams) b.material.opacity = state.party ? .03 : .2 + Math.sin(T * .7) * .05;
  { const sp = world.motes[2], a = sp.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) + dt * (.05 + (i % 7) * .012); if (y > 2.3) y = 0; a.setY(i, y); a.setX(i, a.getX(i) + Math.sin(T * .6 + i) * dt * .02); } a.needsUpdate = true; sp.material.opacity = .65 + Math.sin(T * 1.7) * .2; }
  const v = new THREE.Vector3(X(cat.px), cat.y + .2, Z(cat.py)).project(camera);
  hts.uniforms.r.value = vts.uniforms.r.value = THREE.MathUtils.clamp((v.y + 1) / 2, .1, .9);
  composer.render(dt);
  requestAnimationFrame(frame);
}
resize(); quest(); roomFx.patchAll();
requestAnimationFrame(frame);
say('Today is a special day', [
  BIRTHDAY.name ? `Today is ${BIRTHDAY.name}'s birthday!` : "Today is someone very special's birthday!",
  'But all our little friends are hiding somewhere around the home...',
  "Let's find every one of them, then throw the best party ever!",
  "And the home is a mess! Swipe clutter off the tables, put moved things back, and carry the rubbish to the bin by the kitchen.",
  TOUCH ? 'Drag on the left to walk (drag further to run). Jump onto furniture; the Action button turns green and does whatever is nearby.' : 'WASD to walk, Shift to run, Space to jump onto furniture, E for whatever is nearby.',
  TOUCH ? 'Watch your energy! Eat at the food bowls in the kitchen, nap somewhere soft, or switch cats. Swipe across the right side to turn the camera.' : 'Watch your energy! Eat at the food bowls in the kitchen, nap somewhere soft (E), or press Q to switch cats.',
]);

// for tests and screenshots
window.game = {
  music, makeMusic, THREE, world, scene, get cat() { return cat; }, get pal() { return pal; }, chores, switchCat, callPartner, toast, cam, state, FRIENDS, trail, dlg, keys, setMode, groundAt, blocked, free, nextLine, action, startParty, showFriend, closeCard, findFriend, doorSigns, paperItems, magic,
  jump: () => { jumpQueued = true; },
  // run the game logic for a while at a fixed 60 steps a second, holding some keys
  sim(sec, hold = [], { jump: j = false, camera: withCam = false } = {}) {
    const saved = [...keys]; keys.clear(); hold.forEach(k => keys.add(k)); if (j) jumpQueued = true;
    for (let i = 0; i < Math.round(sec * 60); i++) { move(1 / 60); chores.update(1 / 60); updateRoom(1 / 60); if (withCam) updateCamera(1 / 60); if (window.game.withFriends) updateFriends(1 / 60); }
    keys.clear(); saved.forEach(k => keys.add(k));
    return { x: Math.round(cat.px), y: Math.round(cat.py), h: +cat.y.toFixed(2), air: cat.air, crouch: +cat.crouch.toFixed(2), room: roomAt(cat.px, cat.py) };
  },
  place(px, py, { y, mode = 'paper', yaw = 0, dir = 'right', hx = 1, palAt } = {}) {
    Object.assign(cat, { px, py, y: y ?? groundAt(px, py, 5), air: false, vy: 0, dir, hx, still: 0 }); trail.length = 0;
    const pa = palAt || [px - 28, py + 16]; Object.assign(pal, { px: pa[0], py: pa[1], y: pa[2] ?? groundAt(pa[0], pa[1], cat.y + .05), hx, dir: pa[3] || dir, air: false });
    setMode(mode); cam.yaw = cam.yawT = yaw; cam.snap = true; cam.fy = groundAt(px, py, cat.y + .01);
    for (const w of world.walls) { w.h = 1; w.hold = 0; }
  },
};
