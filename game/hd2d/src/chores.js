// Chores: the cats get the home ready for the party.
//  - clutter (items of kind 'swat'): things that don't belong on a table, the sofa or a cabinet. Claws out (E)!
//  - misplaced things (kind 'push'): push them back into their dotted outline on the floor
//  - energy: the cats get tired. Eat at the food bowls or find treats, nap (sofa, beds and the cat bed are best),
//    or switch to the other cat and let the tired one rest
//  - found friends can be asked to do a chore while the cats rest
import * as THREE from 'three';

const MISPLACED = { pouf: [258, 388], laundry: [292, 553], stump: [152, 540] };   // where they start (plan px)
const SOFT = [[192, 410, 252, 548], [118, 350, 160, 392], [194, 346, 230, 380], [407, 279, 540, 380], [410, 87, 512, 222]];   // sofa, armchair, cat bed, beds
const TREATS = [[160, 292, 0], [447, 655, .88], [374, 455, 0], [700, 520, .86]];   // hidden snacks: balcony, hall cabinet, bedroom 2, washing machine
const inR = (r, x, y) => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3];

export function makeChores(ctx) {
  const { scene, world, X, Z, S, TEX, blocked, groundAt, sfx, say, poof, cats, FRIENDS, onDone } = ctx;
  const ch = {
    clutter: world.items.filter(i => i.kind === 'swat'), push: world.items.filter(i => i.kind === 'push'),
    bowls: world.items.filter(i => i.kind === 'bowl'), treats: [], fx: [], tidied: 0, pushed: 0,
  };
  ch.total = ch.clutter.length + ch.push.length;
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
    it.done = true;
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

  // ---------------------------------------------------------------- friends who help
  const target = () => ch.clutter.find(i => !i.done && !i.claimed) || ch.push.find(i => !i.done && !i.claimed);
  function offerHelp(f) {
    if (f.help) return say(f.name, ["I'm on it!"]);
    if (f.cool > 0) return say(f.name, ['Phew, I need a little break... ask me again soon!']);
    const it = target();
    if (!it) return say(f.name, ['Everything looks tidy already!']);
    say(f.name, [it.kind === 'push' ? `Leave the ${it.name.toLowerCase()} to me. You go and have a nap!` : `I'll take care of the ${it.name.toLowerCase()}. Have a rest!`],
      () => { it.claimed = true; f.help = { it, phase: 'go', t: 0, from: [f.px, f.py, f.y], seat: [f.px, f.py, f.y] }; });
  }
  const lerp = (a, b, t) => a + (b - a) * t;
  function updateHelp(f, dt) {
    const h = f.help; if (!h) { if (f.cool > 0) f.cool -= dt; return; }
    h.t += dt; const it = h.it;
    const to = it.kind === 'push' ? [it.px + (it.home[0] < it.px ? it.r + 10 : -it.r - 10), it.py, groundAt(it.px, it.py, 2)] : [it.px + 14, it.py, it.y];
    if (h.phase === 'go' || h.phase === 'back') {
      const a = h.phase === 'go' ? h.from : to, b = h.phase === 'go' ? to : h.seat, k = Math.min(1, h.t / 1.5), e = k * k * (3 - 2 * k);
      f.px = lerp(a[0], b[0], e); f.py = lerp(a[1], b[1], e); f.y = lerp(a[2], b[2], e) + Math.sin(k * Math.PI) * .45;
      if (k >= 1) { if (h.phase === 'back') { f.help = null; f.cool = 30; } else { h.phase = 'work'; h.t = 0; f.cheer = 1; } }
    } else if (h.phase === 'work' && h.t > .6 && !h.did) {
      h.did = true;
      if (it.done) { /* a cat beat them to it */ }
      else if (it.kind === 'push') it.glide = { from: [it.px, it.py], t: 0 };
      else { fling(it, f.px, f.py); sfx.swipe(); }
    } else if (h.phase === 'work' && h.t > 1.8) { h.phase = 'back'; h.t = 0; h.from = [f.px, f.py, f.y]; }
  }

  // ---------------------------------------------------------------- energy
  function updateEnergy(c, dt, partner) {
    if (c.moving) c.energy -= dt * (c.run ? 1.8 : .7) * (partner ? .6 : 1);
    const asleep = c.still > 18 || c.nap;
    if (!c.moving && !c.air && c.still > 2) {
      const soft = SOFT.some(r => inR(r, c.px, c.py)) && c.y > 0;
      c.energy += dt * (asleep ? 7 : 2.5) * (soft || c.onBed ? 2 : 1);
    }
    c.energy = Math.max(0, Math.min(100, c.energy));
  }

  // ---------------------------------------------------------------- progress
  const left = () => ch.total - ch.tidied - ch.pushed;
  function progress(msg) { if (onDone && left() === 0) onDone(); }

  return {
    ch, push, nearClutter, swipe, nearFood, eat, offerHelp, left,
    done: () => left() === 0,
    // the nearest thing the controlled cat can do something with, for the on-screen tag
    hint(c) {
      const it = nearClutter(c); if (it) return { x: it.px, y: it.py, h: it.y + .3, text: 'Swipe!' };
      const f = nearFood(c); if (f) return { x: f.px, y: f.py, h: f.y + .3, text: 'Eat' };
      return null;
    },
    update(dt) {
      const { cat, pal } = cats();
      updateEnergy(cat, dt, false); updateEnergy(pal, dt, !pal.rest);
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
      for (const it of ch.push) if (it.mark.visible) it.mark.material.opacity = .65 + Math.sin(performance.now() / 250) * .3;
      for (let i = ch.fx.length - 1; i >= 0; i--) { const e = ch.fx[i]; e.t -= dt; e.s.material.opacity = Math.max(0, e.t / .35); e.s.scale.setScalar(.3 + (.35 - e.t)); if (e.t <= 0) { scene.remove(e.s); ch.fx.splice(i, 1); } }
      for (const b of ch.bowls) if (!b.full) { b.refill -= dt; if (b.refill <= 0) { b.full = true; b.food.visible = true; } }
      for (const t of ch.treats) if (!t.eaten) { t.m.rotation.y += dt * 1.5; t.m.position.y = .08 + Math.sin(performance.now() / 300 + t.px) * .02; }
      for (const f of FRIENDS) updateHelp(f, dt);
    },
  };
}
