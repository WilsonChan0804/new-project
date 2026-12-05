// Little things all over the home: switches and sockets, door frames, cat toys, and furnishings for the rooms
// that have no photos yet (hall, bedrooms, bathrooms, cupboard, balcony). Those are stand-ins until the real
// photos arrive, so they are kept to things almost every home has.
import * as THREE from 'three';
import { RoundedBoxGeometry as RB } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function buildDetails(h) {
  const { X, Z, L, S, add, box, boxAt, cyl, solid, fade, occluder, rug, M, std, canvasTex, shadowy, world, chair, DOORS } = h;
  const FACE = { s: 0, e: Math.PI / 2, n: Math.PI, w: -Math.PI / 2 };
  const mk = (geo, mat, x, y, z, parent, shadow = true) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o; };
  const G = (px, py, y = 0, rot = 0) => { const g = new THREE.Group(); g.position.set(X(px), y, Z(py)); g.rotation.y = rot; add(g); return g; };
  const Bx = (w, hh, d) => new THREE.BoxGeometry(w, hh, d);
  const Rb = (w, hh, d, r) => new RB(w, hh, d, 2, Math.min(r, w / 2, hh / 2, d / 2));
  const Cy = (rt, rb, hh, s = 12) => new THREE.CylinderGeometry(rt, rb, hh, s);
  const Sp = (r, s = 10) => new THREE.SphereGeometry(r, s, Math.max(6, (s * .7) | 0));
  const fig = c => std({ color: c, roughness: .55 });
  const cloth = c => std({ color: c, roughness: 1 });
  const inR = (r, x, y, m = 0) => x >= r[0] - m && x <= r[2] + m && y >= r[1] - m && y <= r[3] + m;
  // hang something on the wall it touches, so it sinks with that wall when the camera looks through
  const onWall = (o, px, py) => { const w = world.walls.find(w => inR(w.r, px, py, 3)); if (w) w.g.attach(o); return o; };
  const item = (id, name, px, py, y, kind, build, extra = {}) => { const g = G(px, py, y); build(g); shadowy(g); const it = { id, name, g, px, py, y, kind, ...extra }; world.items.push(it); return it; };
  const white = fig('#f7f5f0'), plasticGrey = fig('#cfd2d4'), chrome = std({ color: '#d8dcdf', metalness: .8, roughness: .2 });

  // ---------------------------------------------------------------- switches and sockets (face: the way it looks out of the wall)
  function plate(px, py, face, y, kind = 'sw') {
    const g = G(px, py, y, FACE[face]);
    mk(Rb(kind === 'sock2' ? .15 : .085, .085, .012, .006), white, 0, 0, .006, g, false);
    if (kind === 'sw') mk(Bx(.03, .05, .008), fig('#ffffff'), 0, 0, .015, g, false);
    if (kind === 'sw2') for (const x of [-.018, .018]) mk(Bx(.028, .05, .008), fig('#ffffff'), x, 0, .015, g, false);
    if (kind === 'sock' || kind === 'sock2') for (const x of kind === 'sock2' ? [-.037, .037] : [0]) {
      for (const [dx, dy, w, hh] of [[0, .012, .006, .014], [-.012, -.01, .012, .006], [.012, -.01, .012, .006]]) mk(Bx(w, hh, .004), fig('#2a2a2e'), x + dx, dy, .013, g, false);
      mk(Bx(.01, .008, .005), fig('#d84a3a'), x + .025, .028, .013, g, false);
    }
    return onWall(g, px, py);
  }
  // living room, dining and kitchen, as in the photos
  plate(354.6, 549, 'w', 1.2, 'sw2'); plate(362.4, 622, 'e', 1.2, 'sw2');
  plate(87.6, 512, 'e', .3, 'sock'); plate(87.6, 544, 'e', .3, 'sock2'); plate(87.6, 614, 'e', 1.08, 'sock2'); plate(354.6, 404, 'w', .3, 'sock2');
  plate(354.6, 470, 'w', .3, 'sock'); plate(205, 734.4, 'n', 1.05, 'sock2'); plate(244, 734.4, 'n', 1.05, 'sock2'); plate(118, 345.6, 's', 1.2, 'sw');
  // a cable from the TV down behind the unit
  onWall(cyl(89.2, 470, .004, .004, .57, .87, fig('#1d1c21'), 5), 88, 470);
  // the rest of the home
  plate(453, 734.4, 'n', 1.2, 'sw2');
  plate(474, 469.4, 'n', 1.2, 'sw'); plate(551.4, 310, 'e', 1.2, 'sw'); plate(628.6, 372, 'e', 1.2, 'sw'); plate(628.6, 462, 'e', 1.2, 'sw');
  plate(362.6, 300, 'e', .3, 'sock2'); plate(544.4, 260, 'w', .3, 'sock'); plate(377, 225.4, 'n', .3, 'sock2'); plate(530, 225.4, 'n', .3, 'sock2');
  { // the intercom by the front door gets a little screen
    const g = G(362.4, 726, 1.4, FACE.e); mk(Rb(.11, .17, .02, .008), white, 0, 0, .01, g); mk(Bx(.07, .05, .004), std({ color: '#203040', emissive: '#4a7aa0', emissiveIntensity: .35 }), 0, .04, .022, g, false);
    for (const y of [-.02, -.05]) mk(Bx(.02, .015, .004), plasticGrey, 0, y, .022, g, false); onWall(g, 362.4, 726);
  }

  // ---------------------------------------------------------------- white door frames on the inside doors and the front door
  for (const d of [...DOORS.filter(d => !(d[0] === 120 && d[1] === 325)), [385, 735, 445, 752]]) {
    const ns = d[2] - d[0] < d[3] - d[1];   // the opening runs north-south (a wall along x)
    const t = 2.6, top = d === DOORS[0] ? 2.05 : 2.1;
    const parts = ns
      ? [[[d[0] - 1.5, d[1] - t, d[2] + 1.5, d[1]], 0, top], [[d[0] - 1.5, d[3], d[2] + 1.5, d[3] + t], 0, top], [[d[0] - 1.5, d[1] - t, d[2] + 1.5, d[3] + t], top, top + .07]]
      : [[[d[0] - t, d[1] - 1.5, d[0], d[3] + 1.5], 0, top], [[d[2], d[1] - 1.5, d[2] + t, d[3] + 1.5], 0, top], [[d[0] - t, d[1] - 1.5, d[2] + t, d[3] + 1.5], top, top + .07]];
    parts.forEach(([r, y0, y1], i) => { const m = box(r, y0, y1, white); const px = ns ? (r[0] + r[2]) / 2 : i === 1 ? r[2] + 2 : r[0] - 2, py = ns ? (i === 1 ? r[3] + 2 : r[1] - 2) : (r[1] + r[3]) / 2; onWall(m, px, py); });
  }

  // ---------------------------------------------------------------- cat things: toys to bat around, a scratcher, slippers
  const ball = (id, px, py, y, c, bell) => item(id, 'Toy ball', px, py, y, 'ball', g => {
    const b = mk(Sp(.035, 12), fig(c), 0, .035, 0, g); if (bell) mk(Sp(.012, 6), std({ color: '#e8c14a', metalness: .8, roughness: .3 }), 0, .035, .03, g);
    for (let i = 0; i < 3; i++) { const r = mk(new THREE.TorusGeometry(.036, .004, 4, 16), fig('#ffffff'), 0, .035, 0, g, false); r.rotation.set(i, i * 1.3, 0); }
  }, { r: 4, vx: 0, vy: 0 });
  ball('ballR', 278, 470, 0, '#e2483a', true); ball('ballY', 165, 515, 0, '#f2c14e', true); ball('ballB', 470, 400, 0, '#4a8fd6', false); ball('ballG', 575, 180, 0, '#5fae3d', true);
  { // a toy mouse and a feather wand by the cat bed
    const g = G(236, 372, 0, .6); const b = mk(Sp(.03, 10), fig('#9a968e'), 0, .02, 0, g); b.scale.set(1.5, .7, 1); mk(Sp(.012, 6), fig('#e8a0a8'), .035, .035, .012, g); mk(Sp(.012, 6), fig('#e8a0a8'), .035, .035, -.012, g);
    const t = mk(Cy(.003, .003, .1, 4), fig('#9a968e'), -.07, .01, 0, g); t.rotation.z = Math.PI / 2; shadowy(g);
    const w = G(292, 410, 0, -.3); const st = mk(Cy(.005, .005, .6, 5), fig('#c99a5a'), .28, .012, 0, w); st.rotation.z = Math.PI / 2;
    for (let i = 0; i < 5; i++) { const f = mk(Sp(.03, 6), fig(['#e85d75', '#f4c95d', '#6fb7e8'][i % 3]), -.03 - i * .02, .015, (i % 2 - .5) * .03, w); f.scale.set(2, .3, .7); }
  }
  { // a cardboard scratcher next to the cat bed
    const g = G(245, 356, 0, .2); mk(Rb(.42, .07, .2, .02), fig('#c8a06a'), 0, .035, 0, g); for (let i = 0; i < 9; i++) mk(Bx(.004, .005, .19), fig('#8a6438'), -.18 + i * .045, .072, 0, g, false); shadowy(g);
  }
  { // fluffy slippers by the sofa
    for (const [px, py, a] of [[200, 568, .2], [212, 572, .05]]) { const g = G(px, py, 0, a); const s = mk(Rb(.1, .06, .25, .03), cloth('#f3efe6'), 0, .03, 0, g); mk(Sp(.05, 8), cloth('#ffffff'), 0, .06, -.06, g).scale.set(1, .5, 1); shadowy(g); }
  }

  // ---------------------------------------------------------------- the hall
  rug([388, 728, 434, 734], canvasTex(16, 4, (g, w, hh) => { g.fillStyle = '#b08850'; g.fillRect(0, 0, w, hh); g.fillStyle = '#8a6438'; for (let x = 0; x < w; x += 2) g.fillRect(x, 0, 1, hh); }), .014);
  // shoes by the front door
  for (const [px, py, a, c] of [[398, 714, .1, '#f4f2ee'], [404, 712, .1, '#f4f2ee'], [418, 718, -.3, '#2a2a2e'], [424, 716, -.3, '#2a2a2e'], [392, 700, 1.4, '#c0563a'], [394, 692, 1.4, '#c0563a']]) {
    const g = G(px, py, 0, a); mk(Rb(.09, .05, .25, .025), fig(c), 0, .028, 0, g); mk(Rb(.092, .012, .26, .005), fig('#e8e2d6'), 0, .006, 0, g); mk(Rb(.06, .03, .08, .015), fig('#1b1b1b'), 0, .05, -.04, g, false); shadowy(g);
  }
  { // mirror over the shoe cabinet, a key tray on top
    const g = G(456.4, 657, 1.45, FACE.w); mk(Rb(.52, .74, .025, .01), fig('#c9a35a'), 0, 0, .012, g); mk(Bx(.47, .69, .004), std({ color: '#dfe9ee', metalness: .9, roughness: .05 }), 0, 0, .026, g, false); onWall(g, 456.4, 657);
    const t = G(449, 650, .88, .3); mk(Rb(.14, .02, .09, .01), fig('#3a3a3e'), 0, .01, 0, t); mk(new THREE.TorusGeometry(.015, .003, 4, 10), chrome, .02, .025, 0, t).rotation.x = -1.4; mk(Bx(.012, .004, .05), chrome, -.01, .024, .01, t); shadowy(t);
  }
  { // coat hooks with a jacket and a tote by the front door
    const g = G(362.6, 706, 1.6, FACE.e); mk(Bx(.5, .06, .02), fig('#d1a56c'), 0, 0, .01, g);
    for (const x of [-.18, 0, .18]) { const k = mk(Cy(.008, .008, .05, 5), fig('#2a2a2e'), x, -.01, .04, g); k.rotation.x = Math.PI / 2; }
    const j = mk(Rb(.3, .55, .1, .04), cloth('#4a5a6e'), -.18, -.3, .07, g); j.rotation.z = .05; mk(Rb(.1, .3, .02, .01), cloth('#3a4858'), -.18, -.25, .125, g);
    mk(Rb(.26, .3, .04, .02), cloth('#e8dcc2'), .18, -.2, .06, g); onWall(g, 362.6, 706);
  }
  // the long corridor to the bedrooms: a runner and two little frames
  rug([566, 312, 611, 466], canvasTex(8, 32, (g, w, hh) => { g.fillStyle = '#5e6f8a'; g.fillRect(0, 0, w, hh); g.fillStyle = '#e9dcc0'; g.fillRect(1, 0, 1, hh); g.fillRect(w - 2, 0, 1, hh); for (let y = 3; y < hh; y += 6) g.fillRect(3, y, 2, 2); }), .014);
  for (const [py, k] of [[352, 3], [420, 0]]) {
    const g = G(552.4, py, 1.5, FACE.e); mk(Bx(.32, .4, .025), fig('#2a2a2e'), 0, 0, .012, g); mk(Bx(.26, .34, .004), std({ map: h.TEX.art[k], roughness: .9 }), 0, 0, .026, g, false); onWall(g, 552.4, py);
  }

  // ---------------------------------------------------------------- bedroom 2: a desk, curtains, a window perch for the cats
  { const d = [396, 442, 478, 468];
    box(d, .72, .75, std({ color: '#efe6d6', roughness: .6 }));
    for (const [x, y] of [[d[0] + 2, d[1] + 2], [d[2] - 2, d[1] + 2], [d[0] + 2, d[3] - 2], [d[2] - 2, d[3] - 2]]) boxAt(x, y, .03, .03, 0, .72, fig('#2a2a2e'));
    solid(d, .72, .75);
    const m = G(437, 462, .75, Math.PI); mk(Bx(.5, .3, .02), fig('#1d1c21'), 0, .26, 0, m); mk(Bx(.47, .27, .004), std({ color: '#2a4a6a', emissive: '#5a8ac0', emissiveIntensity: .45 }), 0, .26, .012, m, false);
    mk(Cy(.01, .01, .1, 6), fig('#2a2a2e'), 0, .06, -.01, m); mk(Rb(.16, .01, .1, .004), fig('#2a2a2e'), 0, .005, -.01, m); shadowy(m);
    boxAt(437, 452, .36, .11, .75, .77, fig('#e9e9ea'), .004); boxAt(458, 452, .06, .09, .75, .765, fig('#e9e9ea'), .01);
    const lp = G(470, 462, .75); mk(Cy(.05, .06, .015, 12), fig('#2a2a2e'), 0, .008, 0, lp); const arm = mk(Cy(.008, .008, .32, 6), fig('#2a2a2e'), 0, .16, 0, lp); arm.rotation.z = .25;
    const sh = mk(Cy(.03, .07, .07, 12), std({ color: '#fff2cf', emissive: '#ffcf7a', emissiveIntensity: 1.2 }), -.06, .32, 0, lp); sh.rotation.z = -.6; shadowy(lp);
    cyl(408, 452, .045, .04, .75, .85, fig('#e07a5f'), 10);   // a mug of pens
    for (let i = 0; i < 3; i++) { const p = cyl(408 + (i - 1) * 1.5, 452, .004, .004, .82, .9, fig(['#2a6fdb', '#d84a3a', '#2a2a2e'][i]), 4); p.rotation.z = (i - 1) * .2; }
    chair(437, 425, 0, fig('#f4efe6')); }
  function curtains(x, y0, y1, c) {   // two panels either side of a west window
    const tex = canvasTex(8, 4, (g, w, hh) => { g.fillStyle = c; g.fillRect(0, 0, w, hh); g.fillStyle = '#0000001a'; for (let x2 = 0; x2 < w; x2 += 2) g.fillRect(x2, 0, 1, hh); }, false);
    tex.repeat.set(4, 1); const m = std({ map: tex, roughness: 1 });
    const panels = [[x, y0 - 10, x + 3, y0 + 6], [x, y1 - 6, x + 3, y1 + 10]].map(r => box(r, .05, 2.2, m));
    const rod = cyl(x + 2, (y0 + y1) / 2, .012, .012, 2.24, 2.26, fig('#c9a35a'), 6); rod.rotation.x = Math.PI / 2; rod.scale.y = L(y1 - y0 + 26) / .02;
    return [...panels, rod];
  }
  occluder([362, 228, 368, 322], ...curtains(363, 240, 310, '#dfe8e2'));
  { // a padded window perch: a soft place to nap in the sun
    const g = G(370, 275, .85); mk(Rb(.18, .05, .5, .02), cloth('#c9d8c5'), 0, .025, 0, g); mk(Rb(.04, .1, .5, .02), cloth('#b6c8b2'), .09, .06, 0, g); shadowy(g);
    solid([363, 258, 377, 292], 0, .9); (world.softSpots = world.softSpots || []).push([362, 258, 378, 292]);
    for (const dy of [-12, 12]) { const s = cyl(372, 275 + dy, .008, .008, .45, .85, chrome, 5); s.rotation.z = .5; }
  }
  { // a laundry basket and a clock
    const b = G(520, 440); mk(Cy(.17, .14, .32, 14), fig('#d8c9a8'), 0, .16, 0, b); for (let i = 0; i < 4; i++) mk(new THREE.TorusGeometry(.16 - i * .007, .006, 4, 18), fig('#b8a07a'), 0, .06 + i * .07, 0, b).rotation.x = Math.PI / 2;
    mk(Sp(.11, 8), cloth('#9fc0e0'), .03, .3, .02, b).scale.y = .5; mk(Sp(.09, 8), cloth('#f2b6a0'), -.05, .31, -.03, b).scale.y = .45; shadowy(b);
    const c = G(544.4, 430, 1.8, FACE.w); mk(Cy(.13, .13, .03, 24), fig('#f7f5f0'), 0, 0, .015, c).rotation.x = Math.PI / 2;
    mk(new THREE.TorusGeometry(.13, .012, 6, 24), fig('#2a2a2e'), 0, 0, .02, c); mk(Bx(.008, .09, .004), fig('#2a2a2e'), 0, .035, .034, c, false); const hh2 = mk(Bx(.008, .06, .004), fig('#2a2a2e'), .02, -.01, .034, c, false); hh2.rotation.z = 1.9; onWall(c, 544.4, 430);
  }
  for (const [px, py, a] of [[398, 392, -.2], [408, 394, -.1]]) { const g = G(px, py, 0, a); mk(Rb(.09, .05, .24, .03), cloth('#f2b6c8'), 0, .028, 0, g); shadowy(g); }

  // ---------------------------------------------------------------- master bedroom
  occluder([362, 95, 368, 210], ...curtains(363, 110, 195, '#e8dcc6'));
  { // a padded bench at the foot of the bed
    const r = [424, 66, 498, 82]; box(r, .3, .44, cloth('#a3b6c9'), { round: .03 }); for (const [x, y] of [[r[0] + 3, r[1] + 3], [r[2] - 3, r[1] + 3], [r[2] - 3, r[3] - 3], [r[0] + 3, r[3] - 3]]) boxAt(x, y, .03, .03, 0, .3, M.woodDark);
    solid(r, .3, .44); (world.softSpots = world.softSpots || []).push(r);
    const t = G(440, 74, .44, .2); mk(Rb(.3, .04, .22, .02), cloth('#e8c4b8'), 0, .02, 0, t); shadowy(t);
  }
  for (const [px, flip] of [[391, 1], [528, -1]]) {   // bedside things: a book, a phone, a glass of water, an alarm clock
    const b = G(px - 6 * flip, 204, .53, .2 * flip); mk(Bx(.14, .03, .2), fig(flip > 0 ? '#3f6c8f' : '#b8473d'), 0, .015, 0, b); mk(Bx(.13, .025, .19), fig('#f4efe6'), .005, .015, 0, b, false); shadowy(b);
    cyl(px + 8 * flip, 216, .025, .022, .53, .63, std({ color: '#dff0f4', transparent: true, opacity: .5, roughness: .05 }), 10);
    const p = G(px - 4 * flip, 216, .53, -.3); mk(Rb(.07, .008, .14, .008), fig('#1d1c21'), 0, .004, 0, p); shadowy(p);
  }
  { const c = G(521, 203, .53, -.4); mk(Rb(.1, .07, .05, .015), fig('#f4efe6'), 0, .035, 0, c); mk(Bx(.07, .035, .004), std({ color: '#203040', emissive: '#ff7a4a', emissiveIntensity: .6 }), 0, .04, .026, c, false); shadowy(c); }
  { // on the dressing table: a jewellery box, perfume, a brush, a little plant
    const t = .83; const j = G(560, 60, t); mk(Rb(.16, .08, .1, .01), fig('#c98a8a'), 0, .04, 0, j); mk(Bx(.17, .01, .11), fig('#d6ad55'), 0, .082, 0, j); shadowy(j);
    for (const [x, c] of [[578, '#f2c8d8'], [583, '#c8e0f2']]) { cyl(x, 58, .02, .02, t, t + .09, std({ color: c, transparent: true, opacity: .8, roughness: .1 }), 10); cyl(x, 58, .008, .008, t + .09, t + .11, M.metal, 6); }
    const br = G(590, 64, t, .5); mk(Rb(.05, .02, .2, .01), fig('#7a5232'), 0, .01, 0, br); shadowy(br);
    cyl(552, 58, .04, .03, t, t + .07, fig('#f7f5f0'), 10); for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(Sp(.03, 6), M.leaf[i % 5]); s.position.set(X(552) + Math.cos(i * 1.3) * .03, t + .1 + (i % 2) * .03, Z(58) + Math.sin(i * 1.3) * .03); add(s); }
  }
  { // an armchair with clothes thrown on it, and a laundry hamper
    chair(578, 100, Math.PI / 2, cloth('#c4b49a'));
    const c = G(580, 100, .47, .3); mk(Rb(.32, .06, .3, .03), cloth('#5f7fa8'), 0, .03, 0, c); mk(Rb(.26, .05, .2, .02), cloth('#e9e2d4'), .02, .08, .03, c).rotation.y = .5; mk(Rb(.06, .2, .06, .02), cloth('#5f7fa8'), -.17, -.08, .08, c); shadowy(c);
    const hmp = G(690, 278); mk(Rb(.32, .5, .26, .03), fig('#e8dfcf'), 0, .25, 0, hmp); mk(Rb(.33, .03, .27, .01), fig('#d1c4ad'), 0, .51, 0, hmp); shadowy(hmp);
  }
  // ---------------------------------------------------------------- ensuite
  { const mir = G(678, 45.6, 1.45, FACE.s); mk(Rb(.5, .62, .02, .02), std({ color: '#dfe9ee', metalness: .9, roughness: .05 }), 0, 0, .01, mir); mk(Bx(.5, .02, .03), std({ color: '#fff6dc', emissive: '#fff0c0', emissiveIntensity: 1 }), 0, .34, .015, mir, false); onWall(mir, 678, 45.6);
    const t = .82; cyl(667, 54, .025, .022, t, t + .09, std({ color: '#cfe8f0', transparent: true, opacity: .7 }), 10);
    for (const [dx, c] of [[-.008, '#4a8fd6'], [.008, '#e85d75']]) { const b = cyl(667 + dx / S, 54, .004, .004, t + .05, t + .17, fig(c), 4); b.rotation.z = dx * 20; }
    cyl(690, 54, .025, .025, t, t + .12, fig('#f2e0c8'), 10); cyl(690, 54, .006, .006, t + .12, t + .16, chrome, 5);
    const rail = G(606.6, 118, 1.15, FACE.e); const bar = mk(Cy(.01, .01, .55, 6), chrome, 0, 0, .05, rail); bar.rotation.z = Math.PI / 2;
    mk(Rb(.4, .5, .03, .01), cloth('#f2efe8'), .02, -.24, .05, rail); mk(Rb(.42, .06, .04, .01), cloth('#a8c8c0'), .02, -.4, .05, rail); onWall(rail, 606.6, 118);
    const tp = G(606.6, 98, .7, FACE.e); mk(Cy(.055, .055, .1, 14), cloth('#ffffff'), 0, 0, .07, tp).rotation.z = Math.PI / 2; mk(Bx(.14, .01, .04), chrome, 0, .06, .03, tp); onWall(tp, 606.6, 98);
    rug([684, 98, 706, 140], canvasTex(4, 8, (g, w, hh) => { g.fillStyle = '#a8c8c0'; g.fillRect(0, 0, w, hh); g.fillStyle = '#c8e0da'; g.fillRect(1, 1, w - 2, hh - 2); }), .014);
    for (const [x, c, hh] of [[748, '#f4e2b8', .2], [744, '#9fd0e0', .17], [750, '#f2b6c8', .15]]) cyl(x, 82 + (x - 744) * 2, .03, .03, .06, .06 + hh, fig(c), 10);
  }
  // ---------------------------------------------------------------- bathroom
  { const mir = G(756.4, 379, 1.45, FACE.w); mk(Rb(.42, .6, .02, .02), std({ color: '#dfe9ee', metalness: .9, roughness: .05 }), 0, 0, .01, mir); onWall(mir, 756.4, 379);
    const t = .82; cyl(745, 366, .025, .022, t, t + .09, std({ color: '#f2d8c8', transparent: true, opacity: .8 }), 10); cyl(745, 392, .025, .025, t, t + .12, fig('#cfe8d0'), 10);
    const rail = G(668, 446.4, 1.1, FACE.n); const bar = mk(Cy(.01, .01, .6, 6), chrome, 0, 0, .05, rail); bar.rotation.z = Math.PI / 2;
    mk(Rb(.28, .55, .03, .01), cloth('#f6e1c8'), -.15, -.26, .05, rail); mk(Rb(.28, .48, .03, .01), cloth('#c8dcf2'), .15, -.23, .05, rail); onWall(rail, 668, 446.4);
    const tp = G(700, 446.4, .7, FACE.n); mk(Cy(.055, .055, .1, 14), cloth('#ffffff'), 0, 0, .07, tp).rotation.z = Math.PI / 2; mk(Bx(.14, .01, .04), chrome, 0, .06, .03, tp); onWall(tp, 700, 446.4);
    for (const [y, c] of [[310, '#f4e2b8'], [316, '#9fd0e0'], [322, '#e85d75']]) cyl(734.5, y, .022, .022, .55, .7, fig(c), 10);
    const duck = G(704, 318, .12, -.6); mk(Sp(.05, 10), fig('#f6cf3a'), 0, .04, 0, duck).scale.set(1.2, .8, 1); mk(Sp(.033, 10), fig('#f6cf3a'), .04, .1, 0, duck); const bk = mk(new THREE.ConeGeometry(.012, .03, 6), fig('#f08a2c'), .08, .1, 0, duck); bk.rotation.z = -Math.PI / 2;
    for (const z of [-.015, .015]) mk(Sp(.006, 5), fig('#1d1c21'), .06, .115, z, duck); shadowy(duck);
    const hmp = G(645, 398); mk(Cy(.15, .13, .45, 14), fig('#c8b89a'), 0, .225, 0, hmp); mk(Cy(.155, .155, .03, 14), fig('#a89878'), 0, .46, 0, hmp); shadowy(hmp);
  }
  // ---------------------------------------------------------------- the cupboard: washing things, a vacuum, the litter box
  { const w = .86; cyl(688, 500, .04, .04, w, w + .2, fig('#4a8fd6'), 10); cyl(688, 500, .015, .015, w + .2, w + .24, fig('#f4efe6'), 6); boxAt(705, 498, .14, .08, w, w + .18, fig('#f2c14e'), .01);
    const sh = [[630, 462, 642, 530]]; for (const r of sh) for (const y of [1.1, 1.45, 1.8]) { box(r, y, y + .02, fig('#e8e2d6')); }
    onWall(boxAt(632, 496, .02, .02, 1.08, 1.84, fig('#c9c5bd')), 628, 496);
    for (const [y, py, c, hh] of [[1.12, 470, '#7ab8e8', .2], [1.12, 486, '#f4efe6', .25], [1.47, 474, '#e8b06a', .18], [1.47, 492, '#c8e0f2', .22], [1.82, 480, '#d8cfc0', .16], [1.12, 512, '#9be08a', .18]]) boxAt(636, py, .1, .12, y, y + hh, fig(c), .01);
    solid([629, 460, 643, 532], 1.1, 1.12); solid([629, 460, 643, 532], 1.45, 1.47);
    const lt = [648, 516, 676, 541]; box(lt, 0, .14, fig('#9fb4c8'), { round: .02 }); box([lt[0] + 2, lt[1] + 2, lt[2] - 2, lt[3] - 2], .1, .125, fig('#e6ddc8')); solid(lt, 0, .14);
    const sc = G(681, 532, 0, .4); mk(Rb(.08, .01, .12, .005), fig('#5fae3d'), 0, .005, 0, sc); mk(Bx(.02, .01, .14), fig('#5fae3d'), 0, .005, -.12, sc); shadowy(sc);
    const vac = G(708, 538, 0, -.2); const pole = mk(Cy(.015, .015, 1.0, 8), fig('#9a6cc8'), 0, .55, .05, vac); pole.rotation.x = .12; mk(Rb(.26, .05, .08, .02), fig('#3a3a3e'), 0, .025, 0, vac); mk(Cy(.05, .05, .22, 12), fig('#c8c0d8'), 0, .8, .1, vac); shadowy(vac);
  }
  // ---------------------------------------------------------------- balcony: a drying rack with laundry, the air-con unit, a broom
  { const r = G(158, 268, 0, .05), al = fig('#e8e8ea');
    for (const x of [-.4, .4]) for (const s of [-1, 1]) { const l = mk(Cy(.008, .008, 1.0, 5), al, x, .47, s * .15, r); l.rotation.x = s * .32; }
    for (const [z, y] of [[-.22, .86], [0, .95], [.22, .86]]) { const b = mk(Cy(.006, .006, .9, 5), al, 0, y, z, r); b.rotation.z = Math.PI / 2; }
    [['#e85d75', -.3, -.22], ['#f4efe6', -.05, 0], ['#6fb7e8', .2, .22], ['#f4c95d', .32, 0], ['#9be08a', -.28, .22]].forEach(([c, x, z], i) => { const cl = mk(Rb(.2, .32 - (i % 2) * .08, .01, .005), cloth(c), x, (z ? .86 : .95) - .17 + (i % 2) * .04, z, r); cl.rotation.y = .05 * i; });
    shadowy(r); solid([128, 254, 190, 282], 0, .96, false);
    const ac = [282, 292, 330, 322]; box(ac, 0, .55, fig('#e9eaec'), { round: .02 }); solid(ac, 0, .55);
    const fan = G(306, 291.6, .27, Math.PI); mk(Cy(.17, .17, .01, 24), fig('#8a8e94'), 0, 0, .006, fan).rotation.x = Math.PI / 2;
    for (let i = 0; i < 5; i++) mk(new THREE.TorusGeometry(.04 + i * .03, .004, 4, 24), fig('#5a5e64'), 0, 0, .012, fan); shadowy(fan);
    const br = G(330, 236, 0, 0); const st = mk(Cy(.012, .012, 1.1, 6), fig('#d6432f'), 0, .6, 0, br); st.rotation.z = .15; mk(Rb(.25, .12, .05, .01), fig('#3a3a3e'), .07, .06, 0, br); mk(Rb(.25, .05, .2, .01), fig('#d6432f'), -.16, .03, .05, br); shadowy(br);
    const wc = G(132, 306, 0, .8); mk(Cy(.08, .09, .18, 12), fig('#5fae3d'), 0, .09, 0, wc); const sp = mk(Cy(.012, .018, .22, 6), fig('#5fae3d'), .12, .15, 0, wc); sp.rotation.z = -.9; shadowy(wc);
    for (const [px, py, a] of [[196, 316, .1], [206, 318, -.1]]) { const g = G(px, py, 0, a); mk(Rb(.09, .03, .25, .02), fig('#3a6a9a'), 0, .015, 0, g); mk(Bx(.08, .02, .02), fig('#3a6a9a'), 0, .035, -.04, g); shadowy(g); }
  }
}
