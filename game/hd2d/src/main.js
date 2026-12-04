// HD-2D preview of the home: a 3D diorama with the 2D cat sprites walking in it.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { HorizontalTiltShiftShader } from 'three/addons/shaders/HorizontalTiltShiftShader.js';
import { VerticalTiltShiftShader } from 'three/addons/shaders/VerticalTiltShiftShader.js';
import { VignetteShader } from 'three/addons/shaders/VignetteShader.js';
import { buildWorld, world, TEX, X, Z, S, ROOMS, roomAt, free } from './world.js';

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
buildWorld();
scene.add(world.group);
scene.background = TEX.sky;
scene.fog = new THREE.Fog('#cfd9d0', 14, 40);

// light: warm afternoon sun from the balcony side, soft sky fill
scene.add(new THREE.HemisphereLight('#cfe0ff', '#9a7458', .95));
const sun = new THREE.DirectionalLight('#ffd6a0', 2.6);
sun.position.set(X(-250), 7.5, Z(80)); sun.target.position.set(X(420), 0, Z(430));
sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02;
Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 });
scene.add(sun, sun.target);

// ---------------------------------------------------------------- the cats (sheet from tools/extract_cat_sprites.py)
const CW = 128, CH = 104, COLS = 8;
const A = { idle: [0, 1, 2, 3, 4, 5, 6, 7], walk: [8, 9, 10, 11, 12, 13, 14, 15], run: [16, 17, 18, 19, 20, 21, 22, 23], down: [24, 25, 26, 27, 28, 29], left: [30, 31, 32, 33, 34, 35], right: [36, 37, 38, 39, 40, 41], up: [42, 43, 44, 45, 46, 47], sit: [48], lie: [49], happy: [50], meow: [51], sleep: [52] };
const CELL_M = .0052;                      // metres per sprite pixel: a cat about 0.45 m long
const STRIDE = { walk: .44, left: .37, v: .37, run: .7 };
const SPEED = [.8, 1.7];
const loader = new THREE.TextureLoader();
function makeCat(src, px, py) {
  const tex = loader.load(src); tex.colorSpace = THREE.SRGBColorSpace; tex.magFilter = THREE.LinearFilter;
  tex.repeat.set(1 / COLS, 1); // rows are set once the image has loaded
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: .35, roughness: 1, side: THREE.DoubleSide });
  const geo = new THREE.PlaneGeometry(CW * CELL_M, CH * CELL_M); geo.translate(0, CH * CELL_M / 2 - 2 * CELL_M, 0);
  const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = false;
  const pivot = new THREE.Group(); pivot.add(mesh);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(.5, .26), new THREE.MeshBasicMaterial({ map: TEX.blob, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .015;
  const g = new THREE.Group(); g.add(pivot, shadow); scene.add(g);
  const c = { tex, mat, mesh, pivot, g, px, py, dir: 'up', hx: 1, moving: false, run: false, dist: 0, still: 0, t: 0, rows: 7 };
  tex.onUpdate = null;
  const img = new Image(); img.onload = () => { c.rows = Math.round(img.height / CH); tex.repeat.set(1 / COLS, 1 / c.rows); }; img.src = src;
  return c;
}
const SPR = document.body.dataset.sprites ?? '../';   // where cat1.png and cat2.png live
const cat = makeCat(SPR + 'cat1.png', 415, 715), pal = makeCat(SPR + 'cat2.png', 400, 735);
const trail = [];

function frameOf(c) {
  let set, flip = c.hx < 0, lift = 0, k = 0;
  const cyc = (len, n) => { const p = (c.dist / len) % 1; k = Math.floor(p * n) % n; return p; };
  if (c.moving) {
    if (c.dir === 'up' || c.dir === 'down') { set = A[c.dir]; flip = false; cyc(c.run ? STRIDE.v * 1.4 : STRIDE.v, set.length); }
    else if (c.run) { set = A.run; const p = cyc(STRIDE.run, set.length); lift = Math.max(0, Math.sin(p * Math.PI * 2)) * .03; }
    else if (c.dir === 'left') { set = A.left; flip = false; cyc(STRIDE.left, set.length); }
    else { set = A.walk; flip = false; cyc(STRIDE.walk, set.length); }
    return { i: set[k], flip, lift };
  }
  if (c.still > 18) return { i: A.sleep[0], flip, lift };
  if (c.still > 10) return { i: A.lie[0], flip, lift };
  if (c.still > 5) return { i: A.sit[0], flip, lift };
  if (c.dir === 'up' || c.dir === 'down') return { i: A[c.dir][0], flip: false, lift };
  return { i: A.idle[Math.floor(c.t * 8) % 8], flip, lift };
}
function placeCat(c) {
  const { i, flip, lift } = frameOf(c);
  c.tex.offset.set((i % COLS) / COLS, 1 - (Math.floor(i / COLS) + 1) / c.rows);
  c.mesh.scale.x = flip ? -1 : 1;
  c.g.position.set(X(c.px), 0, Z(c.py));
  c.pivot.position.y = lift;
  c.pivot.rotation.set(-cam.pitch * .55, cam.yaw, 0, 'YXZ');
  c.mesh.rotation.x = 0;
}

// ---------------------------------------------------------------- camera
const camera = new THREE.PerspectiveCamera(30, 16 / 9, .05, 80);
const PRESETS = {
  hd2d: { fov: 24, back: 4.5, up: 4.4, look: .2, ahead: -.25 },   // the HD-2D view: above and behind, close in
  cat:  { fov: 58, back: 1.05, up: .3, look: .26, ahead: 1.4 },    // the cat's own eye level
  over: { fov: 34, back: 8.5, up: 11.5, look: 0, ahead: 0, at: [410, 400] }, // the whole home, like a doll's house
};
const cam = { mode: 'hd2d', yaw: 0, yawT: 0, pitch: .7, pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 30, snap: true };
function camGoal() {
  const p = PRESETS[cam.mode], fx = Math.sin(cam.yaw), fz = Math.cos(cam.yaw); // camera sits toward +z rotated by yaw
  const tx = p.at ? X(p.at[0]) : X(cat.px), tz = p.at ? Z(p.at[1]) : Z(cat.py);
  const pos = new THREE.Vector3(tx + fx * p.back, p.up, tz + fz * p.back);
  const look = new THREE.Vector3(tx - fx * p.ahead, p.look, tz - fz * p.ahead);
  return { pos, look, fov: p.fov };
}
function updateCamera(dt) {
  cam.yaw += (cam.yawT - cam.yaw) * (cam.snap ? 1 : Math.min(1, dt * 6));
  const g = camGoal(), a = cam.snap ? 1 : Math.min(1, dt * 4.5);
  cam.pos.lerp(g.pos, a); cam.look.lerp(g.look, a); cam.fov += (g.fov - cam.fov) * a; cam.snap = false;
  camera.position.copy(cam.pos); camera.lookAt(cam.look); camera.fov = cam.fov; camera.updateProjectionMatrix();
  const d = new THREE.Vector3().subVectors(cam.look, cam.pos); cam.pitch = Math.atan2(-d.y, Math.hypot(d.x, d.z));
}

// walls that stand between the camera and the cat sink down to a low stub, like a cut-away dollhouse.
// A wall sinks when the line of sight from the camera to the cat (or to the floor just around it) passes through it.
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
const _p = new THREE.Vector3(), _q = new THREE.Vector3();
function updateWalls(dt) {
  const tx = X(cat.px), tz = Z(cat.py), fx = Math.sin(cam.yaw), fz = Math.cos(cam.yaw), lx = fz, lz = -fx;
  const samples = [];
  for (const back of [0, .7, 1.3]) for (const side of [-.75, -.38, 0, .38, .75]) samples.push(new THREE.Vector3(tx + fx * back + lx * side, .15, tz + fz * back + lz * side));
  samples.push(new THREE.Vector3(tx, .35, tz));
  _p.copy(camera.position);
  for (const w of world.walls) {
    const r = w.r, mn = { x: X(r[0]), y: 0, z: Z(r[1]) }, mx = { x: X(r[2]), y: 2.4, z: Z(r[3]) };
    const hides = cam.mode !== 'over' && samples.some(q => segHitsBox(_p, q, mn, mx));
    if (hides) w.hold = .4; else w.hold = (w.hold || 0) - dt;   // a short hold so walls do not flicker
    const goal = cam.mode === 'over' ? .42 : w.hold > 0 ? .06 : 1;
    w.h += (goal - w.h) * Math.min(1, dt * 7);
    w.g.scale.y = w.h; w.g.visible = w.h > .02;
  }
  for (const o of world.occluders) {
    const r = o.r, mn = { x: X(r[0]), y: 0, z: Z(r[1]) }, mx = { x: X(r[2]), y: 2.2, z: Z(r[3]) };
    const goal = cam.mode !== 'over' && samples.some(q => segHitsBox(_p, q, mn, mx)) ? .18 : 1;
    o.o += (goal - o.o) * Math.min(1, dt * 7);
    for (const m of o.meshes) m.traverse(c => { if (c.isMesh) { c.material.opacity = o.o; c.material.depthWrite = o.o > .9; } });
  }
}

// ---------------------------------------------------------------- post-processing: bloom, tilt-shift focus, vignette
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(960, 540), .32, .45, .9); composer.addPass(bloom);
const hts = new ShaderPass(HorizontalTiltShiftShader), vts = new ShaderPass(VerticalTiltShiftShader);
composer.addPass(hts); composer.addPass(vts);
composer.addPass(new OutputPass());
const vig = new ShaderPass(VignetteShader); vig.uniforms.offset.value = .95; vig.uniforms.darkness.value = 1.05; composer.addPass(vig);

