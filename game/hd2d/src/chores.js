// Chores: the cats get the home ready for the party.
//  - clutter (items of kind 'swat'): things that don't belong on a table, the sofa or a cabinet. Claws out (E)!
//  - misplaced things (kind 'push'): push them back into their dotted outline on the floor
//  - rubbish (kind 'trash'): snack leftovers. Pick them up and carry them to the pedal bin by the kitchen.
//    Running over the banana peel makes a cat slip!
//  - energy: the cats get tired. Eat at the food bowls or find treats, nap (sofa, beds and the cat bed are best),
//    or switch to the other cat and let the tired one rest
//  - found friends can be asked to do a chore while the cats rest
import * as THREE from 'three';

const MISPLACED = { pouf: [258, 388], laundry: [292, 553], stump: [152, 540], box: [414, 600], basket: [686, 410] };   // where they start (plan px)
const SOFT = [[192, 410, 252, 548], [118, 350, 160, 392], [194, 346, 230, 380], [407, 279, 540, 380], [410, 87, 512, 222]];   // sofa, armchair, cat bed, beds
const TREATS = [[160, 292, 0], [384, 648, 1.0], [374, 455, 0], [700, 520, .86]];   // hidden snacks: balcony, hall shoe cabinet, bedroom 2, washing machine
const inR = (r, x, y) => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3];

