// The hall, from the photos. Walking in from the black front door (south end):
//  west wall: a tall black mirror leaning on the wall, the oak shoe cabinet under the polar-bear print
//             (books, moss bunnies, a coconut bowl, a beckoning cat...), the gnome on its stool, then the
//             living-room door
//  east wall: a slim white shoe cabinet, a framed poster leaning on the floor, the cats' cardboard
//             scratcher and box, and a long wooden peg rail with a navy coat and cat toys on strings
//  north end: the oak chest of drawers with a toy dog and dried flowers, a tall plant, a white floor lamp
//             and a black tufted wall hanging; then the corridor turns east past the study door to the
//             robot vacuum, the cats' raised feeder, a long rug scratcher and a teal print.
// Plan: the hall is x 362..457, y 545..740 (the way in), x 362..625, y 477..545 (across) and
// x 552..625, y 300..477 (up to the bedrooms). 66 px = 1 m. North is up (small y).
import * as THREE from 'three';
import { RoundedBoxGeometry as RB } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function buildHall(h) {
  const { X, Z, add, box, boxAt, cyl, solid, fades, std, canvasTex, shadowy, world, plant } = h;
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
  const tex = (w, hh, draw) => { const t = canvasTex(w, hh, draw, false); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
  let seed = 23; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const R = (a, b) => a + rnd() * (b - a);

  // ================================================================ materials and pictures
  const oakTex = canvasTex(64, 128, (g, w, hh) => {   // pale oak with soft grain
    g.fillStyle = '#c9944f'; g.fillRect(0, 0, w, hh);
    for (let x = 0; x < w; x++) { const v = Math.sin(x * .7) * .5 + Math.sin(x * .23 + 1) * .5; g.fillStyle = v > .3 ? '#d4a262' : v < -.4 ? '#b9843f' : '#c9944f'; g.fillRect(x, 0, 1, hh); }
    for (let i = 0; i < 40; i++) { g.fillStyle = rnd() < .5 ? 'rgba(150,100,45,.25)' : 'rgba(230,190,130,.25)'; g.fillRect(rnd() * w | 0, rnd() * hh | 0, 1, 6 + rnd() * 20 | 0); }
  }, false);
  const oak = std({ map: oakTex, roughness: .6 }), oakDark = std({ color: '#b07a3a', roughness: .6 });
  const white = std({ color: '#f6f5f1', roughness: .45 }), black = fig('#1d1c21'), card = std({ color: '#c8a06a', roughness: .95 });
  const T = {
    bear: tex(256, 256, (g, w, hh) => {   // the polar bear swimming in a pale sea
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, hh); g.fillStyle = '#dceaf2'; g.fillRect(30, 30, 196, 120); g.fillStyle = '#a9cde0'; g.fillRect(30, 150, 196, 76);
      g.fillStyle = '#ffffff'; g.strokeStyle = '#6a7a84'; g.lineWidth = 2; g.beginPath(); g.ellipse(128, 150, 22, 16, 0, Math.PI, 0); g.fill(); g.stroke();
      for (const s of [-1, 1]) { g.beginPath(); g.arc(128 + s * 15, 138, 6, 0, 7); g.fill(); g.stroke(); }
      g.fillStyle = '#3a3a40'; for (const s of [-1, 1]) g.fillRect(128 + s * 7 - 1, 144, 2, 3); g.fillRect(127, 150, 3, 2);
      g.strokeStyle = '#6a8aa0'; g.lineWidth = 1.5; for (const [x, y] of [[70, 175], [180, 190], [160, 168]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 6, y - 3); g.lineTo(x + 12, y); g.stroke(); }
    }),
    poster: tex(200, 280, (g, w, hh) => {   // a black-and-white photo poster with big type
      g.fillStyle = '#f2f0ea'; g.fillRect(0, 0, w, hh);
      const gr = g.createRadialGradient(110, 90, 10, 110, 100, 120); gr.addColorStop(0, '#d8d6d0'); gr.addColorStop(.5, '#5a5856'); gr.addColorStop(1, '#1e1d1c');
      g.fillStyle = gr; g.fillRect(14, 14, 172, 170);
      g.fillStyle = '#121212'; g.beginPath(); g.ellipse(95, 110, 50, 62, -.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(150, 60, 26, 30, .3, 0, 7); g.fill();
      g.fillStyle = '#e8e6e0'; g.beginPath(); g.arc(80, 90, 6, 0, 7); g.fill();
      g.save(); g.translate(40, 270); g.rotate(-Math.PI / 2); g.fillStyle = '#1a1a1a'; g.font = 'bold 22px sans-serif'; g.fillText('DAIDO MORIYAMA', 0, 0); g.restore();
      g.fillStyle = '#1a1a1a'; g.font = 'bold 44px serif'; g.fillText('森山大道', 52, 250);
    }),
    hanging: tex(160, 220, (g, w, hh) => {   // the black tufted hanging with chunky yellow letters
      g.fillStyle = '#161616'; g.fillRect(0, 0, w, hh);
      for (let i = 0; i < 900; i++) { g.fillStyle = rnd() < .5 ? '#202020' : '#0e0e0e'; g.fillRect(rnd() * w | 0, rnd() * hh | 0, 2, 2); }
      g.strokeStyle = '#f2c62e'; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 11;
      for (const [x0, y0] of [[22, 50], [86, 50], [22, 130], [86, 130]]) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + 46, y0); g.moveTo(x0 + 23, y0 - 22); g.lineTo(x0 + 23, y0 + 30); g.moveTo(x0 + 4, y0 + 20); g.quadraticCurveTo(x0 + 23, y0 + 8, x0 + 44, y0 + 26); g.stroke(); }
    }),
    teal: tex(160, 180, (g, w, hh) => {   // a teal floral print
      g.fillStyle = '#f3f1ea'; g.fillRect(0, 0, w, hh); g.fillStyle = '#e4f0ee'; g.fillRect(14, 14, 132, 152);
      for (let i = 0; i < 40; i++) { const x = R(20, 140), y = R(20, 160); g.fillStyle = rnd() < .6 ? '#2f8a8a' : '#7cc0b8'; g.beginPath(); g.ellipse(x, y, R(4, 12), R(3, 7), R(0, 3), 0, 7); g.fill(); }
      g.fillStyle = '#1f6a70'; for (let i = 0; i < 14; i++) { const x = R(25, 135), y = R(25, 155); for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + Math.cos(k * 1.26) * 5, y + Math.sin(k * 1.26) * 5, 4, 2.5, k * 1.26, 0, 7); g.fill(); } }
    }),
    rugBoard: canvasTex(64, 16, (g, w, hh) => {   // the long scratcher's rug: blue with rust and cream streaks
      g.fillStyle = '#2f4a72'; g.fillRect(0, 0, w, hh);
      for (let i = 0; i < 70; i++) { g.fillStyle = ['#b8642e', '#e8d8b8', '#1f3050', '#8a3a24', '#4a6a9a'][i % 5]; g.fillRect(rnd() * w | 0, rnd() * hh | 0, 3 + rnd() * 9 | 0, 1); }
    }, false),
    boxPrint: tex(128, 64, (g, w, hh) => {   // doodles printed on the cardboard box
      g.fillStyle = '#c8a06a'; g.fillRect(0, 0, w, hh); g.strokeStyle = '#3a2a1a'; g.lineWidth = 2;
      for (const [x, y] of [[20, 20], [60, 30], [100, 18], [40, 48], [90, 50]]) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x - 6, y - 5); g.lineTo(x - 4, y - 11); g.lineTo(x - 1, y - 7); g.moveTo(x + 6, y - 5); g.lineTo(x + 4, y - 11); g.lineTo(x + 1, y - 7); g.stroke(); }
    }),
  };

  // ================================================================ the front door: black, with a yellow sticker and a letter box
  { const g = G(415, 737.6, 0, FACE.n);
    mk(new THREE.PlaneGeometry(.17, .07), std({ map: tex(64, 26, (c, w, hh) => { c.fillStyle = '#f2c62e'; c.fillRect(0, 0, w, hh); c.fillStyle = '#2a2a2a'; c.fillRect(26, 8, 12, 14); c.fillStyle = '#7a5a12'; for (let x = 4; x < w; x += 6) c.fillRect(x, 3, 2, 3); }), roughness: .6 }), 0, 1.62, .003, g, false);
    mk(Bx(.3, .035, .02), fig('#2c2c30'), 0, .98, .005, g); mk(Bx(.26, .012, .01), black, 0, .98, .012, g, false);
    const hd = mk(Bx(.12, .02, .03), fig('#2c2c30'), .34, 1.05, .015, g); hd.position.x = .34; mk(Cy(.012, .012, .06, 8), fig('#2c2c30'), .36, 1.45, .02, g).rotation.x = Math.PI / 2;
    shadowy(g); }

  // ================================================================ west wall: the leaning mirror, the oak shoe cabinet, the gnome
  fades([362, 694, 376, 730], 1.8, () => {   // a tall black mirror leaning on the wall
    const g = G(366, 711, 0, FACE.e); const lean = new THREE.Group(); lean.rotation.x = -.08; lean.position.z = .1; g.add(lean);
    mk(Rb(.5, 1.75, .03, .006), black, 0, .875, 0, lean); mk(Bx(.44, 1.68, .005), std({ color: '#cfdde4', metalness: .95, roughness: .06 }), 0, .875, .017, lean, false);
    shadowy(g); solid([362, 694, 376, 730], 0, 1.7, false); });
  const C = [362, 628, 389, 690], CH = 1.0;   // the shoe cabinet: a drawer on top, two shaker doors below
  {
    box([C[0], C[1], C[2] - .5, C[3]], .04, CH - .02, oak, { round: .006 }); box([C[0] + 1, C[1] + 1, C[2] - 1.5, C[3] - 1], 0, .05, oakDark);
    box([C[0], C[1] - 1, C[2] + 1, C[3] + 1], CH - .03, CH, oak, { round: .008 });   // the top
    const g = G(C[2], (C[1] + C[3]) / 2, 0, FACE.e);
    mk(Rb(.88, .14, .02, .004), oak, 0, .88, .005, g);                                 // the drawer front
    for (const s of [-1, 1]) { mk(Rb(.43, .76, .02, .004), oak, s * .222, .44, .005, g); mk(Bx(.33, .6, .006), oakDark, s * .222, .44, .017, g, false); mk(Rb(.37, .64, .008, .003), oak, s * .222, .44, .018, g, false).scale.set(1, 1, .5); }
    for (const s of [-1, 1]) { mk(Cy(.012, .014, .025, 10), oakDark, s * .2, .88, .028, g).rotation.x = Math.PI / 2; mk(Cy(.01, .012, .03, 8), oakDark, s * .03, .11, .03, g).rotation.x = Math.PI / 2; }
    shadowy(g); solid(C, 0, CH); }
  // what's on top of the cabinet, south to north
  const top = CH;
  { const g = G(372, 683, top); for (let i = 0; i < 5; i++) { mk(Rb(.13, .055, .13, .004), oak, 0, .03 + i * .057, 0, g); mk(Cy(.009, .009, .005, 10), black, 0, .03 + i * .057, .066, g, false).rotation.x = Math.PI / 2; } shadowy(g); }   // a tower of little drawers
  { const g = G(375, 674, top); mk(Cy(.03, .033, .11, 14), std({ color: '#3a2a22', roughness: .15, transparent: true, opacity: .85 }), 0, .055, 0, g); for (let i = 0; i < 5; i++) { const s = mk(Cy(.002, .002, .26, 4), black, (i - 2) * .006, .22, (i % 2) * .006, g); s.rotation.z = (i - 2) * .06; }
    mk(Cy(.038, .038, .1, 16), fig('#d9c2a8'), .04, .05, .045, g); shadowy(g); }                                        // diffuser and a candle
  { const g = G(378, 668, top, FACE.e); mk(Sp(.035, 12), fig('#f2a33a'), 0, .035, 0, g).scale.set(.9, 1.1, .8); mk(Sp(.03, 12), fig('#f2a33a'), 0, .095, 0, g); for (const s of [-1, 1]) mk(Cy(.001, .012, .02, 4), fig('#f2a33a'), s * .018, .125, 0, g);
    mk(Cy(.008, .008, .04, 6), fig('#f2a33a'), .03, .11, 0, g).rotation.z = -.3; shadowy(g); }                         // a beckoning cat
  { const g = G(372, 664, top); mk(Cy(.035, .045, .12, 16), fig('#f8f6f0'), 0, .06, 0, g); for (const s of [-1, 1]) { const e = mk(Sp(.016, 8), fig('#f8f6f0'), s * .015, .15, 0, g); e.scale.set(.6, 2, .6); }
    mk(Cy(.002, .002, .25, 4), fig('#8a6a3a'), .01, .2, 0, g).rotation.z = -.15; mk(Sp(.012, 8), fig('#c05a6a'), .03, .32, 0, g); shadowy(g); }   // a bunny vase with a dried stem
  { const g = G(366, 676, top, FACE.e); const leaves = std({ color: '#c9a77a', roughness: 1, side: THREE.DoubleSide });   // a dried eucalyptus branch arching over
    for (let i = 0; i < 16; i++) { const t = i / 15, x = -.02 + t * .02, y = .15 + Math.sin(t * Math.PI * .9) * .35, z = -.2 + t * .45; const l = mk(new THREE.CircleGeometry(.03, 8), leaves, x + (i % 2 ? .02 : -.02), y, z, g); l.rotation.set(R(-1, 1), R(-1, 1), 0); }
    mk(Cy(.03, .03, .14, 12), fig('#2a2a2e'), 0, .07, -.2, g); shadowy(g); }
  { const g = G(368, 652, top, FACE.e);   // books, a gold bunny on top, the print above
    [['#f4f1ea', .3, .22, .04], ['#2f3a2a', .32, .24, .03], ['#efe6d2', .29, .21, .035]].forEach(([c, w, d, th], i) => mk(Rb(w, th, d, .004), fig(c), i * .006, .02 + i * .036, 0, g));
    mk(Bx(.2, .01, .08), fig('#6a4a7a'), 0, .125, 0, g); const b = new THREE.Group(); b.position.set(0, .13, .05); g.add(b);
    mk(Sp(.015, 10), std({ color: '#d9a83a', metalness: .9, roughness: .25 }), 0, .015, 0, b); for (const s of [-1, 1]) mk(Cy(.004, .006, .04, 6), std({ color: '#d9a83a', metalness: .9, roughness: .25 }), s * .006, .045, 0, b);
    shadowy(g); }
  for (const [py, k] of [[640, 1], [633, .85]]) {   // two moss bunnies
    const g = G(370, py, top, FACE.e), moss = std({ color: '#6a6a3a', roughness: 1 });
    mk(Sp(.045 * k, 12), moss, 0, .05 * k, 0, g).scale.y = 1.15; mk(Sp(.035 * k, 12), moss, 0, .12 * k, 0, g);
    for (const s of [-1, 1]) { const e = mk(Sp(.016 * k, 8), moss, s * .016 * k, .17 * k, 0, g); e.scale.set(.8, 2.4, .8); }
    if (k === 1) mk(new THREE.TorusGeometry(.03, .008, 6, 12), cloth('#f2b8c8'), 0, .09, .01, g).rotation.x = Math.PI / 2; shadowy(g); }
  { const g = G(380, 640, top, FACE.e); mk(Bx(.07, .09, .004), fig('#f4ead8'), 0, .045, 0, g).rotation.x = -.2; mk(Bx(.04, .03, .002), fig('#d84a3a'), 0, .045, .004, g, false).rotation.x = -.2; shadowy(g); }   // a card with a red house
  { const g = G(381, 633, top); mk(new THREE.SphereGeometry(.07, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std({ color: '#5a3a22', roughness: .8, side: THREE.DoubleSide }), 0, .07, 0, g);
    mk(new THREE.CircleGeometry(.065, 16), fig('#c8a060'), 0, .066, 0, g, false).rotation.x = -Math.PI / 2; mk(new THREE.TorusGeometry(.015, .004, 4, 10), fig('#2a2a2e'), .01, .072, 0, g).rotation.x = -Math.PI / 2; shadowy(g); }   // the coconut bowl with keys
  { const g = G(362.6, 654, 1.12, FACE.e);   // the polar-bear print in a black frame
    mk(Rb(.56, .56, .025, .004), black, 0, .28, .012, g); mk(new THREE.PlaneGeometry(.5, .5), std({ map: T.bear, roughness: .85 }), 0, .28, .026, g, false); shadowy(g); onWall(g, 362.6, 654); }
  { // the gnome on its little wooden stool, and a vase of dried flowers by the living-room door
    const s = G(376, 619); mk(Cy(.14, .14, .03, 20), oak, 0, .2, 0, s); for (const a of [0, 2.1, 4.2]) { const l = mk(Cy(.014, .012, .2, 6), oak, Math.cos(a) * .09, .1, Math.sin(a) * .09, s); l.rotation.set(Math.sin(a) * .12, 0, -Math.cos(a) * .12); }
    const g = new THREE.Group(); g.position.y = .215; g.rotation.y = FACE.e - .3; s.add(g);
    mk(Cy(.07, .1, .16, 14), cloth('#8a9098'), 0, .08, 0, g); mk(Cy(.07, .06, .04, 14), cloth('#7a8088'), 0, .17, 0, g);
    const beard = mk(Sp(.07, 12), cloth('#d8d4cc'), 0, .17, .04, g); beard.scale.set(1, 1.2, .7);
    mk(Sp(.025, 10), cloth('#e8a8a0'), 0, .22, .085, g); const hat = mk(Cy(.005, .085, .4, 16), cloth('#b02a2a'), 0, .43, 0, g); hat.rotation.x = -.12;
    for (const sx of [-1, 1]) mk(Sp(.03, 8), cloth('#c03a3a'), sx * .05, .02, .06, g).scale.set(1, .6, 1.4);
    shadowy(s); solid([367, 610, 385, 628], 0, .23);
    const v = G(368, 626); const vb = mk(Cy(.06, .05, .24, 14), fig('#e8e2d6'), 0, .12, 0, v); vb.scale.z = .8; for (let i = 0; i < 8; i++) mk(Bx(.004, .2, .004), fig('#d8d0c4'), Math.cos(i * .8) * .055, .12, Math.sin(i * .8) * .045, v, false);
    mk(new THREE.TorusGeometry(.03, .006, 4, 10), fig('#1d1c21'), 0, .2, 0, v).rotation.x = Math.PI / 2;
    for (let i = 0; i < 14; i++) { const st = mk(Cy(.003, .003, R(.3, .55), 4), fig('#8a7a4a'), R(-.03, .03), .4, R(-.03, .03), v); st.rotation.set(R(-.3, .3), 0, R(-.3, .3)); }
    for (let i = 0; i < 18; i++) mk(Sp(R(.015, .03), 6), fig(['#7a4a3a', '#9a7ab8', '#c9a060', '#e8d8b8', '#5a6aa0'][i % 5]), R(-.12, .12), R(.45, .72), R(-.1, .1), v);
    shadowy(v); solid([363, 621, 373, 631], 0, .5, false); }

  // ================================================================ east wall: slim shoe cabinet, the poster, the scratchers, the peg rail
  { const S2 = [444, 694, 457, 733]; box(S2, 0, 1.25, white, { round: .006 }); solid(S2, 0, 1.25);   // the slim white shoe cabinet with tip-out drawers
    const g = G(S2[0], (S2[1] + S2[3]) / 2, 0, FACE.w); for (const y of [.3, .62, .94]) mk(Bx(.56, .004, .004), fig('#d6d4ce'), 0, y, .003, g, false);
    mk(Sp(.018, 10), black, 0, 1.15, .02, g).scale.z = .6; shadowy(g);
    const t = G(451, 700, 1.25); mk(Cy(.03, .035, .18, 12), std({ color: '#f4f4f0', transparent: true, opacity: .7, roughness: .2 }), 0, .09, 0, t); mk(Bx(.03, .05, .02), fig('#e8e8e4'), .01, .2, 0, t);
    mk(Cy(.025, .03, .12, 10), std({ color: '#9ac8a0', transparent: true, opacity: .8, roughness: .2 }), -.02, .06, .05, t); shadowy(t); }
  { const g = G(453, 669, 0, FACE.w); const lean = new THREE.Group(); lean.rotation.x = -.2; lean.position.z = .07; g.add(lean);   // the poster leaning on the floor
    mk(Rb(.5, .7, .025, .004), oak, 0, .35, 0, lean); mk(new THREE.PlaneGeometry(.45, .65), std({ map: T.poster, roughness: .8 }), 0, .35, .014, lean, false);
    shadowy(g); solid([446, 652, 457, 686], 0, .65, false); }
  { const g = G(444, 627, 0, FACE.w);   // the cardboard tray with a corrugated scratch pad
    mk(Bx(.44, .1, .3), card, 0, .05, 0, g); mk(Bx(.4, .02, .26), std({ color: '#a88458', roughness: 1 }), 0, .09, 0, g);
    for (let i = 0; i < 12; i++) mk(Bx(.4, .004, .006), fig('#8a6a42'), 0, .101, -.12 + i * .022, g, false);
    mk(new THREE.PlaneGeometry(.06, .05), std({ map: tex(32, 24, (c, w, hh) => { c.fillStyle = '#c8a06a'; c.fillRect(0, 0, w, hh); c.fillStyle = '#1a1a1a'; c.beginPath(); c.ellipse(16, 16, 8, 6, 0, 0, 7); c.fill(); c.beginPath(); c.arc(9, 9, 4, 0, 7); c.fill(); }), roughness: 1 }), .1, .05, .151, g, false);
    shadowy(g); solid([434, 613, 454, 641], 0, .1); }
  // the cardboard box the cats like: it has drifted into the middle of the hall; push it back by the wall
  item('box', 'Cardboard box', 442, 597, 0, 'push', g => {
    const bm = std({ map: T.boxPrint, roughness: .95 }); mk(Bx(.3, .34, .36), bm, 0, .17, 0, g);
    for (const [x, z, rx, rz] of [[0, .2, -.9, 0], [0, -.2, .9, 0]]) { const f = mk(Bx(.3, .004, .14), card, x, .34 + .05, z, g); f.rotation.x = rx; }
    mk(Bx(.12, .005, .005), fig('#3a2a1a'), 0, .2, .181, g, false);
  }, { r: 12, h: .36 });
  { const g = G(456.4, 630, 1.78, FACE.w);   // the long wooden peg rail
    mk(Rb(2.1, .07, .025, .006), oak, 0, 0, .012, g);
    for (let i = 0; i < 19; i++) { const p = mk(Cy(.009, .011, .07, 8), oak, -1 + i * .111, .01, .04, g); p.rotation.x = 1.2; }
    // the navy fleece hanging from the north end, a leash beside it
    const coat = new THREE.Group(); coat.position.set(-.82, -.02, .06); g.add(coat); const navy = cloth('#1f2a44');
    mk(Rb(.34, .62, .1, .05), navy, 0, -.42, 0, coat).rotation.z = .03; mk(Rb(.42, .3, .12, .06), navy, 0, -.86, .01, coat).scale.set(1, 1, .9);
    const hood = mk(Sp(.11, 12), navy, 0, -.1, .02, coat); hood.scale.set(1, 1.1, .6); mk(Bx(.03, .5, .02), cloth('#16203a'), -.06, -.55, .055, coat);
    mk(Cy(.006, .006, 1.3, 5), fig('#2a2a30'), -.98, -.65, .04, g, false); mk(Bx(.03, .05, .015), fig('#c8743a'), -.98, -1.3, .04, g);
    // cat toys dangling on strings from the pegs (they sway a little: see magic.js)
    const toys = [];
    for (const [x, len, cols] of [[.3, .75, ['#f2a8c8', '#a8d8f0']], [-.15, 1.2, ['#f28a3a', '#5fae3d', '#e85d75']]]) {
      const t = new THREE.Group(); t.position.set(x, .01, .07); g.add(t);
      mk(Cy(.0015, .0015, len, 3), fig('#e86a6a'), 0, -len / 2, 0, t, false);
      const b = new THREE.Group(); b.position.y = -len; t.add(b);
      mk(Sp(.022, 8), cloth(cols[0]), 0, 0, 0, b).scale.set(1.2, 1, 1); for (let i = 0; i < 4; i++) { const f = mk(Sp(.02, 6), cloth(cols[1 + i % (cols.length - 1)]), 0, 0, 0, b); f.position.set(Math.cos(i * 1.6) * .03, -.01, Math.sin(i * 1.6) * .02); f.scale.set(2.2, .35, .8); f.rotation.z = i; }
      toys.push(t); }
    world.swayToys = toys;
    shadowy(g); onWall(g, 456.4, 630); }
  // rubbish and clutter for the cats to deal with
  item('receipt', 'Crumpled receipt', 418, 706, 0, 'trash', g => { const t = mk(new THREE.IcosahedronGeometry(.03, 0), std({ color: '#f8f6ee', roughness: 1, flatShading: true }), 0, .025, 0, g); t.scale.set(1.3, .7, 1); }, { r: 6, h: .05 });
  item('cupH', 'Takeaway cup', 383, 686, top, 'swat', g => { mk(Cy(.04, .03, .12, 14), fig('#f4efe4'), 0, .06, 0, g); mk(Cy(.042, .042, .015, 14), fig('#3a3a3e'), 0, .127, 0, g); mk(Cy(.041, .036, .04, 14), fig('#a86a3a'), 0, .06, 0, g); }, { r: 6 });
  item('heart', 'Heart toy', 425, 590, 0, 'ball', g => { const s = new THREE.Shape(); s.moveTo(0, -.03); s.bezierCurveTo(.05, .0, .03, .04, 0, .02); s.bezierCurveTo(-.03, .04, -.05, 0, 0, -.03);
    const m = mk(new THREE.ExtrudeGeometry(s, { depth: .015, bevelEnabled: true, bevelSize: .006, bevelThickness: .006, bevelSegments: 2 }), cloth('#f2a0b8'), 0, .012, 0, g); m.rotation.x = -Math.PI / 2; }, { r: 4, vx: 0, vy: 0 });

  // ================================================================ north end: chest of drawers, plant, floor lamp, the wall hanging, the intercom
  const CD = [399, 477, 456, 504], CDH = .78;
  { box([CD[0], CD[1], CD[2], CD[3]], .3, CDH - .03, oak, { round: .006 });
    box([CD[0], CD[1], CD[0] + 1.5, CD[3]], .02, .3, oak); box([CD[2] - 1.5, CD[1], CD[2], CD[3]], .02, .3, oak); box([CD[0], CD[1], CD[2], CD[3]], .02, .05, oak); box([CD[0], CD[1], CD[2], CD[1] + 1], .05, .3, oakDark); box([CD[0] - .5, CD[1], CD[2] + .5, CD[3] + .5], CDH - .03, CDH, oak, { round: .008 });
    const g = G((CD[0] + CD[2]) / 2, CD[3], 0, FACE.s);
    for (const y of [.37, .495, .62]) mk(Rb(.84, .115, .02, .004), oak, 0, y + .06, .004, g);
    // the open shelf at the bottom, with boxes
    mk(Rb(.24, .14, .26, .01), fig('#e8a0b0'), -.22, .13, -.14, g); mk(Rb(.22, .12, .26, .01), fig('#6aa8d8'), .14, .12, -.14, g); mk(Bx(.18, .1, .2), fig('#f4f0e6'), .32, .11, -.15, g);
    shadowy(g); solid(CD, 0, CDH); }
  { const g = G(413, 490, CDH, FACE.s - .2);   // the toy dog on wheels
    const body = mk(Cy(.03, .03, .2, 12), fig('#f8f6f2'), 0, .1, 0, g); body.rotation.z = Math.PI / 2;
    mk(Sp(.045, 12), fig('#f8f6f2'), .12, .14, 0, g); mk(Sp(.02, 8), fig('#d83a2a'), .17, .14, 0, g); const ear = mk(Sp(.03, 8), black, .11, .14, .035, g); ear.scale.set(.7, 1.3, .4);
    for (const [x, z] of [[-.08, .04], [-.08, -.04], [.08, .04], [.08, -.04]]) { mk(Cy(.008, .008, .07, 6), fig('#f8f6f2'), x, .05, z * .6, g); mk(Sp(.022, 10), fig('#6ab0e0'), x, .022, z, g).scale.set(1, 1, .6); }
    shadowy(g); }
  { const g = G(436, 488, CDH); const dried = (n, x0, z0, y0, spread) => { for (let i = 0; i < n; i++) { const st = mk(Cy(.002, .002, R(.25, .45), 4), fig('#8a7a4a'), x0 + R(-.02, .02), y0 + .15, z0 + R(-.02, .02), g); st.rotation.set(R(-.35, .35), 0, R(-.35, .35)); }
      for (let i = 0; i < n * 1.4; i++) mk(Sp(R(.014, .028), 6), fig(['#7a2a2a', '#c99a6a', '#9a7ab8', '#e8d0b0', '#5a6aa0', '#b8a070'][i % 6]), x0 + R(-spread, spread), y0 + R(.2, .42), z0 + R(-spread * .6, spread * .6), g); };
    mk(Cy(.07, .08, .2, 16), fig('#f4f1ea'), 0, .1, 0, g); mk(Cy(.03, .03, .03, 10), fig('#f4f1ea'), 0, .215, 0, g); mk(Cy(.025, .025, .004, 12), fig('#5ab8d8'), 0, .1, .075, g, false).rotation.x = Math.PI / 2;
    dried(12, 0, 0, .2, .14);
    mk(Cy(.04, .045, .15, 14), fig('#a83a2a'), .11, .075, .02, g); dried(9, .11, .02, .12, .1);
    for (let i = 0; i < 10; i++) { const l = mk(new THREE.CircleGeometry(.025, 8), std({ color: '#b8a890', roughness: 1, side: THREE.DoubleSide }), R(-.2, .1), R(.35, .6), R(-.05, .05), g); l.rotation.set(R(-1, 1), R(-1, 1), 0); }
    shadowy(g); }
  plant(373, 490, 1.25, { pot: fig('#2a3448'), leaves: 30 });
  { const g = G(391, 486), lampW = std({ color: '#f6f6f2', roughness: .35 });   // the white floor lamp with two little spots
    mk(Cy(.09, .1, .015, 20), lampW, 0, .008, 0, g); mk(Cy(.008, .008, 1.45, 8), lampW, 0, .73, 0, g);
    for (const [y, a] of [[1.1, .6], [1.42, -.4]]) { const s = new THREE.Group(); s.position.set(0, y, 0); s.rotation.set(.5, a, 0); g.add(s); mk(Cy(.03, .04, .1, 14), lampW, 0, 0, .05, s).rotation.x = Math.PI / 2; mk(Sp(.022, 8), std({ color: '#fff6dc', emissive: '#ffd890', emissiveIntensity: 2.2 }), 0, 0, .1, s, false); }
    const l = new THREE.PointLight('#ffd8a0', .9, 3, 1.6); l.position.set(0, 1.3, .25); g.add(l); world.lights.push(l);
    shadowy(g); solid([386, 481, 396, 491], 0, 1.45, false); }
  { const g = G(362.6, 506, 1.3, FACE.e); mk(Rb(.32, .44, .03, .01), cloth('#141414'), 0, .22, .015, g); mk(new THREE.PlaneGeometry(.3, .42), std({ map: T.hanging, roughness: 1 }), 0, .22, .031, g, false); shadowy(g); onWall(g, 362.6, 506); }
  { const g = G(462, 477.6, 1.35, FACE.s); mk(Rb(.11, .17, .02, .008), white, 0, 0, .01, g); mk(Bx(.07, .05, .004), std({ color: '#203040', emissive: '#4a7aa0', emissiveIntensity: .35 }), 0, .04, .022, g, false);
    for (const y of [-.02, -.05]) mk(Bx(.02, .015, .004), fig('#c9cbcd'), 0, y, .022, g, false); onWall(g, 462, 477.6); }

  // ================================================================ along to the bedrooms: the rug scratcher, the feeder, the robot vacuum, a teal print
  { const r = [488, 529, 560, 543]; box(r, 0, .1, std({ map: T.rugBoard, roughness: 1 }), { round: .02 });   // a long rug-covered scratching board on little wheels
    for (const x of [489, 559]) { boxAt(x, 536, .03, .2, .02, .12, fig('#e8e8e4'), .005); cyl(x, 542, .02, .02, 0, .04, fig('#2a2a2e'), 10).rotation.z = Math.PI / 2; }
    solid(r, 0, .1); }
  { const g = G(574, 536); mk(Rb(.42, .08, .2, .03), white, 0, .04, 0, g); for (const x of [-.12, .12]) mk(Cy(.075, .06, .04, 16), white, x, .09, 0, g);   // the white raised feeder
    shadowy(g); solid([560, 529, 588, 543], 0, .08); }
  for (const [px, c] of [[566, '#e8a060'], [582, '#f2c08a']]) item('bowlH' + px, 'Food bowl', px, 536, .08, 'bowl', g => {
    const b = mk(Cy(.065, .05, .045, 16), fig(c), 0, .025, 0, g); b.rotation.x = -.15; const f = mk(Sp(.055, 10), fig('#b5793f'), 0, .04, 0, g); f.scale.y = .3; g.userData.food = f;
  }, { full: true });
  { const g = G(604, 531, 0, FACE.s);   // the robot vacuum in its dock, on a little mat
    mk(Bx(.42, .006, .5), fig('#222226'), 0, .003, -.05, g);
    mk(Rb(.3, .45, .22, .02), fig('#1c1c20'), 0, .23, .08, g); mk(Bx(.2, .1, .005), fig('#2e2e34'), 0, .34, -.032, g, false);
    mk(Cy(.17, .17, .09, 28), fig('#18181c'), 0, .055, -.12, g); mk(Cy(.04, .04, .03, 16), fig('#2a2a30'), 0, .115, -.12, g); mk(Cy(.005, .005, .002, 8), std({ color: '#3ad86a', emissive: '#3ad86a', emissiveIntensity: 1.5 }), .1, .1, -.2, g, false);
    shadowy(g); solid([591, 515, 617, 545], 0, .45, false); solid([592, 519, 616, 543], 0, .1); }
  { const g = G(618, 534); mk(Sp(.1, 16), white, 0, .14, 0, g).scale.set(1, .8, 1); mk(Cy(.04, .06, .06, 14), white, 0, .24, 0, g);   // a little white humidifier
    for (const a of [0, 2.1, 4.2]) mk(Sp(.018, 8), fig('#9a9a9e'), Math.cos(a) * .07, .02, Math.sin(a) * .07, g); shadowy(g); solid([612, 527, 624, 541], 0, .3, false); }
  { const g = G(592, 544.4, 1.38, FACE.n); mk(Rb(.4, .45, .025, .004), oak, 0, .22, .012, g); mk(new THREE.PlaneGeometry(.36, .41), std({ map: T.teal, roughness: .85 }), 0, .22, .026, g, false); shadowy(g); onWall(g, 592, 544.4); }
  { // by the bathroom door: a yellow keypad box and a tiny cat picture
    const g = G(621.4, 461, 1.2, FACE.w); mk(Rb(.09, .13, .04, .008), fig('#e8e23a'), 0, 0, .02, g); mk(Bx(.05, .07, .004), black, 0, .01, .042, g, false); onWall(g, 621.4, 461);
    const p = G(621.4, 466, 1.62, FACE.w); mk(Bx(.08, .11, .01), fig('#f4f2ec'), 0, 0, .005, p); mk(new THREE.PlaneGeometry(.04, .06), std({ map: tex(16, 24, (c, w, hh) => { c.fillStyle = '#f4f2ec'; c.fillRect(0, 0, w, hh); c.fillStyle = '#6a3a2a'; c.beginPath(); c.ellipse(8, 15, 4, 6, 0, 0, 7); c.fill(); c.beginPath(); c.arc(8, 7, 3, 0, 7); c.fill(); }), roughness: 1 }), 0, 0, .011, p, false); onWall(p, 621.4, 466); }
}