function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
  const pr = renderer.getPixelRatio();
  hts.uniforms.h.value = 1.0 / (w * pr); vts.uniforms.v.value = 1.0 / (h * pr);
}
window.addEventListener('resize', resize);

// ---------------------------------------------------------------- input
const keys = new Set(), stick = { on: false, id: null, ox: 0, oy: 0, dx: 0, dy: 0 };
let runToggle = false;
addEventListener('keydown', e => {
  const k = e.key.toLowerCase(); keys.add(k);
  if (k === 'c') setMode(cam.mode === 'hd2d' ? 'cat' : 'hd2d');
  if (k === 'q') turn(-1); if (k === 'e') turn(1);
  if (k.startsWith('arrow') || k === ' ') e.preventDefault();
});
addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
addEventListener('blur', () => keys.clear());
canvas.addEventListener('pointerdown', e => { stick.on = true; stick.id = e.pointerId; stick.ox = e.clientX; stick.oy = e.clientY; stick.dx = stick.dy = 0; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => { if (stick.on && e.pointerId === stick.id) { stick.dx = e.clientX - stick.ox; stick.dy = e.clientY - stick.oy; } });
const endStick = e => { if (e.pointerId === stick.id) { stick.on = false; stick.dx = stick.dy = 0; } };
canvas.addEventListener('pointerup', endStick); canvas.addEventListener('pointercancel', endStick);
function setMode(m) { cam.mode = m; document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === m)); }
function turn(s) { cam.yawT += s * Math.PI / 2; }
document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
document.getElementById('turnL').onclick = () => turn(-1); document.getElementById('turnR').onclick = () => turn(1);
document.getElementById('runB').onclick = e => { runToggle = !runToggle; e.currentTarget.classList.toggle('on', runToggle); };

