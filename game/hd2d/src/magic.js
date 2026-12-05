// A little everyday magic around the home: crystals that float and hum when a cat comes close,
// paper lanterns drifting under the living-room ceiling, origami cranes on the wing, books that
// read themselves in the study, fairy lights, glowing mushrooms and wandering wisps of light.
// None of it gets in the cats' way: it is all decoration (no solids), drawn in its own group.
import * as THREE from 'three';

const glowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.18, 'rgba(255,255,255,.75)'); gr.addColorStop(.45, 'rgba(255,255,255,.2)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const paperTex = (() => {   // a faint fibre texture for the lantern paper and the cranes
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(150,120,90,${.04 + Math.random() * .06})`; g.lineWidth = .6 + Math.random(); g.beginPath(); const x = Math.random() * 128, y = Math.random() * 128, a = Math.random() * 6.3, l = 4 + Math.random() * 12; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
})();

export function makeMagic({ scene, X, Z, S, groundAt, blocked, lit, onNear }) {
  const root = new THREE.Group(); root.name = 'magic'; scene.add(root);
  const glows = [];   // sprites: dimmed by hand in rooms that are dark (sprites skip the room shader)
  function glow(col, size, op = .8) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: op, fog: false }));
    s.scale.setScalar(size); s.userData.op = op; glows.push(s); return s;
  }
  const std = o => new THREE.MeshStandardMaterial({ roughness: .7, ...o });

  // ---- floating crystals, one in every room: they bob, turn, and ring when a cat comes near
  const CRYSTALS = [
    [300, 430, '#9fe8ff'], [300, 262, '#c8ffd8'], [592, 380, '#ffd0f0'], [515, 262, '#d8c4ff'],
    [722, 200, '#ffe3a8'], [736, 132, '#a8f0ff'], [735, 330, '#b8ffe8'], [700, 478, '#ffc8d8'],
  ];
  const cGeo = new THREE.OctahedronGeometry(.11, 0); cGeo.scale(1, 1.7, 1);
  const shardGeo = new THREE.OctahedronGeometry(.032, 0); shardGeo.scale(1, 1.6, 1);
  // float over open floor: look outwards from the spot for the nearest place with nothing tall around it
  const open = (px, py) => {
    for (let r = 0; r <= 90; r += 6) for (let a = 0; a < 6.28; a += r ? 6 / r : 7) {
      const x = px + Math.cos(a) * r, y = py + Math.sin(a) * r;
      if (!blocked(x, y, 0, 1.4, 22)) return [x, y];
    }
    return [px, py];
  };
  const crystals = CRYSTALS.map(([px0, py0, col], i) => {
    const [px, py] = open(px0, py0);
    const g = new THREE.Group(), gy = Math.max(0, groundAt(px, py, 1.3, 1.3, 3)), cy = Math.max(.95, gy + .6); g.position.set(X(px), cy, Z(py)); root.add(g);
    const mat = std({ color: col, emissive: col, emissiveIntensity: .7, roughness: .2, metalness: .2, flatShading: true }); mat.color.offsetHSL(0, .25, -.12); mat.emissive.offsetHSL(0, .3, -.15);
    const m = new THREE.Mesh(cGeo, mat); g.add(m);
    const shards = [0, 1, 2].map(k => { const s = new THREE.Mesh(shardGeo, mat); g.add(s); return s; });
    const h = glow(col, .9, .5); g.add(h);
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(.9, .9), new THREE.MeshBasicMaterial({ map: glowTex, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .3 }));
    pool.rotation.x = -Math.PI / 2; pool.userData.op = .3; pool.renderOrder = 3; g.add(pool);   // soft light on the floor below
    return { px, py, g, m, shards, h, pool, gy, cy, ph: i * 1.3, spin: 0, near: false, col: new THREE.Color(col) };
  });

  // ---- paper lanterns drifting under the living-room ceiling
  const LANTERNS = [[140, 430, '#ffb35c'], [235, 395, '#ff9a8a'], [322, 500, '#ffd27a'], [165, 610, '#ffc0a0'], [285, 680, '#ffb35c'], [205, 520, '#ffe08a'], [118, 255, '#ffc27a'], [270, 300, '#ff9a8a']];
  const lGeo = new THREE.SphereGeometry(.13, 14, 10); lGeo.scale(1, 1.25, 1);
  const capGeo = new THREE.CylinderGeometry(.05, .06, .03, 10), capMat = std({ color: '#5a3618' });
  const lanterns = LANTERNS.map(([px, py, col], i) => {
    const g = new THREE.Group(); g.position.set(X(px), 1.55 + (i % 3) * .1, Z(py)); root.add(g);
    const body = new THREE.Mesh(lGeo, std({ color: col, map: paperTex, emissive: col, emissiveIntensity: .95, roughness: 1, side: THREE.DoubleSide }));
    const top = new THREE.Mesh(capGeo, capMat); top.position.y = .16; const bot = top.clone(); bot.position.y = -.16;
    const tassel = new THREE.Mesh(new THREE.CylinderGeometry(.006, .012, .09, 5), std({ color: '#c0392b' })); tassel.position.y = -.22;
    const h = glow(col, .85, .5); g.add(body, top, bot, tassel, h);
    return { g, h, px, py, x0: g.position.x, z0: g.position.z, y0: g.position.y, ph: i * 2.1 };
  });

  // ---- origami cranes circling: living room, bedroom and over the balcony
  function crane(col) {
    const g = new THREE.Group(), mat = std({ color: col, map: paperTex, roughness: 1, side: THREE.DoubleSide, flatShading: true });
    const tri = (pts) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); geo.computeVertexNormals(); const m = new THREE.Mesh(geo, mat); m.castShadow = true; return m; };
    // body: a folded diamond, with neck and tail points
    g.add(tri([0, .025, -.09, 0, -.02, 0, .018, .01, 0, 0, .025, -.09, -.018, .01, 0, 0, -.02, 0]));
    g.add(tri([0, -.02, 0, 0, .025, .09, .018, .01, 0, 0, -.02, 0, -.018, .01, 0, 0, .025, .09]));
    g.add(tri([0, .02, .07, 0, .1, .12, .006, .03, .085]));      // neck
    g.add(tri([0, .1, .12, 0, .085, .15, .005, .095, .118]));    // head
    g.add(tri([0, .02, -.07, 0, .09, -.13, .006, .03, -.085]));  // tail
    const wing = s => { const w = new THREE.Group(); w.add(tri([0, .01, -.04, s * .17, .02, -.005, 0, .01, .04])); g.add(w); return w; };
    return { g, wl: wing(1), wr: wing(-1) };
  }
  const CRANES = [[220, 540, 1.1, 1.2, '#ff9db0'], [230, 520, .8, 1.4, '#fff6e0'], [480, 130, .8, 1.3, '#9fd4ff'], [210, 272, .9, 1.15, '#c8f0a8'], [180, 650, .6, 1.1, '#ffe08a']];
  const cranes = CRANES.map(([px, py, r, y, col], i) => {
    const c = crane(col); c.g.scale.setScalar(1.25); root.add(c.g);
    return { ...c, cx: X(px), cz: Z(py), r, y, px, py, ph: i * 1.7, v: (i % 2 ? -1 : 1) * (.35 + i * .04) };
  });

  // ---- books that read themselves in the study
  const BOOKCOL = ['#c0504d', '#4f81bd', '#9bbb59', '#8064a2', '#f2a33a'];
  const pageMat = std({ color: '#fffaf0', roughness: 1, emissive: '#fff2d0', emissiveIntensity: .15 });
  const books = BOOKCOL.map((col, i) => {
    const g = new THREE.Group(); root.add(g);
    const cover = std({ color: col, roughness: .8 });
    const half = s => { const h = new THREE.Group(); const c = new THREE.Mesh(new THREE.BoxGeometry(.1, .006, .14), cover); c.position.x = s * .05; const p = new THREE.Mesh(new THREE.BoxGeometry(.094, .012, .13), pageMat); p.position.set(s * .049, .008, 0); h.add(c, p); c.castShadow = true; g.add(h); return h; };
    const flutter = new THREE.Mesh(new THREE.PlaneGeometry(.09, .13), pageMat); flutter.position.y = .014; flutter.geometry.translate(.045, 0, 0); flutter.rotation.x = -Math.PI / 2;
    const fp = new THREE.Group(); fp.add(flutter); g.add(fp);
    const sp = glow('#fff0b0', .32, .35); sp.position.y = .05; g.add(sp);
    return { g, sp, l: half(-1), r: half(1), fp, ph: i / BOOKCOL.length * Math.PI * 2 };
  });
  const BOOK_C = [455, 330], BOOK_Y = 1.1;

  // ---- fairy lights strung along a wall in the living room, bedroom and study
  const STRINGS = [[[95, 352], [350, 352]], [[370, 52], [596, 52]], [[368, 238], [540, 238]], [[93, 228], [330, 228]]];
  const FAIRY = ['#fff1b8', '#ffc4e0', '#c8f4ff', '#d8ffc0', '#ffd9a0'];
  let bulbs = 0; const bulbGeo = new THREE.SphereGeometry(.018, 8, 6), bulbMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const N = 22, fairy = new THREE.InstancedMesh(bulbGeo, bulbMat, STRINGS.length * N), fcol = [], fpos = [];
  const wireMat = std({ color: '#3d5a2a', roughness: 1 });
  STRINGS.forEach(([a, b]) => {
    const A = new THREE.Vector3(X(a[0]), 2.28, Z(a[1])), B = new THREE.Vector3(X(b[0]), 2.28, Z(b[1]));
    const loops = Math.max(2, Math.round(A.distanceTo(B) / 1.1)), pts = [];
    for (let i = 0; i <= 80; i++) { const t = i / 80, p = A.clone().lerp(B, t); p.y -= Math.abs(Math.sin(t * loops * Math.PI)) * .2; pts.push(p); }
    const curve = new THREE.CatmullRomCurve3(pts);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 120, .004, 4), wireMat));
    for (let i = 0; i < N; i++) {
      const p = curve.getPoint((i + .5) / N); p.y -= .015; fpos.push(p);
      fairy.setMatrixAt(bulbs, new THREE.Matrix4().makeTranslation(p.x, p.y, p.z));
      const c = new THREE.Color(FAIRY[bulbs % FAIRY.length]); fcol.push(c); fairy.setColorAt(bulbs, c); bulbs++;
    }
  });
  fairy.frustumCulled = false; root.add(fairy);

  // ---- glowing mushrooms on the floor or on top of furniture in quiet corners
  const SHROOMS = [[100, 236, '#7ff0e0'], [326, 316, '#ffa8e8'], [557, 484, '#9fe8ff'], [640, 440, '#b8ffb0'], [372, 462, '#ffd27a'], [592, 58, '#c8a8ff'], [96, 724, '#7ff0e0'], [748, 290, '#ffa8e8']];
  const stemGeo = new THREE.CylinderGeometry(.012, .018, .07, 7), capG = new THREE.SphereGeometry(.04, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  const stemMat = std({ color: '#fff6e6', emissive: '#fff0d0', emissiveIntensity: .25 });
  const shrooms = SHROOMS.map(([px, py, col], i) => {
    const y = Math.max(0, groundAt(px, py, 2.2, 2.2, 3)), g = new THREE.Group(); g.position.set(X(px), y, Z(py)); root.add(g);
    const cap = std({ color: col, emissive: col, emissiveIntensity: .9, roughness: .5 });
    [[0, 0, 1], [.05, .03, .7], [-.04, .035, .55]].forEach(([dx, dz, s]) => {
      const st = new THREE.Mesh(stemGeo, stemMat); st.scale.setScalar(s); st.position.set(dx, .035 * s, dz);
      const c = new THREE.Mesh(capG, cap); c.scale.set(s, s * .8, s); c.position.set(dx, .068 * s, dz); g.add(st, c);
    });
    const h = glow(col, .5, .45); h.position.y = .06; g.add(h);
    return { g, cap, h, px, py, ph: i * .9 };
  });

  // ---- wisps: little lights that wander about each room on their own slow paths
  const WISPS = [[220, 520, 1.1, .7], [470, 120, .8, .5], [450, 350, .6, .5], [680, 380, .4, .3], [230, 275, .9, .35], [500, 510, .5, .3]];
  const wisps = WISPS.map(([px, py, rx, rz], i) => {
    const col = ['#fff3b0', '#c8f4ff', '#ffd0f0', '#d8ffc0'][i % 4], g = new THREE.Group(); root.add(g);
    const core = new THREE.Mesh(new THREE.SphereGeometry(.018, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(2.2) }));
    const h = glow(col, .38, .7); g.add(core, h);
    return { g, h, core, cx: X(px), cz: Z(py), rx, rz, px, py, ph: i * 1.9, v: .25 + i * .03 };
  });

  // dim glows that sit in rooms the cat can't see right now
  const roomOp = [];
  const setGlow = (s, on, k) => { s.material.opacity += ((on ? s.userData.op : s.userData.op * .12) - s.material.opacity) * k; };
  const tmp = new THREE.Vector3();

  return {
    root, crystals, lanterns, cranes, books, shrooms, wisps,
    update(dt, T, cat) {
      const k = Math.min(1, dt * 3);
      for (const c of crystals) {
        const d = cat ? Math.hypot(cat.px - c.px, cat.py - c.py) * S : 9, near = d < .75, on = lit(c.px, c.py);
        if (near && !c.near && onNear) onNear(c, 'crystal');
        c.near = near; c.spin += ((near ? 4 : .6) - c.spin) * Math.min(1, dt * 2);
        c.m.rotation.y += c.spin * dt; c.g.position.y = c.cy + Math.sin(T * 1.1 + c.ph) * .06 + (near ? .08 : 0);
        c.m.material.emissiveIntensity = (near ? 1.8 : .7) + Math.sin(T * 2.5 + c.ph) * .2;
        c.shards.forEach((s, i) => { const a = T * (near ? 2.6 : .9) + i * 2.094 + c.ph; s.position.set(Math.cos(a) * .24, Math.sin(a * 1.3) * .06, Math.sin(a) * .24); s.rotation.y = a * 2; });
        c.h.userData.op = near ? .9 : .5; c.h.scale.setScalar(.9 + Math.sin(T * 2.5 + c.ph) * .08 + (near ? .35 : 0));
        c.pool.position.y = c.gy - c.g.position.y + .02; setGlow(c.h, on, k); setGlow(c.pool, on, k);
      }
      for (const l of lanterns) {
        l.g.position.set(l.x0 + Math.sin(T * .23 + l.ph) * .12, l.y0 + Math.sin(T * .7 + l.ph) * .05, l.z0 + Math.cos(T * .19 + l.ph) * .1);
        l.g.rotation.y = Math.sin(T * .3 + l.ph) * .4; l.g.rotation.z = Math.sin(T * .9 + l.ph) * .05;
        setGlow(l.h, lit(l.px, l.py), k);
      }
      for (const c of cranes) {
        const a = T * c.v + c.ph;
        c.g.position.set(c.cx + Math.cos(a) * c.r, c.y + Math.sin(T * 1.3 + c.ph) * .1, c.cz + Math.sin(a) * c.r * .7);
        tmp.set(-Math.sin(a) * c.r * Math.sign(c.v), 0, Math.cos(a) * c.r * .7 * Math.sign(c.v));
        c.g.rotation.set(0, Math.atan2(tmp.x, tmp.z), -Math.sign(c.v) * .25);
        const f = Math.sin(T * 7 + c.ph) * .65; c.wl.rotation.z = f; c.wr.rotation.z = -f;
      }
      books.forEach((b, i) => {
        const a = T * .35 + b.ph;
        b.g.position.set(X(BOOK_C[0]) + Math.cos(a) * .42, BOOK_Y + Math.sin(T * .9 + b.ph) * .08, Z(BOOK_C[1]) + Math.sin(a) * .3);
        b.g.rotation.set(-.35, -a + Math.PI / 2, 0);
        const open = .3 + Math.sin(T * 1.2 + b.ph) * .12; b.l.rotation.z = -open; b.r.rotation.z = open;
        const f = (T * .45 + i * .37) % 1, e = f < .6 ? 0 : (1 - Math.cos((f - .6) / .4 * Math.PI)) / 2;   // a page turns every couple of seconds
        b.fp.rotation.z = open + e * (Math.PI - 2 * open);
        setGlow(b.sp, lit(BOOK_C[0], BOOK_C[1]), k);
      });
      for (let i = 0; i < bulbs; i++) {
        const tw = .55 + .45 * Math.max(0, Math.sin(T * (1.3 + (i % 5) * .37) + i * 1.7));
        fairy.setColorAt(i, tmp.set(fcol[i].r, fcol[i].g, fcol[i].b).multiplyScalar(.6 + tw * 1.9));
      }
      fairy.instanceColor.needsUpdate = true;
      for (const s of shrooms) {
        s.cap.emissiveIntensity = .75 + Math.sin(T * 1.4 + s.ph) * .3;
        s.h.userData.op = .38 + Math.sin(T * 1.4 + s.ph) * .12; setGlow(s.h, lit(s.px, s.py), k);
      }
      for (const w of wisps) {
        const a = T * w.v + w.ph;
        w.g.position.set(w.cx + Math.sin(a) * w.rx, .6 + Math.sin(a * 1.7) * .3 + Math.sin(T * 3 + w.ph) * .03, w.cz + Math.sin(a * 2) * w.rz);
        setGlow(w.h, lit(w.px, w.py), k);
        w.core.visible = lit(w.px, w.py);
      }
    },
  };
}