export function makeChores(ctx) {
  const { scene, world, X, Z, S, TEX, blocked, groundAt, sfx, say, poof, cats, FRIENDS, onDone } = ctx;
  const ch = {
    clutter: world.items.filter(i => i.kind === 'swat'), push: world.items.filter(i => i.kind === 'push'),
    bowls: world.items.filter(i => i.kind === 'bowl'), trash: world.items.filter(i => i.kind === 'trash'), treats: [], fx: [], tidied: 0, pushed: 0, binned: 0,
  };
  ch.total = ch.clutter.length + ch.push.length + ch.trash.length;
  const bin = world.bin;

  // ---------------------------------------------------------------- things on tables and the sofa are solid too
  const bb = new THREE.Box3(); world.group.updateMatrixWorld(true);
  function solidify(it) {   // from the 3D model (not its paper card)
    bb.makeEmpty(); it.g.updateWorldMatrix(true, true);
    for (const k of it.g.children) if (!k.userData.paper) bb.expandByObject(k);
    const r = [bb.min.x / S + 410, bb.min.z / S + 400, bb.max.x / S + 410, bb.max.z / S + 400].map((v, i) => v + (i < 2 ? 1 : -1));
    const y0 = Math.max(it.y, bb.min.y), y1 = bb.max.y;
    if (y1 - y0 < .05) return;
    it.solid = { r, y0, y1, top: r[2] - r[0] >= 8 && r[3] - r[1] >= 8 }; world.solids.push(it.solid);
  }
  const unsolid = it => { if (!it.solid) return; const i = world.solids.indexOf(it.solid); if (i >= 0) world.solids.splice(i, 1); it.solid = null; };
  for (const it of world.items) if (it.kind === 'swat' || it.kind === 'decor' || it.kind === 'trash') solidify(it);
  for (const b of ch.bowls) b.food = b.food || b.g.userData.food;

  // ---------------------------------------------------------------- misplaced things and their outlines
  const rectOf = it => [it.px - it.r, it.py - it.r, it.px + it.r, it.py + it.r];
  const dash = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.fillStyle = 'rgba(255,224,138,.16)'; g.beginPath(); g.arc(64, 64, 56, 0, 7); g.fill();
    g.strokeStyle = '#ffe08a'; g.lineWidth = 7; g.setLineDash([14, 11]); g.beginPath(); g.arc(64, 64, 56, 0, 7); g.stroke();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  for (const it of ch.push) {
    it.home = [it.px, it.py];
    [it.px, it.py] = MISPLACED[it.id] || [it.px + 30, it.py];
    it.g.position.set(X(it.px), it.y, Z(it.py));
    it.solid = { r: rectOf(it), y0: 0, y1: it.h, top: true }; world.solids.push(it.solid);
    const m = new THREE.Mesh(new THREE.PlaneGeometry((it.r * 2 + 10) * S, (it.r * 2 + 10) * S), new THREE.MeshBasicMaterial({ map: dash, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(X(it.home[0]), groundAt(it.home[0], it.home[1], .03, .06, 1) + .025, Z(it.home[1])); m.renderOrder = 3;
    scene.add(m); it.mark = m;
  }
  function settle(it) {
    it.done = true; [it.px, it.py] = it.home; it.g.position.set(X(it.px), it.y, Z(it.py)); it.solid.r = rectOf(it);
    it.mark.visible = false; poof(it.px, it.py, .1, 26); sfx.found(); ch.pushed++; progress(`${it.name} is back in place!`);
  }
  // called while the cat walks: move what it walks into (returns true when it pushed, false when it is stuck, null if nothing)
  function push(c, nx, ny, dx, dy) {
    for (const it of ch.push) {
      if (it.done || it.glide || c.y > it.h - .08) continue;
      if (Math.abs(nx - it.px) > it.r + 9 || Math.abs(ny - it.py) > it.r + 6) continue;
      const tx = it.px + dx, ty = it.py + dy;
      it.solid.y1 = -1; const ok = !blocked(tx, ty, .1, it.h - .1, it.r * .8); it.solid.y1 = it.h;   // slides over rugs and the cat bed
      if (!ok) return false;
      it.px = tx; it.py = ty; it.solid.r = rectOf(it); it.g.position.set(X(it.px), it.y, Z(it.py));
      it.g.rotation.y += (dx + dy) * .01; c.energy -= .02;
      if (Math.hypot(it.px - it.home[0], it.py - it.home[1]) < 10) settle(it);
      return true;
    }
    return null;
  }

  // ---------------------------------------------------------------- clutter: claw it away
  const slashTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    g.strokeStyle = '#ffffff'; g.lineCap = 'round';
    for (let i = 0; i < 3; i++) { g.lineWidth = 5 - i; g.beginPath(); g.moveTo(12 + i * 12, 8); g.quadraticCurveTo(30 + i * 12, 30, 18 + i * 12, 58); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  function nearClutter(c) {
    let best = null, bd = .5;
    for (const it of ch.clutter) {
      if (it.done) continue;
      const d = Math.hypot(it.px - c.px, it.py - c.py) * S, dy = it.y - c.y;
      if (d < bd && dy > -.3 && dy < .45) { best = it; bd = d; }
    }
    return best;
  }
  function fling(it, fromX, fromY) {
    it.done = true; unsolid(it);
    if (it.fadeWith) { const a = it.fadeWith.meshes; a.splice(a.indexOf(it.g), 1); it.g.traverse(k => { if (k.isMesh) { k.material.opacity = 1; k.material.depthWrite = true; } }); }
    let dx = it.px - fromX, dy = it.py - fromY; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    it.fly = { vx: dx * 1.6, vz: dy * 1.6, vy: 2.3, t: 0, spin: (Math.random() - .5) * 14 };
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: slashTex, transparent: true, depthWrite: false }));
    s.position.set(X(it.px), it.y + .12, Z(it.py)); s.scale.set(.3, .3, 1); scene.add(s); ch.fx.push({ s, t: .35 });
  }
  function swipe(c, it) {
    fling(it, c.px, c.py);
    c.act = 'meow'; c.actT = .35; c.lunge = 1; c.hx = it.px < c.px ? -1 : 1; c.still = 0; c.energy -= 5;
    sfx.swipe();
  }

  // ---------------------------------------------------------------- food: bowls in the kitchen and treats around the home
  function nearFood(c) {
    for (const b of ch.bowls) if (b.full && Math.hypot(b.px - c.px, b.py - c.py) * S < .42 && c.y < .15) return b;
    for (const t of ch.treats) if (!t.eaten && Math.hypot(t.px - c.px, t.py - c.py) * S < .42 && Math.abs(t.y - c.y) < .3) return t;
    return null;
  }
  function eat(c, f) {
    if (f.kind === 'bowl') { f.full = false; f.refill = 45; f.food.visible = false; c.energy = Math.min(100, c.energy + 50); }
    else { f.eaten = true; f.g.visible = false; c.energy = Math.min(100, c.energy + 35); poof(f.px, f.py, f.y, 14); }
    c.act = 'happy'; c.actT = 1.2; c.still = 0; sfx.munch();
  }
  { // treat packets
    const c = document.createElement('canvas'); c.width = 16; c.height = 20; const g = c.getContext('2d');
    g.fillStyle = '#3a7bd5'; g.fillRect(0, 0, 16, 20); g.fillStyle = '#f2c14e'; g.fillRect(0, 0, 16, 3);
    g.fillStyle = '#ff8c5a'; g.beginPath(); g.ellipse(7, 11, 4, 2.5, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(10, 11); g.lineTo(14, 8); g.lineTo(14, 14); g.fill();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter;
    const mat = new THREE.MeshStandardMaterial({ map: t, roughness: .5 });
    for (const [px, py, y] of TREATS) {
      const g2 = new THREE.Group(); g2.position.set(X(px), y, Z(py)); scene.add(g2);
      const m = new THREE.Mesh(new THREE.BoxGeometry(.11, .14, .04), mat); m.position.y = .07; m.rotation.y = Math.random() * 3; m.castShadow = true; g2.add(m);
      ch.treats.push({ kind: 'treat', name: 'Treats', px, py, y, g: g2, m, eaten: false });
    }
  }

  // ---------------------------------------------------------------- rubbish: carry it to the bin
  function nearTrash(c) {
    if (c.carry) return null;
    let best = null, bd = .42;
    for (const it of ch.trash) {
      if (it.done || it.held || it.glide) continue;
      const d = Math.hypot(it.px - c.px, it.py - c.py) * S, dy = it.y - c.y;
      if (d < bd && dy > -.3 && dy < .45) { best = it; bd = d; }
    }
    return best;
  }
  const nearBin = c => c.carry && Math.hypot(bin.px - c.px, bin.py - c.py) * S < .5 && c.y < bin.top + .2;
  function pickUp(c, it) {
    unsolid(it); it.held = c; c.carry = it; it.home0 = it.home0 || [it.px, it.py, it.y];
    if (it.fadeWith) { const a = it.fadeWith.meshes, i = a.indexOf(it.g); if (i >= 0) a.splice(i, 1); it.g.traverse(k => { if (k.isMesh) { k.material.opacity = 1; k.material.depthWrite = true; } }); it.fadeWith = null; }
    it.g.scale.setScalar(.6); c.act = 'happy'; c.actT = .4; c.still = 0; c.energy -= 1.5; sfx.blip();
  }
  function drop(c) {   // put it down where the cat stands
    const it = c.carry; if (!it) return; c.carry = null; it.held = null;
    it.px = c.px + c.hx * 10; it.py = c.py; it.y = groundAt(it.px, it.py, c.y + .05); it.g.scale.setScalar(1); it.g.rotation.set(0, it.g.rotation.y, 0);
    it.g.position.set(X(it.px), it.y, Z(it.py)); solidify(it); sfx.land();
  }
  function binIt(it, c) {
    it.done = true; it.held = null; if (c) c.carry = null;
    it.g.visible = false; bin.open = 1; poof(bin.px, bin.py, bin.top, 16); sfx.poof(); ch.binned++; progress();
  }
  // a cat running over the banana peel slips (returns true once per slip)
  function slip(c) {
    if (c.slipT > 0 || !c.run || !c.moving || c.air) return false;
    for (const it of ch.trash) if (it.slippery && !it.done && !it.held && Math.hypot(it.px - c.px, it.py - c.py) < 9 && Math.abs(it.y - c.y) < .06) { c.slipT = 2.5; return true; }
    return false;
  }

  // ---------------------------------------------------------------- toy balls: walk into one and it rolls away
  ch.balls = world.items.filter(i => i.kind === 'ball');
  function updateBalls(dt, list) {
    for (const b of ch.balls) {
      for (const c of list) {
        if (!c.moving || Math.abs(c.y - b.y) > .12) continue;
        const dx = b.px - c.px, dy = b.py - c.py, d = Math.hypot(dx, dy);
        if (d < 12 && d > .01) { const sp = (c.run ? 2.6 : 1.5) / S; b.vx = dx / d * sp; b.vy = dy / d * sp; if (c === list[0] && !b.kicked) { sfx.blip(); b.kicked = .3; } }
      }
      if (b.kicked > 0) b.kicked -= dt;
      const v = Math.hypot(b.vx, b.vy); if (v < 2) { b.vx = b.vy = 0; continue; }
      let nx = b.px + b.vx * dt, ny = b.py + b.vy * dt;
      if (blocked(nx, b.py, b.y + .01, .06, 4)) { b.vx *= -.6; nx = b.px; }
      if (blocked(b.px, ny, b.y + .01, .06, 4)) { b.vy *= -.6; ny = b.py; }
      const k = Math.exp(-dt * 1.6); b.vx *= k; b.vy *= k;
      const step = Math.hypot(nx - b.px, ny - b.py) * S; b.px = nx; b.py = ny;
      b.g.position.set(X(b.px), b.y, Z(b.py)); b.g.children[0].rotation.x += step / .035; b.roll = (b.roll || 0) + step / .035; if (b.card) b.card.mesh.rotation.z = Math.sin(b.roll * .5) * .25; b.g.rotation.y = Math.atan2(b.vx, b.vy);
    }
  }

  // ---------------------------------------------------------------- markers: a little bubble over each job near the cat, seen through furniture
  const icon = draw => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    g.fillStyle = '#fff8e6'; g.strokeStyle = '#8a5a2e'; g.lineWidth = 5; g.beginPath(); g.arc(32, 28, 22, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(25, 48); g.lineTo(32, 60); g.lineTo(39, 48); g.fill(); g.lineWidth = 4; g.stroke(); g.fillStyle = '#fff8e6'; g.fillRect(24, 44, 16, 6);
    draw(g); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const ICONS = {
    swat: icon(g => { g.strokeStyle = '#d2452c'; g.lineCap = 'round'; g.lineWidth = 4; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(21 + i * 8, 16); g.quadraticCurveTo(27 + i * 8, 28, 21 + i * 8, 40); g.stroke(); } }),
    trash: icon(g => { g.fillStyle = '#4f9a3a'; g.fillRect(22, 20, 20, 20); g.fillRect(19, 15, 26, 4); g.fillRect(28, 11, 8, 4); g.fillStyle = '#fff8e6'; for (const x of [26, 31, 36]) g.fillRect(x, 23, 2, 14); }),
    push: icon(g => { g.fillStyle = '#3f78a8'; g.beginPath(); for (const [a, b] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) { g.moveTo(32 + a * 15, 28 + b * 15); g.lineTo(32 + a * 7 - b * 6, 28 + b * 7 - a * 6); g.lineTo(32 + a * 7 + b * 6, 28 + b * 7 + a * 6); } g.fill(); g.fillRect(29, 18, 6, 20); g.fillRect(22, 25, 20, 6); }),
  };
  ICONS.bin = icon(g => { g.fillStyle = '#2a8fe0'; g.fillRect(22, 20, 20, 20); g.fillRect(19, 15, 26, 4); g.fillRect(28, 11, 8, 4); g.fillStyle = '#fff8e6'; for (const x of [26, 31, 36]) g.fillRect(x, 23, 2, 14); });
  const jobs = [...ch.clutter, ...ch.trash, ...ch.push];
  for (const it of jobs) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ICONS[it.kind], transparent: true, depthTest: false, depthWrite: false, opacity: 0 }));
    sp.scale.set(.15, .15, 1); sp.renderOrder = 30; sp.visible = false; scene.add(sp); it.marker = sp;
  }
  // the bin glows blue so it is easy to find, brighter while a cat carries rubbish
  const binFx = (() => {
    const g = new THREE.Group(); g.position.set(X(bin.px), 0, Z(bin.py)); scene.add(g);
    const add = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false };
    const ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: TEX.glow, color: '#2f9bff', ...add }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = .016; g.add(ring);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.24, .18, 1.9, 24, 1, true), new THREE.MeshBasicMaterial({ map: TEX.beam, color: '#79c4ff', side: THREE.DoubleSide, depthTest: false, ...add }));
    beam.rotation.x = Math.PI; beam.position.y = .95; beam.renderOrder = 25; g.add(beam);
    const light = new THREE.PointLight('#4aa8ff', 1.5, 2.2, 1.2); light.position.set(0, .8, .2); g.add(light);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(.2, .018, 8, 40), new THREE.MeshBasicMaterial({ color: '#7cc8ff', transparent: true, depthWrite: false })); halo.rotation.x = -Math.PI / 2; halo.position.y = .03; g.add(halo);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ICONS.bin, transparent: true, depthTest: false, depthWrite: false, opacity: 0 }));
    sp.renderOrder = 31; scene.add(sp);
    return { ring, beam, light, sp, halo };
  })();
  function updateBin(c) {
    const t = performance.now() / 1000, carry = !!c.carry, k = carry ? 1 : .75, w = .75 + Math.sin(t * (carry ? 5 : 2.5)) * .25;
    binFx.ring.material.opacity = k * w; binFx.ring.scale.setScalar(.8 + k * .5 + w * .1);
    binFx.beam.material.opacity = Math.min(1, k * w * .95); binFx.light.intensity = k * w * 3.2; binFx.halo.material.opacity = k * (.6 + w * .4); binFx.halo.scale.setScalar(1 + (t * .6 % 1) * (carry ? .5 : .25));
    const lit = !ctx.lit || ctx.lit(bin.px, bin.py), show = lit && (carry || Math.hypot(bin.px - c.px, bin.py - c.py) * S < 3.2), m = binFx.sp.material;
    m.opacity += ((show ? .95 : 0) - m.opacity) * .15; binFx.sp.visible = m.opacity > .02;
    if (binFx.sp.visible) { binFx.sp.position.set(X(bin.px), bin.top + .25 + Math.sin(t * 3) * .03, Z(bin.py)); const cp = ctx.camPos && ctx.camPos(); binFx.sp.scale.setScalar((carry ? 1.3 : 1) * (cp ? Math.min(.15, binFx.sp.position.distanceTo(cp) * .035) : .15)); }
  }
  function updateMarkers(c) {
    updateBin(c);
    const near = jobs.filter(it => !it.done && !it.held && !it.glide && !it.fly && Math.hypot(it.px - c.px, it.py - c.py) * S < 3.2 && (!ctx.lit || ctx.lit(it.px, it.py)))
      .sort((a, b) => Math.hypot(a.px - c.px, a.py - c.py) - Math.hypot(b.px - c.px, b.py - c.py)).slice(0, 5);
    const t = performance.now() / 1000;
    for (const it of jobs) {
      const m = it.marker, on = near.includes(it), mat = m.material;
      mat.opacity += ((on ? .95 : 0) - mat.opacity) * .15; m.visible = mat.opacity > .02;
      if (m.visible) { const top = it.solid ? it.solid.y1 : it.y + (it.h || .2); m.position.set(X(it.px), top + .13 + Math.sin(t * 3 + it.px) * .02, Z(it.py)); const cp = ctx.camPos && ctx.camPos(); if (cp) m.scale.setScalar(Math.min(.15, m.position.distanceTo(cp) * .035)); }
    }
  }

  // ---------------------------------------------------------------- friends who help
  const target = () => ch.clutter.find(i => !i.done && !i.claimed) || ch.trash.find(i => !i.done && !i.claimed && !i.held) || ch.push.find(i => !i.done && !i.claimed);
  function offerHelp(f) {
    if (f.help) return say(f.name, ["I'm on it!"]);
    if (f.cool > 0) return say(f.name, ['Phew, I need a little break... ask me again soon!']);
    const it = target();
    if (!it) return say(f.name, ['Everything looks tidy already!']);
    say(f.name, [it.kind === 'push' ? `Leave the ${it.name.toLowerCase()} to me. You go and have a nap!` : it.kind === 'trash' ? `I'll put that ${it.name.toLowerCase()} in the bin. Have a rest!` : `I'll take care of the ${it.name.toLowerCase()}. Have a rest!`],
      () => { it.claimed = true; f.help = { it, phase: 'go', t: 0, from: [f.px, f.py, f.y], seat: [f.px, f.py, f.y] }; });
  }
  const lerp = (a, b, t) => a + (b - a) * t;
  // found friends tidy by themselves: now and then each picks a job near it, in the room it is in,
  // hops over and does it. The player can't steer them, only watch.
  function autoHelp(f) {
    if (f.help || f.cool > 0 || !ctx.roomAt) return;
    const room = ctx.roomAt(f.px, f.py), { cat } = cats(); if (!room) return;
    let best = null, bd = 3.6;
    for (const it of jobs) {
      if (it.done || it.claimed || it.held || it.fly || it.glide || ctx.roomAt(it.px, it.py) !== room) continue;
      if (Math.hypot(it.px - cat.px, it.py - cat.py) * S < .5) continue;   // the cat is about to do that one
      const d = Math.hypot(it.px - f.px, it.py - f.py) * S;
      if (d < bd) { best = it; bd = d; }
    }
    if (best) { best.claimed = true; f.help = { it: best, phase: 'go', t: 0, from: [f.px, f.py, f.y] }; }
    else f.cool = 1.5;   // look again in a moment
  }
  function updateHelp(f, dt) {
    const h = f.help; if (!h) { if (f.cool > 0) f.cool -= dt; return; }
    h.t += dt; const it = h.it;
    const to = h.to || (h.to = it.kind === 'push' ? [it.px + (it.home[0] < it.px ? it.r + 10 : -it.r - 10), it.py, groundAt(it.px + (it.home[0] < it.px ? it.r + 10 : -it.r - 10), it.py, .3)] : [it.px + (f.px < it.px ? -12 : 12), it.py, it.y]);
    if (h.phase === 'go') {
      if (it.done || it.held) { it.claimed = false; f.help = null; f.cool = 2; return; }
      const a = h.from, dist = Math.hypot(to[0] - a[0], to[1] - a[1]) * S, dur = h.dur || (h.dur = Math.max(.7, dist / 1.4)), hops = Math.max(1, Math.round(dist / .3));
      const k = Math.min(1, h.t / dur), e = k * k * (3 - 2 * k);
      f.px = lerp(a[0], to[0], e); f.py = lerp(a[1], to[1], e);
      f.y = lerp(a[2], to[2], e) + Math.abs(Math.sin(k * Math.PI * hops)) * .1 + Math.sin(k * Math.PI) * Math.min(.5, Math.abs(to[2] - a[2]) * .6 + .05);
      if (k >= 1) { h.phase = 'work'; h.t = 0; f.cheer = .8; }
    } else if (h.phase === 'work' && h.t > .5 && !h.did) {
      h.did = true;
      if (it.done || it.held) { it.claimed = false; }
      else {
        if (it.kind === 'push') it.glide = { from: [it.px, it.py], t: 0 };
        else if (it.kind === 'trash') { unsolid(it); it.glide = { from: [it.px, it.py, it.y], t: 0 }; sfx.blip(); }
        else { fling(it, f.px, f.py); sfx.swipe(); }
        ctx.onHelp && ctx.onHelp(f, it);
      }
    } else if (h.phase === 'work' && h.t > 1.3) {
      // jump down if it was up on something
      f.help = null; f.cool = 10 + Math.random() * 6; f.y = Math.max(groundAt(f.px, f.py, f.y + .02), 0);
    }
  }

  // ---------------------------------------------------------------- energy
  function updateEnergy(c, dt, partner) {
    if (c.moving) c.energy -= dt * (c.run ? 1.8 : .7) * (partner ? .6 : 1);
    const asleep = c.still > 18 || c.nap;
    if (!c.moving && !c.air && c.still > 2) {
      const soft = (SOFT.some(r => inR(r, c.px, c.py)) || (world.softSpots || []).some(r => inR(r, c.px, c.py))) && c.y > 0;
      c.energy += dt * (asleep ? 7 : 2.5) * (soft || c.onBed ? 2 : 1);
    }
    c.energy = Math.max(0, Math.min(100, c.energy));
  }

  // ---------------------------------------------------------------- progress
  const left = () => ch.total - ch.tidied - ch.pushed - ch.binned;
  function progress(msg) { if (onDone && left() === 0) onDone(); }

  return {
    ch, push, nearClutter, swipe, nearFood, eat, offerHelp, autoHelp, left, nearTrash, nearBin, pickUp, drop, binIt, slip,
    done: () => left() === 0,
    // the nearest thing the controlled cat can do something with, for the on-screen tag
    hint(c) {
      if (nearBin(c)) return { x: bin.px, y: bin.py, h: bin.top + .3, text: 'Bin it!' };
      const it = nearClutter(c); if (it) return { x: it.px, y: it.py, h: it.y + .3, text: 'Swipe!' };
      const tr = nearTrash(c); if (tr) return { x: tr.px, y: tr.py, h: tr.y + .3, text: 'Pick up' };
      const f = nearFood(c); if (f) return { x: f.px, y: f.py, h: f.y + .3, text: 'Eat' };
      return null;
    },
    update(dt) {
      const { cat, pal } = cats();
      updateEnergy(cat, dt, false); updateEnergy(pal, dt, !pal.rest); updateMarkers(cat); updateBalls(dt, [cat, pal]);
      for (const it of ch.clutter) {
        if (!it.fly) continue;
        const f = it.fly; f.t += dt; f.vy -= 9 * dt;
        it.px += f.vx * dt / S; it.py += f.vz * dt / S; it.y += f.vy * dt;
        it.g.position.set(X(it.px), it.y, Z(it.py)); it.g.rotation.x += f.spin * dt; it.g.rotation.z += f.spin * .7 * dt;
        if (f.t > .6) { it.fly = null; it.g.visible = false; poof(it.px, it.py, it.y, 18); sfx.poof(); ch.tidied++; progress(); }
      }
      for (const it of ch.push) if (it.glide) {
        it.glide.t += dt; const k = Math.min(1, it.glide.t / 1.2);
        it.px = lerp(it.glide.from[0], it.home[0], k); it.py = lerp(it.glide.from[1], it.home[1], k); it.g.position.set(X(it.px), it.y, Z(it.py)); it.solid.r = rectOf(it);
        if (k >= 1) { it.glide = null; settle(it); }
      }
      for (const it of ch.trash) {
        if (it.held) {   // in the cat's mouth, on the side it faces
          const c = it.held, yaw = ctx.yaw(), lx = Math.cos(yaw), lz = -Math.sin(yaw), fx = Math.sin(yaw), fz = Math.cos(yaw);
          it.g.position.set(X(c.px) + lx * c.hx * .1 + fx * .03, c.y + .07 + Math.abs(Math.sin(c.dist * 9)) * .012, Z(c.py) + lz * c.hx * .1 + fz * .03);
          it.px = c.px; it.py = c.py; it.y = c.y;
        } else if (it.glide) {   // a friend sends it flying into the bin
          it.glide.t += dt; const k = Math.min(1, it.glide.t / 1), f = it.glide.from;
          it.g.position.set(X(lerp(f[0], bin.px, k)), lerp(f[2], bin.top + .05, k) + Math.sin(k * Math.PI) * .8, Z(lerp(f[1], bin.py, k))); it.g.rotation.x += dt * 9;
          if (k >= 1) { it.glide = null; binIt(it); }
        }
      }
      if (bin.open > 0) bin.open = Math.max(0, bin.open - dt * 1.2);
      bin.lid.rotation.z = -Math.min(1, bin.open * 2.5) * 1.15;
      for (const c of [cat, pal]) if (c.slipT > 0) c.slipT -= dt;
      for (const it of ch.push) if (it.mark.visible) it.mark.material.opacity = .65 + Math.sin(performance.now() / 250) * .3;
      for (let i = ch.fx.length - 1; i >= 0; i--) { const e = ch.fx[i]; e.t -= dt; e.s.material.opacity = Math.max(0, e.t / .35); e.s.scale.setScalar(.3 + (.35 - e.t)); if (e.t <= 0) { scene.remove(e.s); ch.fx.splice(i, 1); } }
      for (const b of ch.bowls) if (!b.full) { b.refill -= dt; if (b.refill <= 0) { b.full = true; b.food.visible = true; } }
      for (const t of ch.treats) if (!t.eaten) { t.m.rotation.y += dt * 1.5; t.m.position.y = .08 + Math.sin(performance.now() / 300 + t.px) * .02; if (t.card) t.card.mesh.position.y = .02 + Math.sin(performance.now() / 300 + t.px) * .02; }
      for (const f of FRIENDS) updateHelp(f, dt);
    },
  };
}