// ---------------------------------------------------------------- update
function move(dt) {
  let ix = 0, iy = 0;
  if (keys.has('arrowleft') || keys.has('a')) ix--; if (keys.has('arrowright') || keys.has('d')) ix++;
  if (keys.has('arrowup') || keys.has('w')) iy--; if (keys.has('arrowdown') || keys.has('s')) iy++;
  if (stick.on && Math.hypot(stick.dx, stick.dy) > 12) { ix = stick.dx; iy = stick.dy; }
  const m = Math.hypot(ix, iy);
  cat.run = keys.has('shift') || runToggle || (stick.on && Math.hypot(stick.dx, stick.dy) > 90);
  cat.t += dt; pal.t += dt;
  if (m > 0) {
    ix /= m; iy /= m;
    // screen direction to world direction (the camera can be turned in 90 degree steps)
    const cy = Math.cos(cam.yawT), sy = Math.sin(cam.yawT);
    const wx = ix * cy + iy * sy, wz = -ix * sy + iy * cy;
    const sp = SPEED[cat.run ? 1 : 0] * dt / S;
    let moved = 0;
    const nx = cat.px + wx * sp, ny = cat.py + wz * sp;
    if (free(nx, ny)) { cat.px = nx; cat.py = ny; moved = sp; }
    else if (free(nx, cat.py)) { cat.px = nx; moved = Math.abs(wx * sp); }
    else if (free(cat.px, ny)) { cat.py = ny; moved = Math.abs(wz * sp); }
    cat.moving = moved > 0; cat.dist += moved * S; cat.still = 0;
    if (Math.abs(iy) > Math.abs(ix) * 1.2) cat.dir = iy < 0 ? 'up' : 'down'; else { cat.dir = ix < 0 ? 'left' : 'right'; cat.hx = ix < 0 ? -1 : 1; }
    if (cat.moving) trail.push([cat.px, cat.py]);
    if (trail.length > 400) trail.shift();
  } else { cat.moving = false; cat.still += dt; }
  // the orange cat follows the trail, staying about 0.6 m behind
  let target = null, acc = 0;
  for (let i = trail.length - 1; i > 0; i--) { acc += Math.hypot(trail[i][0] - trail[i - 1][0], trail[i][1] - trail[i - 1][1]) * S; if (acc > .6) { target = trail[i]; break; } }
  if (target) {
    const lx = Math.cos(cam.yawT), lz = -Math.sin(cam.yawT), side = cam.mode === 'cat' ? 34 : 0;
    const t2 = [target[0] - lx * side, target[1] - lz * side];
    if (side && free(t2[0], t2[1])) target = t2;
    const dx = target[0] - pal.px, dy = target[1] - pal.py, d = Math.hypot(dx, dy) * S;
    if (d > .04) {
      const sp = Math.min(d, SPEED[cat.run ? 1 : 0] * 1.1 * dt) / S;
      pal.px += dx / (d / S) * sp; pal.py += dy / (d / S) * sp; pal.moving = true; pal.run = cat.run; pal.dist += sp * S; pal.still = 0;
      // direction as seen on screen
      const cy = Math.cos(cam.yawT), sy = Math.sin(cam.yawT), sx = dx * cy - dy * sy, sz = dx * sy + dy * cy;
      if (Math.abs(sz) > Math.abs(sx) * 1.2) pal.dir = sz < 0 ? 'up' : 'down'; else { pal.dir = sx < 0 ? 'left' : 'right'; pal.hx = sx < 0 ? -1 : 1; }
    } else { pal.moving = false; pal.still += dt; }
  } else { pal.moving = false; pal.still += dt; }
}

