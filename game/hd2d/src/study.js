// The study (the second bedroom), from the photos: a white desk with two monitors under a pinboard
// along the west wall, the cat tree in front of the balcony window, the green hiking map, the white
// bookcase and tall cabinet on the north wall, the navy sofa bed under the cat poster on the east
// wall, and the drying racks by the door.
// Plan: room x 362..545, y 232..470 (px, 66 px = 1 m). North is up (small y).
import * as THREE from 'three';
import { RoundedBoxGeometry as RB } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function buildStudy(h) {
  const { X, Z, L, add, box, boxAt, cyl, solid, fade, fades, occluder, std, canvasTex, shadowy, world, plant, books, M } = h;
  const FACE = { s: 0, e: Math.PI / 2, n: Math.PI, w: -Math.PI / 2 };
  const mk = (geo, mat, x, y, z, parent, shadow = true) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o; };
  const G = (px, py, y = 0, rot = 0) => { const g = new THREE.Group(); g.position.set(X(px), y, Z(py)); g.rotation.y = rot; add(g); return g; };
  const Bx = (w, hh, d) => new THREE.BoxGeometry(w, hh, d);
  const Rb = (w, hh, d, r) => new RB(w, hh, d, 2, Math.min(r, w / 2 - .0005, hh / 2 - .0005, d / 2 - .0005));
  const Cy = (rt, rb, hh, s = 16) => new THREE.CylinderGeometry(rt, rb, hh, s);
  const Sp = (r, s = 12) => new THREE.SphereGeometry(r, s, Math.max(6, (s * .7) | 0));
  const fig = c => std({ color: c, roughness: .55 }), cloth = c => std({ color: c, roughness: 1 });
  const inR = (r, x, y, m = 0) => x >= r[0] - m && x <= r[2] + m && y >= r[1] - m && y <= r[3] + m;
  const onWall = (o, px, py) => { const w = world.walls.find(w => inR(w.r, px, py, 3)); if (w) w.g.attach(o); return o; };
  const item = (id, name, px, py, y, kind, build, extra = {}) => { const g = G(px, py, y); build(g); shadowy(g); const it = { id, name, g, px, py, y, kind, ...extra }; world.items.push(it); return it; };
  const soft = r => (world.softSpots = world.softSpots || []).push(r);
  const white = std({ color: '#f6f5f1', roughness: .45 }), whiteMatt = std({ color: '#f3f2ee', roughness: .7 }), black = fig('#1d1c21'), grey = fig('#c9cbcd');
  const tex = (w, hh, draw) => { const t = canvasTex(w, hh, draw, false); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
  const R = (a, b) => a + Math.random() * (b - a);
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ================================================================ textures
  const T = {};
  // the green hiking map of Hong Kong on a hanging scroll (a stylised stand-in)
  T.map = tex(384, 448, (g, w, hh) => {
    g.fillStyle = '#f3efe2'; g.fillRect(0, 0, w, hh);
    g.fillStyle = '#7cc46a'; g.beginPath();
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, r = 140 + Math.sin(i * 1.7) * 30 + Math.cos(i * 3.1) * 20; const x = 192 + Math.cos(a) * r * 1.15, y = 200 + Math.sin(a) * r * .9; i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.closePath(); g.fill();
    for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(R(40, 340), R(60, 360), R(10, 35), R(8, 22), R(0, 3), 0, 7); g.fill(); }
    g.fillStyle = '#5aa84c'; for (let i = 0; i < 30; i++) { g.beginPath(); g.ellipse(R(80, 300), R(90, 320), R(4, 18), R(3, 10), R(0, 3), 0, 7); g.fill(); }
    for (let i = 0; i < 90; i++) { g.fillStyle = rnd() < .3 ? '#c0392b' : '#1f2a2a'; g.fillRect(R(70, 310), R(80, 330), R(6, 14), R(3, 5)); }
    g.fillStyle = '#ffffff'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(R(40, 340), R(30, 420), 26, 10, 0, 0, 7); g.fill(); }
    g.fillStyle = '#2e7d3a'; g.beginPath(); g.ellipse(300, 400, 46, 22, 0, 0, 7); g.fill(); g.fillStyle = '#f3efe2'; g.beginPath(); g.ellipse(300, 400, 38, 15, 0, 0, 7); g.fill();
    g.fillStyle = '#c0392b'; g.fillRect(278, 396, 44, 8);
  });
  // the calico cat poster: a big white-and-ginger cat sitting on a grid of little cats
  T.catPoster = tex(512, 340, (g, w, hh) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, hh);
    const cols = ['#e86fb0', '#6f8fe8', '#f2c94c', '#9b6fe8', '#5fc4b8', '#f28c5a'];
    for (let y = 0; y < 10; y++) for (let x = 0; x < 16; x++) {
      const cx = 56 + x * 25, cy = 30 + y * 28; g.fillStyle = cols[(x * 7 + y * 3) % cols.length]; g.fillRect(cx, cy, 24, 27);
      g.fillStyle = (x + y) % 3 ? '#ffffff' : '#2a2a2e'; g.beginPath(); g.ellipse(cx + 12, cy + 18, 6, 7, 0, 0, 7); g.fill(); g.beginPath(); g.arc(cx + 12, cy + 9, 5, 0, 7); g.fill();
    }
    g.save(); g.translate(170, 40);   // the big cat
    g.fillStyle = '#ffffff'; g.strokeStyle = '#2a2a2e'; g.lineWidth = 4;
    g.beginPath(); g.ellipse(70, 190, 70, 85, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(70, 80, 55, 48, 0, 0, 7); g.fill(); g.stroke();
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(70 + s * 22, 45); g.lineTo(70 + s * 48, 15); g.lineTo(70 + s * 52, 60); g.closePath(); g.fill(); g.stroke(); }
    g.fillStyle = '#e8963a'; g.beginPath(); g.ellipse(100, 62, 26, 22, .5, 0, 7); g.fill(); g.beginPath(); g.ellipse(115, 200, 22, 40, .2, 0, 7); g.fill();
    g.strokeStyle = '#e8963a'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(130, 260); g.quadraticCurveTo(175, 250, 160, 205); g.stroke();
    g.strokeStyle = '#2a2a2e'; g.lineWidth = 4; for (const s of [-1, 1]) { g.beginPath(); g.arc(70 + s * 20, 82, 7, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    g.fillStyle = '#f2a0a8'; g.beginPath(); g.arc(70, 95, 5, 0, 7); g.fill();
    g.restore();
  });
  // the pinboard above the desk: postcards, prints, a calendar and a blue poster
  T.pinboard = tex(512, 220, (g, w, hh) => {
    g.fillStyle = '#efeae0'; g.fillRect(0, 0, w, hh);
    const cards = ['#9ac0d8', '#e8c07a', '#7aa86a', '#d87a6a', '#5a5a6a', '#c8a0d0', '#f0e0b0', '#6a8ab0', '#e0e0d8'];
    for (let i = 0; i < 26; i++) {
      const x = R(0, w - 60), y = R(0, hh - 50), cw = R(36, 70), ch = R(30, 60);
      g.fillStyle = '#ffffff'; g.fillRect(x - 2, y - 2, cw + 4, ch + 4); g.fillStyle = cards[i % cards.length]; g.fillRect(x, y, cw, ch);
      g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 4, y + ch * .55, cw - 8, ch * .3);
    }
    g.fillStyle = '#ffffff'; g.fillRect(200, 100, 90, 112); g.fillStyle = '#c84a3a'; g.fillRect(200, 100, 90, 14);   // calendar
    g.strokeStyle = '#999'; g.lineWidth = 1; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(205, 125 + i * 15); g.lineTo(285, 125 + i * 15); g.stroke(); } for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(205 + i * 11.4, 125); g.lineTo(205 + i * 11.4, 200); g.stroke(); }
    g.fillStyle = '#1f3c9a'; g.fillRect(372, 6, 130, 72); g.fillStyle = '#ffffff'; g.font = 'bold 34px sans-serif'; g.fillText('al', 380, 40); g.fillText('wel', 380, 72);   // the blue poster
    g.fillStyle = '#26314a'; g.fillRect(205, 6, 80, 88); g.fillStyle = '#c8a060'; g.beginPath(); g.arc(245, 52, 22, 0, 7); g.fill();   // dark print with a cat
  });
  T.sisal = canvasTex(16, 32, (g, w, hh) => { g.fillStyle = '#d6bf94'; g.fillRect(0, 0, w, hh); for (let y = 0; y < hh; y += 2) { g.fillStyle = y % 4 ? '#c7ad80' : '#e2cda5'; g.fillRect(0, y, w, 1); } });
  T.sisal.repeat.set(2, 6);
  T.plush = canvasTex(32, 32, (g, w, hh) => { g.fillStyle = '#ece2cf'; g.fillRect(0, 0, w, hh); for (let i = 0; i < 300; i++) { g.fillStyle = rnd() < .5 ? '#e2d6c0' : '#f6efe2'; g.fillRect(rnd() * w | 0, rnd() * hh | 0, 1, 1); } });
  T.velvet = canvasTex(32, 32, (g, w, hh) => { g.fillStyle = '#1f2a4f'; g.fillRect(0, 0, w, hh); for (let i = 0; i < 260; i++) { g.fillStyle = rnd() < .5 ? '#1a2444' : '#28355e'; g.fillRect(rnd() * w | 0, rnd() * hh | 0, 1, 1); } });
  T.fleece = canvasTex(32, 32, (g, w, hh) => { g.fillStyle = '#c9b49a'; g.fillRect(0, 0, w, hh); for (let i = 0; i < 400; i++) { g.fillStyle = rnd() < .5 ? '#bba68b' : '#d8c4ab'; g.fillRect(rnd() * w | 0, rnd() * hh | 0, 1, 1); } });
  T.keys = tex(128, 40, (g, w, hh) => { g.fillStyle = '#2a2a2e'; g.fillRect(0, 0, w, hh); g.fillStyle = '#4a4a52'; for (let r = 0; r < 4; r++) for (let c = 0; c < 15; c++) g.fillRect(3 + c * 8.3, 3 + r * 9, 7, 7); });
  T.screen = tex(128, 80, (g, w, hh) => { const gr = g.createLinearGradient(0, 0, w, hh); gr.addColorStop(0, '#16202c'); gr.addColorStop(1, '#0b0f15'); g.fillStyle = gr; g.fillRect(0, 0, w, hh); g.fillStyle = 'rgba(255,255,255,.06)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(60, 0); g.lineTo(20, hh); g.lineTo(0, hh); g.fill(); });

  // ================================================================ the window: floor-to-ceiling glass to the balcony, a sheer curtain, a hanging teddy
  { const sheer = std({ color: '#ffffff', transparent: true, opacity: .55, roughness: 1, side: THREE.DoubleSide, depthWrite: false });
    const folds = []; for (let i = 0; i < 7; i++) { const m = boxAt(364.5 + (i % 2) * 1.2, 241 + i * 3.4, .012, .06, .02, 2.3, sheer, 0); m.castShadow = false; folds.push(m); }
    const rod = cyl(364, 275, .01, .01, 2.32, 2.34, chromeMat(), 6); rod.rotation.x = Math.PI / 2; rod.scale.y = L(76) / .02;
    occluder([362, 238, 370, 312], ...folds, rod);
    const t = G(364.5, 292, 1.45, FACE.e);   // the little bear hanging on the glass
    mk(Sp(.035), cloth('#d9b68a'), 0, .07, 0, t); for (const s of [-1, 1]) mk(Sp(.012), cloth('#d9b68a'), s * .028, .1, 0, t);
    mk(Rb(.06, .08, .04, .015), cloth('#5a8ad0'), 0, 0, 0, t); for (const s of [-1, 1]) { mk(Rb(.018, .06, .02, .008), cloth('#d9b68a'), s * .02, -.065, 0, t); mk(Rb(.016, .05, .02, .008), cloth('#d9b68a'), s * .04, .01, 0, t).rotation.z = s * .5; }
    mk(Cy(.002, .002, .3, 4), fig('#888'), 0, .25, 0, t, false); shadowy(t); }
  function chromeMat() { return std({ color: '#d8dcdf', metalness: .8, roughness: .2 }); }

  // ================================================================ the cat tree in front of the window: five levels to climb
  { const plush = std({ map: T.plush, roughness: 1 }), sisal = std({ map: T.sisal, roughness: 1 });
    const parts = [];
    const deck = (r, y, th = .04) => { parts.push(box(r, y - th, y, plush, { round: .012 })); solid(r, y - th, y); };
    const post = (px, py, y0, y1) => { const p = cyl(px, py, .045, .045, y0, y1, sisal, 18); parts.push(p); solid([px - 3, py - 3, px + 3, py + 3], y0, y1, false); };
    // levels: floor -> low step (south-west) -> the little house (north-east) -> left perch (north-west) -> top perch (south-east)
    deck([366, 236, 404, 284], .05, .05);                     // base board
    post(374, 272, .05, .42); post(394, 249, .05, .7); post(373, 246, .05, 1.28); post(394, 273, .05, 1.54);
    deck([366, 262, 382, 284], .46);                          // low step
    { const hs = [384, 238, 404, 260]; parts.push(box(hs, .7, 1.0, plush, { round: .02 })); solid(hs, .7, 1.02);   // the little house
      const g = G(394, 260.2, .72, 0); for (const dx of [-.065, .065]) { mk(Cy(.05, .05, .005, 18), fig('#2c241c'), dx, .13, 0, g, false).rotation.x = Math.PI / 2; mk(Bx(.1, .12, .005), fig('#2c241c'), dx, .07, 0, g, false); } parts.push(g); }
    deck([364, 236, 382, 257], 1.32);                         // left perch
    deck([384, 262, 404, 284], 1.58);                         // top perch with a raised rim
    { const g = G(394, 273, 1.58); mk(new THREE.TorusGeometry(.12, .025, 8, 24), plush, 0, .02, 0, g).rotation.x = Math.PI / 2; parts.push(g); }
    { const rp = boxAt(374, 292, .12, .26, .2, .24, plush, .01); rp.rotation.x = .9; rp.position.y = .24; parts.push(rp); }   // the ramp
    { const toy = G(372, 258, 1.28); mk(Cy(.002, .002, .2, 4), fig('#888'), 0, -.1, 0, toy, false); mk(Sp(.025), cloth('#f2f2f2'), 0, -.22, 0, toy); parts.push(toy); }
    fade([364, 234, 406, 286], 1.6, parts);
    soft([384, 262, 404, 284]); soft([364, 236, 382, 257]); soft([384, 238, 404, 260]); }

  // ================================================================ north wall: map, drawer pedestal, bookcase, tall cabinet
  { const g = G(411, 232.8, 1.28, FACE.s);   // the hanging map
    mk(new THREE.PlaneGeometry(.78, .92), std({ map: T.map, roughness: .9 }), 0, .46, .004, g, false);
    for (const y of [-.01, .93]) { const r = mk(Cy(.012, .012, .86, 8), fig('#8a5a34'), 0, y, .012, g); r.rotation.z = Math.PI / 2; }
    for (const s of [-1, 1]) { const st = mk(Cy(.002, .002, .45, 4), fig('#3a2a1a'), s * .2, 1.06, .01, g, false); st.rotation.z = s * -1.1; }
    onWall(g, 411, 232.8); }
  fades([404, 233, 434, 262], .62, () => {   // a white drawer pedestal piled with papers, a clock and a fan on top
    box([404, 233, 434, 262], .02, .62, white, { round: .008 });
    for (const [y, hh] of [[.06, .26], [.34, .12], [.48, .12]]) { boxAt(419, 262.4, .42, .006, y, y + hh - .015, whiteMatt, 0); boxAt(419, 262.8, .1, .01, y + hh - .05, y + hh - .04, grey, 0); }
    solid([404, 233, 434, 262], 0, .62);
    const p = G(418, 249, .62); for (let i = 0; i < 9; i++) mk(Bx(.24, .008, .3), fig(i % 4 === 1 ? '#d84a3a' : i % 3 ? '#fbfbf8' : '#e9e6dc'), R(-.01, .01), .004 + i * .009, R(-.01, .01), p).rotation.y = R(-.06, .06);
    mk(Bx(.12, .12, .1), black, .12, .06, -.05, p);
    const c = G(410, 236, .63, .15); mk(Cy(.15, .15, .03, 32), white, 0, .15, 0, c).rotation.x = Math.PI / 2;
    mk(new THREE.CircleGeometry(.13, 32), fig('#ffffff'), 0, .15, .016, c, false); mk(Bx(.006, .1, .004), black, 0, .19, .02, c, false); mk(Bx(.006, .07, .004), black, .025, .14, .02, c, false).rotation.z = 2.1; c.rotation.x = -.15; shadowy(c);
    const f = G(428, 238, .63, .3); mk(Cy(.06, .07, .02, 16), white, 0, .01, 0, f); mk(Cy(.012, .012, .12, 8), white, 0, .07, 0, f); const fan = mk(new THREE.TorusGeometry(.11, .01, 8, 28), white, 0, .24, 0, f); for (let a = 0; a < 6; a++) mk(Bx(.004, .2, .004), grey, 0, .24, 0, f).rotation.z = a * Math.PI / 6; shadowy(f);
  });
  // the white bookcase: open shelves above, two drawers, a printer and boxes below
  fades([434, 232, 512, 264], 2.0, () => {
    const B = [434, 233, 512, 263];
    box([B[0], B[1], B[0] + 1.5, B[3]], 0, 2.0, white); box([B[2] - 1.5, B[1], B[2], B[3]], 0, 2.0, white);
    box([B[0], B[1], B[2], B[1] + 1], 0, 2.0, std({ color: '#d4d2ce' }));
    for (const y of [0, .42, 1.3, 1.66, 1.98]) box([B[0], B[1], B[2], B[3]], y, y + .025, white);
    solid(B, 0, 2.02);
    // drawers
    for (const [y0, y1] of [[.45, .86], [.88, 1.28]]) { box([B[0] + 2, B[3] - 1.5, B[2] - 2, B[3]], y0, y1, whiteMatt, { round: .006 }); box([B[0] + 10, B[3], B[2] - 10, B[3] + .6], y1 - .06, y1 - .045, grey); }
    // books on the open shelves
    for (const [y, x0, x1] of [[1.33, 437, 484], [1.69, 452, 508], [1.33, 492, 509]]) books(x0, x1, 242, y + .02, .2);
    { const g = G(447, 246, 1.69); mk(Rb(.28, .07, .2, .01), fig('#efe6d2'), 0, .035, 0, g); mk(Rb(.26, .05, .19, .01), fig('#c8b89a'), 0, .095, 0, g); mk(Bx(.22, .03, .16), fig('#22304a'), 0, .135, 0, g); shadowy(g); }
    { const g = G(442, 260, 1.33); mk(Bx(.17, .14, .02), fig('#b48a3a'), 0, .07, 0, g); mk(Bx(.13, .1, .005), fig('#2a4a7a'), 0, .07, .012, g); mk(Bx(.08, .06, .003), fig('#f4f0e6'), 0, .07, .016, g); g.rotation.x = -.15; shadowy(g); }
    { const g = G(487, 250, 1.33); mk(Rb(.16, .11, .12, .01), fig('#f4f1e8'), 0, .055, 0, g); mk(Bx(.1, .04, .002), fig('#e8b93a'), 0, .07, .061, g, false); shadowy(g); }
    { const g = G(466, 248, 1.69); mk(Cy(.04, .04, .08, 14), fig('#ffffff'), 0, .04, 0, g); for (const s of [-1, 1]) mk(Sp(.008), black, s * .015, .05, .04, g); shadowy(g); }
    // printer, plastic drawers and magazines on the lower shelf
    { const g = G(450, 248, .025); mk(Rb(.36, .16, .3, .01), fig('#26262a'), 0, .08, 0, g); mk(Bx(.3, .01, .2), fig('#3a3a40'), 0, .165, 0, g); mk(Bx(.08, .05, .004), fig('#4a5a6a'), .1, .11, .151, g, false); shadowy(g); }
    { const g = G(450, 248, .2); mk(Rb(.3, .1, .2, .01), fig('#fbfbf8'), 0, .27, 0, g); shadowy(g); }
    { const pl = std({ color: '#eef1f2', transparent: true, opacity: .75, roughness: .2 }); const g = G(472, 248, .025); for (let i = 0; i < 3; i++) { mk(Rb(.24, .12, .3, .01), pl, 0, .07 + i * .13, 0, g); mk(Bx(.08, .02, .005), grey, 0, .07 + i * .13, .152, g, false); } shadowy(g); }
    books(487, 508, 245, .045, .22);
    // boxes on top
    for (const [x, y, w, d, hh, c, rot] of [[442, 246, .3, .25, .12, '#2a2a2e', .1], [455, 244, .22, .2, .08, '#d84a3a', -.1], [470, 247, .34, .3, .16, '#f6f4ee', 0], [488, 249, .18, .4, .34, '#f6f4ee', 0], [500, 247, .2, .3, .2, '#e8c33a', .05]]) {
      const b = boxAt(x, y, w, d, 2.0, 2.0 + hh, fig(c), .006); b.rotation.y = rot; }
  });
  fades([512, 232, 545, 264], 2.0, () => {   // the tall white cabinet with four doors, the bottom one open
    const C = [513, 233, 543, 263];
    box([C[0], C[1], C[2], C[3] - 1], 0, 2.05, white, { round: .008 }); solid(C, 0, 2.06);
    for (let i = 1; i < 4; i++) { const y = .05 + i * .5; boxAt(528, 263.3, .43, .012, y, y + .48, whiteMatt, .004); boxAt(522, 263.8, .012, .012, y + .22, y + .25, grey, 0); }
    const d = G(536, 263.5, .05, 0); mk(Bx(.43, .46, .012), whiteMatt, -.2, .23, 0, d).position.x = -.215; d.rotation.y = -1.2; shadowy(d);
    books(516, 530, 250, .06, .2);
    for (const [x, y, w, d2, hh, c] of [[520, 246, .26, .3, .3, '#f6f4ee'], [534, 248, .2, .34, .12, '#f6f4ee'], [536, 249, .2, .3, .08, '#2a2a2e']]) boxAt(x, y, w, d2, 2.05, 2.05 + hh, fig(c), .006);
  });

  // ================================================================ floor in front: rubber plant, dumbbells, a rolled mat, the frog cat bed
  plant(419, 279, 1.15, { pot: fig('#2a2a2e'), leaves: 26 });
  for (const [px, py, rot] of [[418, 304, .4], [428, 314, -.2], [410, 322, 1.3]]) {   // dumbbells with red handles
    const g = G(px, py, .06, rot); const bar = mk(Cy(.014, .014, .36, 8), fig('#c43a2e'), 0, 0, 0, g); bar.rotation.z = Math.PI / 2;
    for (const s of [-1, 1]) for (const k of [.1, .14]) mk(Cy(.06 - (k - .1), .06 - (k - .1), .035, 20), black, s * k, 0, 0, g).rotation.z = Math.PI / 2; shadowy(g);
    solid([px - 9, py - 5, px + 9, py + 5], 0, .12); }
  { const g = G(456, 270, .05, 0); const m = mk(Cy(.05, .05, .52, 16), fig('#6f7a5a'), 0, 0, 0, g); m.rotation.z = Math.PI / 2; shadowy(g); solid([440, 266, 472, 274], 0, .1); }
  { const r = [470, 263, 496, 285]; box(r, 0, .24, fig('#5a635a'), { round: .02 }); solid(r, 0, .26);   // a storage box with the frog bed on it
    const g = G(483, 274, .24); mk(Rb(.42, .05, .3, .02), cloth('#a8d040'), 0, .025, 0, g); mk(Rb(.3, .02, .2, .01), cloth('#2f5a2a'), 0, .05, 0, g);
    for (const s of [-1, 1]) { mk(Sp(.05), cloth('#a8d040'), s * .08, .08, .16, g); mk(Sp(.022), fig('#ffffff'), s * .08, .1, .2, g); mk(Sp(.011), black, s * .08, .1, .22, g); }
    for (const [x, z] of [[-.22, .1], [.22, .1], [-.22, -.12], [.22, -.12]]) mk(Sp(.04), cloth('#a8d040'), x, .025, z, g).scale.y = .5;
    shadowy(g); soft(r); }

  // ================================================================ the desk along the west wall
  const D = [362, 316, 404, 424];
  fades([362, 312, 412, 428], 1.35, () => {
    box(D, .72, .745, white, { round: .006 });
    for (const [x, y] of [[D[2] - 2, D[1] + 2], [D[2] - 2, D[3] - 2], [D[0] + 2, D[1] + 2], [D[0] + 2, D[3] - 2]]) boxAt(x, y, .035, .035, 0, .72, white, .004);
    boxAt(D[2] - 2, (D[1] + D[3]) / 2, .02, 1.5, .1, .14, white, 0);
    solid(D, .72, .745);
    box([366, 320, 402, 421], .745, .75, fig('#3a3b40'), { round: .002 }); box([372, 338, 400, 400], .75, .753, fig('#d9dadc'), { round: .002 });
    // the big monitor (south) and the smaller one on an arm (north)
    const mon = (px, py, w, hh, y, rot) => { const g = G(px, py, y, FACE.e + rot); mk(Rb(w, hh, .02, .004), std({ color: '#e8e8ea', roughness: .4 }), 0, 0, 0, g); mk(new THREE.PlaneGeometry(w - .02, hh - .03), std({ map: T.screen, roughness: .15, metalness: .2 }), 0, .007, .011, g, false); mk(Bx(w, .02, .022), fig('#f2f2f4'), 0, -hh / 2 - .01, 0, g); shadowy(g); return g; };
    mon(373, 398, .66, .4, 1.04, -.08);
    { const s = G(371, 398, .753); mk(Rb(.2, .01, .16, .004), fig('#e8e8ea'), 0, .005, 0, s); mk(Bx(.04, .14, .02), fig('#e8e8ea'), 0, .08, 0, s); shadowy(s); }
    mon(377, 347, .56, .34, 1.02, .12);
    { const p = G(369, 368, .753); mk(Cy(.06, .07, .02, 16), black, 0, .01, 0, p); mk(Cy(.015, .015, .5, 10), black, 0, .26, 0, p); const a = mk(Bx(.03, .03, .3), black, 0, .27, -.12, p); a.rotation.x = .2; shadowy(p); }
    { const b = G(372, 398, 1.25, FACE.e); mk(Cy(.012, .012, .5, 10), black, 0, 0, 0, b).rotation.z = Math.PI / 2; mk(Bx(.03, .03, .05), black, 0, -.02, -.02, b); shadowy(b); }   // the light bar
    { const k = G(389, 372, .753, FACE.e); mk(Rb(.44, .015, .13, .004), fig('#2a2a2e'), 0, .008, 0, k); mk(new THREE.PlaneGeometry(.42, .11), std({ map: T.keys, roughness: .6 }), 0, .017, 0, k, false).rotation.x = -Math.PI / 2; shadowy(k); }
    { const m = G(392, 340, .753); const s = mk(Sp(.035, 14), fig('#f6f6f6'), 0, 0, 0, m); s.scale.set(.65, .45, 1); shadowy(m); }
    { const s = G(388, 352, .753); mk(Cy(.05, .05, .03, 20), fig('#2a2a2e'), 0, .015, 0, s); shadowy(s); }   // a little speaker
    { const o = G(372, 413, .753); for (let i = 0; i < 3; i++) { mk(Bx(.36, .085, .25), fig('#c89a62'), 0, .045 + i * .09, 0, o); mk(Bx(.05, .015, .01), fig('#8a6a42'), .13, .045 + i * .09, .0, o).position.x = .13; } o.rotation.y = FACE.e; shadowy(o); }   // wooden drawers
    // the white anglepoise lamp at the south end
    { const g = G(398, 420, .753, -.6); const wm = std({ color: '#f7f7f5', roughness: .3 });
      mk(Cy(.07, .08, .03, 20), wm, 0, .015, 0, g); const a1 = mk(Cy(.008, .008, .38, 8), chromeMat(), 0, .2, -.05, g); a1.rotation.x = -.3;
      const a2 = mk(Cy(.008, .008, .34, 8), chromeMat(), 0, .4, .03, g); a2.rotation.x = 1.1;
      const sh = mk(Cy(.03, .085, .14, 20, 1), wm, 0, .38, .2, g); sh.rotation.x = 1.9;
      const bulb = mk(Sp(.025), std({ color: '#fff6dc', emissive: '#ffd890', emissiveIntensity: 1.6 }), 0, .34, .24, g, false);
      shadowy(g); }
    { const b = G(368, 331, .753); mk(Cy(.03, .035, .14, 12), std({ color: '#8ac8e8', transparent: true, opacity: .85, roughness: .2 }), 0, .07, 0, b); mk(Cy(.02, .02, .03, 10), fig('#2a8a5a'), 0, .155, 0, b); shadowy(b); }
  });
  { const g = G(362.6, 368, 1.32, FACE.e);   // the pinboard
    mk(Rb(.04, .64, 1.5, .006).rotateY(Math.PI / 2), fig('#f4f1ea'), 0, .32, 0, g);
    mk(new THREE.PlaneGeometry(1.46, .6), std({ map: T.pinboard, roughness: .85 }), 0, .32, .022, g, false);
    const cal = mk(new THREE.PlaneGeometry(.14, .2), std({ color: '#f6f0e2', roughness: .9 }), .07, .05, .03, g, false);
    for (const [x, y, c] of [[-.68, .66, '#e8b93a'], [.4, .66, '#7aa86a'], [-.3, .66, '#d84a3a']]) { const f = mk(Sp(.025), fig(c), x, y, .03, g); f.scale.z = .6; }
    shadowy(g); onWall(g, 362.6, 368); }

  // two office chairs: the white mesh one at the desk and one with a teal throw over it
  function officeChair(px, py, rot, throwCol) {
    const g = G(px, py, 0, rot), wm = std({ color: '#eceef0', roughness: .5 }), mesh = std({ color: '#dfe2e4', roughness: .8 });
    for (let a = 0; a < 5; a++) { const leg = mk(Bx(.04, .03, .3), chromeMat(), 0, .07, 0, g); leg.rotation.y = a * Math.PI * .4; leg.translateZ(.15); const w = mk(Sp(.03, 8), black, 0, .03, 0, g); w.position.set(Math.sin(a * Math.PI * .4) * .3, .03, Math.cos(a * Math.PI * .4) * .3); }
    mk(Cy(.025, .03, .32, 10), chromeMat(), 0, .25, 0, g);
    mk(Rb(.5, .07, .48, .03), wm, 0, .45, .02, g);
    const back = mk(Rb(.48, .62, .05, .03), mesh, 0, .82, -.23, g); back.rotation.x = -.12;
    for (let i = 0; i < 5; i++) { const s = mk(Bx(.36, .012, .01), fig('#b8bcc0'), 0, .6 + i * .1, -.2, g, false); s.rotation.x = -.12; }
    for (const s of [-1, 1]) { mk(Rb(.05, .03, .28, .01), wm, s * .27, .66, -.02, g); mk(Bx(.03, .18, .03), wm, s * .27, .56, -.08, g); }
    if (throwCol) { const t = mk(Rb(.52, .5, .06, .03), cloth(throwCol), 0, .84, -.27, g); t.rotation.x = -.15; const tp = mk(Rb(.54, .05, .16, .025), cloth(throwCol), 0, 1.12, -.22, g); tp.rotation.x = .3; const fr = mk(Rb(.5, .3, .04, .02), cloth(throwCol), 0, .95, -.15, g); fr.rotation.x = .25; mk(Cy(.17, .17, .05, 20), cloth('#a8d040'), 0, .5, .03, g); }
    shadowy(g); return g; }
  fades([400, 350, 440, 395], 1.1, () => officeChair(420, 372, FACE.w + .25)); solid([408, 360, 432, 384], .42, .5);
  fades([408, 418, 448, 460], 1.2, () => officeChair(428, 438, FACE.w - .9, '#1f6a6a')); solid([416, 426, 440, 450], .42, .5);
  soft([416, 426, 440, 450]);

  // ================================================================ the drying racks by the door
  fades([440, 440, 500, 470], 1.4, () => {
    const wm = std({ color: '#f2f2f0', roughness: .4 });
    { const g = G(452, 458, 0, 0);   // the white folding rack
      for (const s of [-1, 1]) { const l = mk(Cy(.008, .008, 1.05, 6), wm, s * .26, .5, 0, g); l.rotation.x = s * .12; }
      for (let i = 0; i < 7; i++) mk(Cy(.005, .005, .52, 5), wm, 0, .12 + i * .14, 0, g).rotation.z = Math.PI / 2;
      mk(Rb(.5, .03, .12, .02), cloth('#8ab0f0'), .04, .98, .02, g); mk(Rb(.44, .4, .03, .02), cloth('#1f2a4f'), 0, .72, .04, g); mk(Rb(.2, .55, .02, .01), cloth('#9a9da2'), -.12, .55, -.03, g);
      shadowy(g); }
    { const g = G(480, 462, 0, 0); const fr = std({ color: '#cfd0cc', roughness: .5 });   // the grey tower rack
      for (const s of [-1, 1]) mk(Rb(.04, 1.25, .3, .02), fr, s * .32, .625, 0, g);
      for (const y of [.42, .82, 1.2]) mk(Cy(.006, .006, .64, 5), fr, 0, y, 0, g).rotation.z = Math.PI / 2;
      for (let i = 0; i < 6; i++) mk(Rb(.09, R(.22, .35), .02, .008), cloth(['#9a9da2', '#2a2a2e', '#c9cbcd', '#1f3c6a'][i % 4]), -.24 + i * .095, 1.05, 0, g);
      for (let i = 0; i < 4; i++) mk(Rb(.13, R(.2, .3), .02, .008), cloth(['#1f3c6a', '#9a9da2', '#2a6a8a', '#d0d2d4'][i % 4]), -.2 + i * .13, .65, .02, g);
      shadowy(g); }
    solid([432, 449, 500, 468], 0, 1.25, false);
  });
  box([484, 448, 532, 466], 0, .01, cloth('#7a6248'), { round: 0 });   // the door mat
  { const g = G(541.5, 456, 1.95, FACE.w); const c = mk(Rb(.42, .85, .1, .05), cloth('#1d2433'), 0, -.42, .05, g); mk(Rb(.16, .1, .12, .04), cloth('#1d2433'), 0, 0, .05, g); shadowy(g); }   // a coat on the door

  // ================================================================ the navy sofa bed and the cat poster above it
  const SOF = [490, 268, 545, 390];
  fades([486, 264, 545, 394], .85, () => {
    const vel = std({ map: T.velvet, roughness: .85 });
    box([SOF[0], SOF[1], SOF[2], SOF[3]], .14, .4, vel, { round: .05 });
    box([SOF[2] - 13, SOF[1], SOF[2], SOF[3]], .38, .86, vel, { round: .06 });
    for (const [x, y] of [[SOF[0] + 6, SOF[1] + 6], [SOF[0] + 6, SOF[3] - 6], [SOF[2] - 6, SOF[1] + 6], [SOF[2] - 6, SOF[3] - 6]]) cyl(x, y, .03, .03, 0, .14, fig('#c89a62'), 12);
    solid([SOF[0], SOF[1], SOF[2] - 13, SOF[3]], 0, .4); solid([SOF[2] - 13, SOF[1], SOF[2], SOF[3]], 0, .86);
    // a heap of soft blankets
    const fl = std({ map: T.fleece, roughness: 1 });
    { const g = G(511, 338, .4);   // folded and draped blankets, not a boulder: flat rounded slabs
      for (const [x, y, z, w, hh, d, ry, rz, c] of [[.02, .03, .05, .62, .06, .7, .1, 0, cloth('#8aa0c8')], [-.03, .08, -.05, .58, .07, .62, -.25, .05, fl], [.0, .13, .02, .5, .06, .5, .35, -.04, fl], [-.12, .09, .28, .3, .05, .26, .6, .3, fl], [.18, .04, -.18, .22, .2, .3, 0, .4, fl]])
        { const m = mk(Rb(w, hh, d, .03), c, x, y, z, g); m.rotation.set(0, ry, rz); }
      shadowy(g); }
    { const g = G(503, 285, .4); mk(Rb(.3, .08, .26, .035), cloth('#6a5238'), 0, .04, 0, g).rotation.y = .4; mk(Sp(1, 12), cloth('#b8bbc0'), .12, .1, -.1, g).scale.set(.16, .12, .14); shadowy(g); }
  });
  soft([SOF[0], SOF[1], SOF[2] - 13, SOF[3]]);
  { const g = G(544.4, 330, 1.62, FACE.w);   // the framed cat poster
    mk(Bx(1.08, .74, .02), black, 0, 0, .01, g); mk(new THREE.PlaneGeometry(1.03, .69), std({ color: '#ffffff', roughness: .5 }), 0, 0, .021, g, false);
    mk(new THREE.PlaneGeometry(.82, .55), std({ map: T.catPoster, roughness: .6 }), 0, 0, .022, g, false);
    mk(new THREE.PlaneGeometry(1.03, .69), std({ color: '#ffffff', transparent: true, opacity: .08, roughness: .05, metalness: .3 }), 0, 0, .026, g, false);
    onWall(g, 544.4, 330); }

  // ================================================================ light: the ceiling lamp and daylight from the balcony window
  { const l = new THREE.PointLight('#ffe2b8', 1.3, 4, 1.6); l.position.set(X(455), 2.25, Z(350)); add(l); world.lights.push(l);
    const d = new THREE.PointLight('#dbe8ff', .9, 3.2, 1.4); d.position.set(X(372), 1.5, Z(280)); add(d); world.lights.push(d); }

  // ================================================================ things to tidy in the study
  item('sockS', 'Stray sock', 395, 336, .753, 'swat', g => { mk(Rb(.07, .03, .16, .014), fig('#3a5a8a'), 0, .015, 0, g); mk(Rb(.075, .032, .04, .014), fig('#f4efe6'), 0, .016, -.07, g); }, { r: 6 });
  item('noodle', 'Noodle cup', 399, 404, .753, 'swat', g => { mk(Cy(.05, .04, .1, 14), fig('#f6e7c8'), 0, .05, 0, g); mk(Cy(.052, .052, .008, 14), fig('#d84a3a'), 0, .104, 0, g); const f = mk(Bx(.12, .004, .004), fig('#c9a26b'), .02, .11, 0, g); f.rotation.y = .4; }, { r: 6 });
  item('tissueS', 'Used tissue', 448, 345, 0, 'trash', g => { const t = mk(new THREE.IcosahedronGeometry(.035, 0), std({ color: '#ffffff', roughness: 1, flatShading: true }), 0, .03, 0, g); t.scale.set(1.2, .8, 1); }, { r: 6, h: .06 });
  item('wrapper', 'Chocolate wrapper', 478, 360, 0, 'trash', g => { const w = mk(Rb(.12, .012, .06, .004), std({ color: '#7a3a9a', metalness: .5, roughness: .3 }), 0, .006, 0, g); w.rotation.y = .5; mk(Bx(.05, .002, .03), fig('#e8c33a'), 0, .013, 0, g, false); }, { r: 6, h: .03 });
}