let roomShown = null;
const roomLabel = document.getElementById('room');
function updateRoom() {
  const id = roomAt(cat.px, cat.py);
  if (id && id !== roomShown) { roomShown = id; roomLabel.textContent = ROOMS[id].name; roomLabel.classList.remove('pop'); void roomLabel.offsetWidth; roomLabel.classList.add('pop'); }
}

let last = performance.now(), T = 0;
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
  move(dt); updateRoom(); updateCamera(dt); updateWalls(dt);
  placeCat(cat); placeCat(pal);
  // motes drift, beams breathe
  world.motes[0].rotation.y = Math.sin(T * .05) * .01; world.motes[0].position.y = Math.sin(T * .4) * .05;
  world.motes[1].material.opacity = .6 + Math.sin(T * 2.3) * .3;
  for (const b of world.beams) b.material.opacity = .13 + Math.sin(T * .7) * .03;
  // focus band follows the cat on screen
  const v = new THREE.Vector3(X(cat.px), .2, Z(cat.py)).project(camera);
  const r = THREE.MathUtils.clamp((v.y + 1) / 2, .1, .9);
  hts.uniforms.r.value = vts.uniforms.r.value = r;
  composer.render(dt);
  requestAnimationFrame(frame);
}
resize();
requestAnimationFrame(frame);

// for the preview screenshots and tests
window.hd2d = {
  cat, pal, cam, trail, setMode, free, roomAt,
  view(px, py, { mode = 'hd2d', yaw = 0, dir = 'up', hx = 1, still = 0, palAt } = {}) {
    cat.px = px; cat.py = py; cat.dir = dir; cat.hx = hx; cat.still = still; cat.moving = false;
    trail.length = 0;
    if (palAt) { pal.px = palAt[0]; pal.py = palAt[1]; } else { pal.px = px - 30; pal.py = py + 22; }
    pal.dir = palAt && palAt[2] || 'right'; pal.hx = palAt && palAt[3] || 1; pal.moving = false; pal.still = 0;
    setMode(mode); cam.yaw = cam.yawT = yaw; cam.snap = true;
    for (const w of world.walls) { w.h = mode === 'over' ? .42 : 1; w.hold = 0; }
  },
};
