// The living room, dining area and kitchen, rebuilt from photos of the real room.
// Plan pixels as in world.js (66 px = 1 m): x runs east, y runs south.
// West wall: TV unit + TV, fig tree, tree-stump tables, heater.   North: balcony doors, pink armchair, pouf.
// Middle: Beni rug, oval marble coffee table, navy sofa facing the TV.   East: sideboard under the gallery wall, bike.
// South: the kitchen run, an oak peninsula with two bar stools, the dining table against it.
import * as THREE from 'three';
import { RoundedBoxGeometry as RB } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function buildLiving(h) {
  const { X, Z, L, S, add, box, boxAt, cyl, solid, block, fade, fades, occluder, M, std, rnd, canvasTex, noise, shadowy, world } = h;
  const T = textures(canvasTex, noise, rnd);
  world.items = world.items || [];

  // ------------------------------------------------ little builders (metres, inside a group)
  const mk = (geo, mat, x, y, z, parent, shadow = true) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o; };
  const G = (px, py, y = 0, rot = 0, parent) => { const g = new THREE.Group(); g.position.set(X(px), y, Z(py)); g.rotation.y = rot; add(g, parent); return g; };
  const Bx = (w, hh, d) => new THREE.BoxGeometry(w, hh, d);
  const Rb = (w, hh, d, r) => new RB(w, hh, d, 2, Math.min(r, w / 2, hh / 2, d / 2));
  const Cy = (rt, rb, hh, s = 14) => new THREE.CylinderGeometry(rt, rb, hh, s);
  const Sp = (r, s = 12) => new THREE.SphereGeometry(r, s, Math.max(6, (s * .7) | 0));
  const FACE = { s: 0, e: Math.PI / 2, n: Math.PI, w: -Math.PI / 2 };
  // a flat picture/front on a face of something: plane centred at (px, py, yc), looking toward `face`
  const panel = (px, py, face, w, hh, yc, mat) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), mat); m.position.set(X(px), yc, Z(py)); m.rotation.y = FACE[face]; m.receiveShadow = true; add(m); return m; };
  // a movable thing (gameplay can knock it off or push it): a group at a plan point
  const item = (id, name, px, py, y, kind, build, extra = {}) => { const g = G(px, py, y); build(g); shadowy(g); const it = { id, name, g, px, py, y, kind, ...extra }; world.items.push(it); return it; };

  const mat = {
    oak: std({ map: T.oak, roughness: .65 }), oakDoor: std({ map: T.oakDoor, roughness: .65 }), oakPale: std({ color: '#e4c48f', roughness: .6 }), oakDark: std({ color: '#8a6440', roughness: .7 }),
    white: std({ color: '#f6f4ef', roughness: .45 }), black: std({ color: '#1d1c21', roughness: .35 }), matt: std({ color: '#2a2a2e', roughness: .8 }),
    steel: std({ color: '#cfd3d7', metalness: .75, roughness: .28 }), gold: std({ color: '#d6ad55', metalness: .8, roughness: .3 }),
    navy: std({ map: T.velvet, roughness: 1 }), pink: std({ map: T.boucle, roughness: 1 }), mustard: std({ map: T.mustard, roughness: 1 }),
    marble: std({ map: T.marble, roughness: .22 }), grey: std({ color: '#9a9ea4', roughness: .9 }), greySeat: std({ color: '#a3a7a6', roughness: 1 }),
    cream: std({ color: '#efe6d2', roughness: .9 }), screen: std({ color: '#0d0f13', roughness: .12, metalness: .4 }),
    acrylic: new THREE.MeshStandardMaterial({ color: '#eef6ff', transparent: true, opacity: .18, roughness: .05, depthWrite: false }),
    sheer: new THREE.MeshStandardMaterial({ color: '#fbf8f2', transparent: true, opacity: .72, roughness: 1, side: THREE.DoubleSide }),
    plush: c => std({ color: c, roughness: 1 }),
  };
  const fig = (c) => std({ color: c, roughness: .5 });
  const fadeRef = {}, tableFade2 = () => fadeRef.table;
  // things lying on a piece of furniture fade together with it
  const joinFade = (o, it) => { it.g.traverse(c => { if (c.isMesh) { c.material = c.material.clone(); c.material.transparent = true; c.userData.glow = c.material.emissiveIntensity; } }); o.meshes.push(it.g); it.fadeWith = o; };

  // ================================================= WEST WALL
  // ---- TV unit: oak, on tapered legs, a door at each end and an open record shelf over a drawer in the middle
  {
    const y0 = .17, y1 = .56, xB = 88, xF = 116;
    for (const [a, b] of [[395, 427], [461, 500]]) box([xB, a, xF, b], y0, y1, mat.oak);
    box([xB, 427, xF, 461], y0, .34, mat.oak); box([xB, 427, xF, 461], .52, y1, mat.oak); box([xB, 427, 99, 461], .34, .52, mat.oakDark);
    for (let i = 0; i < 11; i++) boxAt(106 - (i % 3), 429.5 + i * 2.9, .2, .014, .345, .5 - (i % 4) * .015, fig(['#1c1c1c', '#e9e2d0', '#b8473d', '#2f4a6b', '#d9a441'][i % 5]));
    for (const [a, b, yA, yB] of [[395, 427, y0, y1], [461, 500, y0, y1], [427, 461, y0, .34]]) panel(xF + .25, (a + b) / 2, 'e', L(b - a) - .006, yB - yA - .008, (yA + yB) / 2, mat.oakDoor);
    for (const [py, yy, vert] of [[465, .47, 1], [424, .47, 1], [444, .25, 0]]) boxAt(xF + 1, py, .015, vert ? .015 : .07, yy - (vert ? .05 : .008), yy + (vert ? .05 : .008), mat.black);
    for (const [x, y] of [[xB + 4, 399], [xF - 4, 399], [xF - 4, 496], [xB + 4, 496]]) cyl(x, y, .024, .014, 0, y0, mat.oakPale, 8);
    box([xB, 395, xF, 500], y1, y1 + .012, mat.oak);
    solid([xB, 395, xF, 500], y0, y1 + .012);
    // TV on the wall, the soundbar and a little box on the unit
    occluder([88, 397, 93, 498], boxAt(89.6, 447.5, .045, 1.45, .86, 1.69, mat.black, .008), panel(91.3, 447.5, 'e', 1.41, .79, 1.275, mat.screen),
      boxAt(91.4, 447.5, .004, .02, .862, .87, std({ color: '#ff3030', emissive: '#ff2020', emissiveIntensity: 2 })));
    solid([88, 397, 92, 498], .86, 1.69, false);
    boxAt(97, 450, .1, 1.0, y1 + .012, y1 + .08, mat.matt, .02); boxAt(98, 413, .2, .22, y1 + .012, y1 + .05, mat.black, .008);
    // ornaments: a white rabbit planter, a black and a grey cat on a little board, a green frog plush in headphones
    boxAt(104, 480, .2, .36, y1 + .012, y1 + .025, mat.oakDark);
    rabbit(G(104, 490, y1 + .025, Math.PI / 2), 1, fig('#f4f2ec'));
    catFig(G(105, 478, y1 + .025, Math.PI / 2), fig('#26262a')); catFig(G(103, 471, y1 + .025, Math.PI / 2), fig('#9a968e'));
    frog(G(103, 429, y1 + .012, Math.PI / 2));
    { const g = G(102, 418, y1 + .012, Math.PI / 2); mk(Cy(.025, .03, .07, 10), fig('#f3eee4'), 0, .035, 0, g); mk(Sp(.03), fig('#e8803a'), 0, .09, 0, g); mk(Bx(.07, .025, .04), fig('#c43c32'), 0, .0125, .03, g); }
  }
  // fig tree in the corner by the balcony
  ficus(104, 380, 1.75);
  // round white clock high on the wall, near the corner
  { const g = G(88.5, 386, 1.98, Math.PI / 2); occluder([87, 375, 92, 397], g); const rim = mk(Cy(.15, .15, .035, 28), mat.white, 0, 0, 0, g); rim.rotation.x = Math.PI / 2;
    const face = mk(new THREE.CircleGeometry(.135, 28), fig('#f1efe9'), 0, 0, .019, g, false);
    for (const [a, len] of [[.9, .07], [3.6, .1]]) { const hd = mk(Bx(.007, len, .003), fig('#b9b6b0'), Math.sin(a) * len / 2, Math.cos(a) * len / 2, .022, g, false); hd.rotation.z = -a; } }
  // two tree-stump side tables on black legs
  const stump = (g, r, hh) => {
    const top = mk(Cy(r, r * 1.05, .1, 11), std({ color: '#a87443', roughness: .85, flatShading: true }), 0, hh - .05, 0, g);
    mk(new THREE.CircleGeometry(r * .97, 11), std({ map: T.rings, roughness: .8 }), 0, hh + .002, 0, g).rotation.x = -Math.PI / 2;
    for (let i = 0; i < 3; i++) { const a = i * 2.1, l = mk(Cy(.008, .008, hh - .08, 5), mat.black, Math.cos(a) * r * .55, (hh - .1) / 2, Math.sin(a) * r * .55, g); l.rotation.z = Math.cos(a) * .12; l.rotation.x = -Math.sin(a) * .12; }
  };
  stump(G(101, 516, 0, .7), .16, .3); solid([101 - 10.5, 516 - 10.5, 101 + 10.5, 516 + 10.5], .2, .3);
  item('stump', 'Stump table', 112, 539, 0, 'push', g => stump(g, .14, .27), { r: 9, h: .27 });
  // panel heater, a little box shelf with a fuzzy doll on top, a cafe print over the peninsula
  boxAt(89.2, 568, .035, .62, .22, .64, mat.white, .01); for (let i = 0; i < 9; i++) boxAt(90.8, 568, .002, .56, .55 + i * .007, .553 + i * .007, fig('#e2e0da'));
  boxAt(90.6, 579, .004, .05, .3, .36, fig('#cfd4d8'));
  { boxAt(91, 566, .12, .24, 1.62, 1.84, mat.white, .005); panel(95.6, 566, 'e', .18, .16, 1.73, std({ map: T.art.birds }));
    const g = G(91, 566, 1.84, Math.PI / 2); occluder([87, 556, 96, 576], g); mk(Cy(.04, .05, .1, 10), fig('#f6f3ec'), 0, .05, 0, g); mk(Sp(.04), fig('#f6f3ec'), 0, .13, 0, g); mk(Sp(.035, 8), fig('#3a66c9'), 0, .17, -.01, g).scale.set(1.3, .7, 1.2); mk(Bx(.05, .012, .01), fig('#222'), 0, .135, .038, g); }
  picture(88.5, 618, 'e', 1.55, .3, .36, T.art.cafe, true);

  // ================================================= NORTH: balcony doors, curtains, armchair, pouf, bike
  for (const [x0, x1] of [[121, 141], [258, 279]]) curtain(x0, x1, 342);
  // pink boucle armchair with a throw and a yellow flower cushion
  {
    const g = G(141, 371, 0, .75), pk = mat.pink;
    mk(Rb(.6, .14, .52, .06), pk, 0, .38, .02, g); mk(Rb(.6, .1, .5, .05), pk, 0, .47, .04, g);
    const back = mk(Rb(.66, .46, .14, .07), pk, 0, .7, -.22, g); back.rotation.x = -.18;
    for (const sx of [-.31, .31]) { const a = mk(Rb(.1, .32, .5, .05), pk, sx, .52, -.02, g); a.rotation.z = sx * -.1; }
    for (const [lx, lz] of [[-.24, .2], [.24, .2], [-.24, -.2], [.24, -.2]]) { const l = mk(Cy(.012, .008, .32, 6), mat.black, lx, .16, lz, g); l.rotation.x = lz > 0 ? -.2 : .2; }
    const th = mk(Rb(.5, .02, .56, .01), std({ map: T.cow, roughness: 1 }), -.03, .935, -.24, g); th.rotation.x = -1.35;
    mk(Rb(.42, .02, .3, .01), std({ map: T.cow, roughness: 1 }), -.06, .53, .06, g);
    const fl = new THREE.Group(); fl.position.set(.13, .72, -.11); fl.rotation.x = -.25; g.add(fl);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; mk(Sp(.055, 8), mat.plush('#f0a23a'), Math.cos(a) * .07, Math.sin(a) * .07, 0, fl).scale.set(1, 1, .45); }
    mk(Sp(.05, 8), mat.plush('#f6c64a'), 0, 0, .02, fl).scale.set(1, 1, .5); mk(Sp(.05, 8), mat.plush('#5f9c4a'), .02, -.12, -.01, fl).scale.set(1.4, .7, .4);
    solid([126, 356, 156, 386], .2, .5); solid([118, 350, 132, 372], .5, .95, false);
  }
  // mustard pouf (pushable)
  item('pouf', 'Mustard pouf', 176, 386, 0, 'push', g => { const p = mk(Sp(.27, 18), mat.mustard, 0, .15, 0, g); p.scale.y = .58; mk(Cy(.06, .06, .01, 10), fig('#b98a26'), 0, .305, 0, g); }, { r: 17, h: .3 });
  // exercise bike between the sofa and the sideboard, facing the TV
  {
    const g = G(322, 380, 0, Math.PI / 2), bk = mat.black;
    mk(Bx(.07, .05, .95), bk, 0, .03, 0, g); mk(Bx(.5, .05, .07), bk, 0, .03, -.42, g); mk(Bx(.45, .05, .07), bk, 0, .03, .42, g);
    const fw = mk(Cy(.22, .22, .06, 24), mat.steel, 0, .33, -.3, g); fw.rotation.z = Math.PI / 2;
    const fwc = mk(Cy(.16, .16, .065, 20), bk, 0, .33, -.3, g); fwc.rotation.z = Math.PI / 2;
    const p1 = mk(Bx(.06, 1.05, .06), bk, 0, .62, -.32, g); p1.rotation.x = .28;
    mk(Bx(.42, .04, .05), bk, 0, 1.13, -.48, g); for (const sx of [-.2, .2]) mk(Bx(.04, .16, .04), bk, sx, 1.2, -.5, g);
    mk(Bx(.1, .12, .06), fig('#333438'), 0, 1.02, -.43, g);
    const p2 = mk(Bx(.06, .8, .06), bk, 0, .48, .2, g); p2.rotation.x = -.35;
    mk(Rb(.2, .07, .3, .03), bk, 0, .93, .32, g);
    solid([300, 365, 346, 396], 0, .62, false); solid([316, 384, 330, 400], .9, .97);
  }

  // ================================================= MIDDLE: rug, coffee table, sofa
  { const m = h.rug([122, 400, 240, 572], T.beni, .016); m.material.roughness = 1;
    const s = new THREE.Mesh(new THREE.PlaneGeometry(L(118) + .04, L(172) + .04), std({ color: '#d7cfbf', roughness: 1 })); s.rotation.x = -Math.PI / 2; s.position.set(X(181), .008, Z(486)); s.receiveShadow = true; add(s); }
  // oval marble coffee table on black hairpin legs with gold feet
  fades([148, 410, 188, 494], .46, () => {
    const g = G(168, 452, 0, -.1);
    const top = mk(Cy(1, 1, .03, 40), mat.marble, 0, .435, 0, g); top.scale.set(.27, 1, .6);
    for (const ez of [-.38, .38]) for (const s of [-1, 1]) {
      const l = mk(Cy(.008, .008, .48, 5), mat.black, 0, .21, ez, g); l.rotation.z = s * .55;
      mk(Cy(.011, .011, .04, 6), mat.gold, s * .125, .02, ez, g);
    }
    mk(Bx(.006, .006, .76), mat.black, 0, .3, 0, g);
  });
  solid([150, 412, 186, 492], .41, .45);
  const coffeeFade = world.occluders.at(-1);
  // navy velvet sofa facing the TV, cushions, a teddy, a fleece throw over the south arm
  fades([190, 408, 254, 550], .9, () => {
    const nv = mat.navy, y0 = .17;
    box([194, 412, 250, 546], y0, .37, nv, { round: .05 });
    box([239, 410, 252, 548], y0, .64, nv, { round: .05 });
    for (const [a, b] of [[410, 421], [537, 548]]) box([192, a, 252, b], y0, .61, nv, { round: .05 });
    for (let i = 0; i < 3; i++) { const a = 421 + i * 38.7; box([193, a + .6, 240, a + 38.1], .37, .5, nv, { round: .055 }); const bc = box([228, a + 1, 245, a + 37.7], .47, .9, nv, { round: .07 }); bc.rotation.z = -.16; }
    for (const [x, y] of [[196, 414], [248, 414], [248, 544], [196, 544]]) cyl(x, y, .02, .014, 0, y0, mat.oakDark, 8);
    // throw: navy fleece with a white stripe draped over the south end
    box([191, 517, 241, 538], .5, .515, std({ map: T.throw, roughness: 1 }));
    box([188.5, 517, 192.5, 538], .2, .515, std({ map: T.throw, roughness: 1 }));
  });
  solid([192, 410, 252, 548], .17, .5); solid([239, 410, 252, 548], .17, .9); solid([192, 410, 252, 421], .17, .61); solid([192, 537, 252, 548], .17, .61);
  // cushions on the sofa (pushable later), a teddy plush leaning on the back
  const sofaFade = world.occluders.at(-1);
  item('cushionY', 'Mustard cushion', 226, 438, .5, 'decor', g => { const c = mk(Rb(.11, .4, .4, .05), mat.mustard, 0, .19, 0, g); c.rotation.z = -.2; });
  item('cushionR', 'Patterned cushion', 228, 458, .5, 'decor', g => { const c = mk(Rb(.1, .34, .34, .05), std({ map: T.patCushion, roughness: 1 }), 0, .16, 0, g); c.rotation.z = -.25; c.rotation.x = .2; });
  item('teddy', 'Teddy plush', 230, 476, .62, 'decor', g => teddy(g));
  item('tub', 'Tissue tub', 207, 505, .5, 'swat', g => { mk(Rb(.2, .09, .14, .015), mat.acrylic, 0, .045, 0, g, false); const r = mk(Cy(.05, .05, .1, 12), fig('#fbfaf6'), 0, .06, 0, g); r.rotation.z = Math.PI / 2; }, { r: 7 });
  item('remote', 'TV remote', 205, 455, .5, 'swat', g => { mk(Rb(.05, .02, .17, .008), mat.black, 0, .01, 0, g); mk(Bx(.012, .004, .012), fig('#e03a3a'), 0, .022, -.06, g, false); }, { r: 5 });
  world.items.slice(-5).forEach(it => joinFade(sofaFade, it));
  item('cup', 'Takeaway cup', 160, 432, .45, 'swat', g => { mk(Cy(.04, .03, .12, 12), fig('#f4efe6'), 0, .06, 0, g); mk(Cy(.042, .042, .015, 12), fig('#3a3a3e'), 0, .125, 0, g); mk(Cy(.041, .036, .04, 12), fig('#7a5236'), 0, .06, 0, g); }, { r: 5 });
  item('sock', 'Stray sock', 336, 528, .88, 'swat', g => { mk(Rb(.07, .03, .16, .014), fig('#d85a5a'), 0, .015, 0, g); mk(Rb(.075, .032, .04, .014), fig('#f4efe6'), 0, .016, -.07, g); mk(Rb(.09, .028, .06, .014), fig('#d85a5a'), .02, .014, .08, g); }, { r: 6 });
  // a round cat bed in the sunny spot by the balcony door
  { const g = G(212, 362); const rim = mk(new THREE.TorusGeometry(.2, .07, 10, 22), mat.plush('#cdbfae'), 0, .07, 0, g); rim.rotation.x = -Math.PI / 2;
    mk(Cy(.2, .21, .06, 22), mat.plush('#efe6d6'), 0, .03, 0, g); solid([199, 349, 225, 375], 0, .08); }
  // food bowls by the tall kitchen unit
  for (const [py, c] of [[662, '#e07a5f'], [678, '#5f8fe0']]) item('bowl' + py, 'Food bowl', 101, py, 0, 'bowl', g => {
    mk(Cy(.075, .055, .05, 16), fig(c), 0, .025, 0, g); const f = mk(Sp(.06, 10), fig('#b5793f'), 0, .045, 0, g); f.scale.y = .3; g.userData.food = f;
  }, { full: true });
  for (const b of world.items.filter(i => i.kind === 'bowl')) b.food = b.g.userData.food;
  boxAt(101, 670, .2, .44, 0, .006, fig('#d9cfc0'));

  // ================================================= EAST WALL: sideboard and the gallery wall
  {
    const r = [328, 410, 355, 535];
    box([329, 411, 355, 534], 0, .06, fig('#bfc0ba')); box([r[0], r[1], r[2], r[3]], .06, .84, fig('#d9dad4'));
    panel(r[0] - .25, (r[1] + r[3]) / 2, 'w', L(r[3] - r[1]) - .01, .77, .45, std({ map: T.sideFront, roughness: .7 }));
    box([r[0] - 1.5, r[1] - 1.5, r[2], r[3] + 1.5], .84, .88, mat.oak, { round: .006 });
    solid([r[0] - 1.5, r[1] - 1.5, r[2], r[3] + 1.5], 0, .88);
    const top = .88;
    // planter with a little tree and two long-eared rabbit dolls in red scarves
    { const g = G(341, 421, top); mk(Cy(.09, .08, .13, 18), mat.white, 0, .065, 0, g);
      for (let i = 0; i < 14; i++) { const a = rnd() * 6.28, r2 = rnd() * .09; mk(Sp(.03 + rnd() * .02, 6), M.leaf[i % 5], Math.cos(a) * r2, .2 + rnd() * .1, Math.sin(a) * r2, g); }
      mk(Cy(.006, .008, .1, 5), mat.oakDark, 0, .17, 0, g); }
    for (const py of [412, 431]) longRabbit(G(343, py, top, -Math.PI / 2));
    // acrylic case with a white modernist house model inside
    { const g = G(342, 457, top, Math.PI / 2);
      mk(Bx(.5, .02, .22), fig('#2b2b2e'), 0, .01, 0, g); mk(Bx(.5, .2, .22), mat.acrylic, 0, .12, 0, g, false); solid([334, 440, 350, 474], top, top + .22);
      mk(Bx(.24, .06, .13), fig('#fbfbf8'), 0, .1, 0, g); for (const [x, z] of [[-.1, -.05], [.1, -.05], [-.1, .05], [.1, .05]]) mk(Cy(.004, .004, .05, 4), fig('#fbfbf8'), x, .045, z, g);
      mk(Bx(.1, .03, .08), fig('#fbfbf8'), -.04, .145, -.01, g); mk(Bx(.04, .03, .01), fig('#3b8f63'), .15, .035, .06, g); mk(Bx(.03, .02, .02), fig('#e5c23a'), .17, .03, -.06, g); }
    // two small boxes, the blue glass vase with a blue drop plush and an orange plush, a white bird
    item('giftA', 'Mug box', 343, 483, top, 'decor', g => { mk(Bx(.12, .14, .12), fig('#c9bfae'), 0, .07, 0, g); mk(Bx(.1, .1, .01), fig('#7a4a2a'), 0, .07, .062, g); });
    item('giftB', 'Mug box', 337, 494, top, 'decor', g => { mk(Bx(.13, .17, .12), fig('#6e2d2d'), 0, .085, 0, g); });
    { const g = G(344, 508, top);
      mk(Cy(.075, .075, .3, 18), new THREE.MeshStandardMaterial({ color: '#1f2f6e', transparent: true, opacity: .85, roughness: .1 }), 0, .15, 0, g);
      for (let i = 0; i < 8; i++) mk(Sp(.03, 6), fig('#2c3550'), (rnd() - .5) * .08, .03 + i * .03, (rnd() - .5) * .08, g);
      const d = mk(Sp(.09, 14), mat.plush('#4fa3e8'), -.01, .38, .02, g); d.scale.set(1, .85, .8);
      const tip = mk(new THREE.ConeGeometry(.05, .09, 10), mat.plush('#4fa3e8'), -.01, .48, .02, g); tip.rotation.z = .3;
      for (const sx of [-.03, .03]) mk(Sp(.016, 6), fig('#ffffff'), sx, .4, -.065, g); mk(Bx(.05, .015, .01), fig('#c0392b'), 0, .36, -.07, g);
      const o = mk(Sp(.07, 12), mat.plush('#f08c2c'), .05, .36, .07, g); o.scale.set(1, .8, .8);
      mk(Cy(.004, .004, .2, 4), fig('#ffffff'), -.06, .43, -.04, g); mk(Sp(.035, 8), fig('#f4f2ee'), -.07, .55, -.04, g); mk(new THREE.ConeGeometry(.012, .03, 6), fig('#f2b43a'), -.07, .55, -.08, g).rotation.x = -Math.PI / 2; }
    { const g = G(334, 517, top); mk(Sp(.045, 10), fig('#f3f1ec'), 0, .04, 0, g).scale.set(1, .8, 1.2); mk(Sp(.012, 6), fig('#222'), -.03, .06, -.03, g); }
    // the gallery wall
    picture(355, 422, 'w', 1.43, .42, .6, T.art.leaf);
    picture(355, 451, 'w', 1.86, .36, .27, T.art.dark, true);
    picture(355, 452, 'w', 1.3, .4, .52, T.art.tram, true);
    picture(355, 484, 'w', 1.72, .48, .64, T.art.tree);
    picture(355, 486, 'w', 1.17, .43, .31, T.art.still, true);
    picture(355, 528, 'w', 1.45, .8, .8, T.art.people, true);
    // tiny tram models resting on the frame tops
    for (const [py, yy, c] of [[481, 1.34, '#2e7d4f'], [489, 1.34, '#b0473a'], [496, 1.34, '#6b3b2b'], [524, 1.87, '#e9e6de'], [536, 1.87, '#26262a'], [418, 1.75, '#2e7d4f']]) {
      const g = G(353, py, yy, Math.PI / 2); occluder([350, py - 4, 356, py + 4], g); mk(Bx(.1, .06, .03), fig(c), 0, .03, 0, g); mk(Bx(.09, .012, .031), fig('#d8e6ee'), 0, .045, 0, g); mk(Bx(.09, .01, .031), fig('#d8e6ee'), 0, .018, 0, g); }
  }
  // the laundry bag by the hall door (pushable)
  item('laundry', 'Laundry bag', 336, 552, 0, 'push', g => {
    const b = mk(Cy(.15, .17, .46, 14), std({ map: T.bag, roughness: 1 }), 0, .23, 0, g); b.scale.z = .8;
    const f = mk(Cy(.16, .15, .06, 14), fig('#efebe2'), .01, .47, 0, g); f.rotation.z = .15; f.scale.z = .8;
  }, { r: 12, h: .5 });
  // a calendar on the open hall door
  { const leaf = world.walls.find(w => w.r[0] === 302 && w.r[1] === 609);
    if (leaf) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.24, .34), std({ map: T.calendar, roughness: .9 })); p.position.set(.05, 1.52, -L(5) / 2 - .004); p.rotation.y = Math.PI; leaf.g.add(p); } }

  // ================================================= SOUTH: the kitchen run (west to east: fridge, drawers, oven under the hob,
  // a door, the wine cooler, a door, the big steel sink, doors to the hall wall)
  {
    const back = 735, front = 697, E = 354;
    occluder([87, 694, 127, 735], box([87, 695, 127, back], 0, 2.36, mat.white, { round: .006 }), panel(87 + 20, 694.6, 'n', L(40) - .01, 2.34, 1.18, std({ map: T.tallFront, roughness: .45 })));
    solid([87, 695, 127, back], 0, 2.36);
    // base units and black worktop (they fade with what stands on them when they hide a cat)
    const k0 = world.group.children.length;
    box([127, front + 2, E, back], 0, .08, mat.matt);
    box([127, front, E, back], .08, .88, mat.white);
    panel((127 + E) / 2, front - .25, 'n', L(E - 127) - .01, .8, .48, std({ map: T.baseFront, roughness: .4 }));
    boxAt(170, front - 3, .5, .02, .73, .745, mat.steel);   // oven handle with two tea towels
    for (const [x, c, l] of [[164, '#e9e2d2', .34], [176, '#2f7a62', .26]]) { const t = boxAt(x, front - 3.6, .1, .012, .745 - l, .76, std({ map: T.towel, color: c, roughness: 1 })); t.rotation.y = (x - 170) * .02; }
    boxAt(226, front - 3, .012, .02, .25, .75, mat.steel);   // wine cooler handle
    { const gl = boxAt(262, front - 2.6, .1, .02, .5, .7, mat.plush('#9a9aa0')); gl.rotation.z = .1; }   // oven glove on a hook
    box([127, front - 3, E, back], .88, .92, std({ color: '#2a2a2e', roughness: .25 }));
    solid([127, front - 3, E, back], 0, .92);
    const baseMeshes = world.group.children.slice(k0);
    // backsplash of grey subway tiles
    { const t = T.tiles.clone(); t.needsUpdate = true; t.repeat.set(9, 1.6); panel((127 + E) / 2, back - .3, 'n', L(E - 127), .55, 1.195, std({ map: t, roughness: .3 })); }
    // wall cabinets: a narrow cup shelf, white doors, the big open shelf over the sink (white dish, orange pot), the microwave at the corner
    const openBox = (x0, x1, y0, y1, shelves = 1) => {
      box([x0, 714, x1, back], y0, y0 + .02, mat.oakDark); box([x0, 714, x1, back], y1 - .02, y1, mat.oakDark);
      box([x0, 714, x0 + 1, back], y0, y1, mat.matt); box([x1 - 1, 714, x1, back], y0, y1, mat.matt); box([x0, 733, x1, back], y0, y1, mat.oakDark);
      for (let i = 1; i < shelves; i++) box([x0 + 1, 715, x1 - 1, back], y0 + i * (y1 - y0) / shelves, y0 + i * (y1 - y0) / shelves + .015, mat.oakDark);
    };
    const n0 = world.group.children.length;
    openBox(127, 146, 1.45, 2.36, 3);
    for (let i = 0; i < 3; i++) for (let k = 0; k < 2; k++) { const yy = 1.47 + i * .303; cyl(132 + k * 8, 724, .03, .026, yy, yy + .08 + k * .03, fig(['#f3f0e8', '#3d6a8f', '#e9c46a', '#f3f0e8', '#2a2a2e', '#d95b43'][i * 2 + k]), 10); }
    box([146, 714, 248, back], 1.45, 2.36, mat.white); panel(197, 713.7, 'n', L(102) - .01, .9, 1.905, std({ map: T.cabFront, roughness: .45 }));
    boxAt(172, 712, .5, .32, 1.41, 1.45, mat.steel);   // slim cooker hood over the hob
    openBox(248, 312, 1.45, 1.92);
    { const g = G(266, 724, 1.47); const d = mk(Rb(.42, .1, .26, .04), mat.white, 0, .05, 0, g); mk(Rb(.44, .015, .28, .007), mat.white, 0, .105, 0, g); }
    { const g = G(296, 724, 1.47); mk(Cy(.13, .12, .14, 20), std({ color: '#e0632e', roughness: .35 }), 0, .07, 0, g); mk(Cy(.135, .135, .03, 20), std({ color: '#e0632e', roughness: .35 }), 0, .15, 0, g); for (const sx of [-.15, .15]) mk(Bx(.05, .025, .06), std({ color: '#e0632e' }), sx, .12, 0, g); }
    box([248, 714, 312, back], 1.92, 2.36, mat.white); panel(280, 713.7, 'n', L(64) - .01, .43, 2.14, std({ map: T.cabFront2, roughness: .45 }));
    box([312, 714, E, back], 1.45, 2.36, mat.white); panel(333, 713.7, 'n', L(42) - .01, .43, 2.14, std({ map: T.cabFront2, roughness: .45 }));
    boxAt(333, 713, .55, .03, 1.5, 1.85, std({ map: T.micro, roughness: .2 }));
    const kitMeshes = world.group.children.slice(n0);
    solid([127, 714, E, back], 1.45, 2.36);
    const led = boxAt((127 + E) / 2, 716, L(E - 129), .02, 1.43, 1.445, std({ color: '#dfe5ec', emissive: '#cfe0ff', emissiveIntensity: .5 })); led.castShadow = false;
    occluder([127, 712, E, 735], ...kitMeshes, led);
    { const l = new THREE.PointLight('#e6eeff', 1.3, 2.8, 1.6); l.position.set(X(240), 1.32, Z(722)); add(l); world.lights.push(l); }
    const k1 = world.group.children.length;
    // hob with the pressure cooker and a bowl, a water jug, the kettle, a spice box, the old scale, white spice racks on the tiles
    boxAt(170, 716, .58, .5, .92, .924, fig('#0b0b0d'));
    for (const [dx, dy, r] of [[-9, -7, .09], [9, -7, .07], [-9, 7, .07], [9, 7, .09]]) { const m = new THREE.Mesh(new THREE.RingGeometry(r * .82, r, 24), fig('#34343a')); m.rotation.x = -Math.PI / 2; m.position.set(X(170 + dx), .926, Z(716 + dy)); add(m); }
    { const g = G(178, 720, .924); mk(Cy(.15, .15, .24, 18), mat.matt, 0, .12, 0, g); mk(Cy(.14, .15, .08, 18), mat.black, 0, .28, 0, g); mk(Cy(.04, .04, .03, 10), mat.steel, 0, .34, 0, g); mk(Bx(.1, .06, .02), fig('#40c8ff'), 0, .16, -.15, g, false); }
    { const g = G(157, 706, .924); const b = mk(Cy(.11, .07, .06, 16), fig('#f2efe8'), 0, .03, 0, g); }
    { const g = G(196, 712, .92); mk(Cy(.07, .065, .22, 14), std({ color: '#e6f1f6', transparent: true, opacity: .55, roughness: .05 }), 0, .11, 0, g, false); mk(Cy(.06, .06, .14, 12), std({ color: '#bfe1f0', transparent: true, opacity: .5 }), 0, .07, 0, g, false); mk(new THREE.TorusGeometry(.05, .01, 6, 10), mat.white, .08, .13, 0, g).rotation.y = Math.PI / 2; }
    { const g = G(212, 726, .92); mk(Cy(.07, .08, .2, 14), mat.white, 0, .1, 0, g); mk(Cy(.03, .03, .02, 10), mat.matt, 0, .21, 0, g); mk(new THREE.TorusGeometry(.055, .012, 6, 10, Math.PI), mat.matt, -.07, .12, 0, g).rotation.z = Math.PI / 2; }
    { const g = G(244, 724, .92); mk(Bx(.3, .1, .12), std({ color: '#e7e1d6', roughness: .5 }), 0, .05, 0, g); for (const x of [-.1, 0, .1]) mk(Cy(.025, .025, .01, 10), mat.white, x, .07, -.062, g, false).rotation.x = Math.PI / 2; }
    { const g = G(229, 727, .92); mk(Cy(.035, .05, .12, 10), fig('#f2efe6'), 0, .06, 0, g); mk(Cy(.05, .05, .04, 14), fig('#f2efe6'), 0, .14, 0, g); mk(Cy(.04, .04, .01, 14), fig('#f6f3ee'), 0, .162, -.042, g, false).rotation.x = Math.PI / 2; mk(Cy(.07, .06, .02, 14), mat.steel, 0, .19, 0, g); }
    for (const [yy, n] of [[1.02, 3], [1.18, 4], [1.33, 2]]) { boxAt(242, 731.5, .32, .09, yy, yy + .015, mat.white); for (let i = 0; i < n; i++) cyl(236 + i * 4.5, 731, .025, .025, yy + .015, yy + .085, fig(['#f4efe6', '#e8a23a', '#c0392b', '#3d6a8f'][(i + n) % 4]), 10); }
    // the big stainless sink and black gooseneck tap, a soap caddy, the dish rack full of plates, a utensil rail and the paper towels
    boxAt(281, 715, .6, .42, .918, .924, mat.steel); boxAt(281, 715, .54, .36, .923, .925, fig('#4d5055'));
    { const g = G(281, 730, .92); mk(Cy(.016, .02, .34, 8), mat.black, 0, .17, 0, g); const arc = mk(new THREE.TorusGeometry(.08, .012, 6, 12, Math.PI), mat.black, 0, .34, -.08, g); arc.rotation.y = Math.PI / 2; mk(Cy(.014, .014, .1, 6), mat.black, 0, .3, -.16, g); }
    { const g = G(266, 728, .92); mk(Bx(.18, .07, .09), mat.black, 0, .035, 0, g); mk(Cy(.025, .025, .17, 8), fig('#3e9b4f'), -.05, .1, 0, g); mk(Cy(.025, .025, .14, 8), fig('#e9eef0'), .03, .08, 0, g); mk(Bx(.06, .03, .04), fig('#e8d23a'), .06, .09, 0, g); }
    { const g = G(325, 722, .92); mk(Bx(.4, .02, .3), mat.black, 0, .01, 0, g); for (let i = 0; i < 7; i++) { const pl = mk(Cy(.1, .1, .01, 16), mat.white, -.15 + i * .045, .11, -.04, g); pl.rotation.z = Math.PI / 2 - .1; } for (let i = 0; i < 3; i++) mk(Cy(.05, .04, .07, 12), mat.white, .1 + (i % 2) * .06, .045 + i * .03, .08, g); }
    boxAt(322, 733, .55, .015, 1.25, 1.27, mat.steel); for (let i = 0; i < 8; i++) { const u = boxAt(307 + i * 4.5, 731.5, .025, .01, 1.06, 1.25, fig(['#f2f0ea', '#9aa0a6', '#2a2a2e', '#d9d4c8'][i % 4])); u.castShadow = false; }
    { const r = cyl(347, 731, .05, .05, 1.2, 1.42, fig('#fbfaf6'), 12); r.rotation.z = Math.PI / 2; r.position.set(X(346), 1.3, Z(730)); }
    fade([127, 690, E, 735], 1.3, [...baseMeshes, ...world.group.children.slice(k1)]);
    fadeRef.kitchen = world.occluders.at(-1);
    // clutter left on the counter: a teacup and the scissors
    item('teacup', 'Teacup', 222, 711, .92, 'swat', g => { mk(Cy(.05, .035, .06, 14), std({ map: T.cupInk, roughness: .4 }), 0, .03, 0, g); mk(new THREE.TorusGeometry(.022, .007, 6, 10), mat.white, .055, .035, 0, g); mk(Cy(.075, .075, .006, 14), mat.white, 0, .003, 0, g); }, { r: 5 });
    item('scissors', 'Scissors', 252, 707, .92, 'swat', g => { for (const a of [-.25, .25]) { const b = mk(Bx(.012, .006, .12), mat.steel, Math.sin(a) * .02, .004, 0, g); b.rotation.y = a; } for (const sx of [-.025, .025]) mk(new THREE.TorusGeometry(.018, .007, 5, 10), fig('#c0392b'), sx, .005, .07, g).rotation.x = -Math.PI / 2; }, { r: 5 });
  }
  // the corner by the hall door: the pedal bin, the white kitchen rack, a box and the cats' treat jar on the floor
  {
    const n0 = world.group.children.length;
    const g = G(345, 626); mk(Rb(.26, .64, .3, .05), std({ color: '#c9cbce', metalness: .5, roughness: .35 }), 0, .32, 0, g); const hinge = new THREE.Group(); hinge.position.set(.13, .65, 0); g.add(hinge); mk(Rb(.27, .04, .31, .02), fig('#d9dbde'), -.13, 0, 0, hinge); world.bin = { px: 345, py: 626, top: .67, lid: hinge, open: 0 }; mk(Bx(.08, .02, .06), mat.black, -.15, .02, 0, g);
    solid([336, 616, 354, 636], 0, .67);
    const R = [328, 641, 354, 673], rk = mat.white;
    for (const [x, y] of [[R[0] + 1, R[1] + 1], [R[2] - 1, R[1] + 1], [R[2] - 1, R[3] - 1], [R[0] + 1, R[3] - 1]]) boxAt(x, y, .02, .02, 0, 1.26, rk);
    for (const yy of [.02, .28, .55, .82, 1.24]) box(R, yy, yy + .02, rk);
    for (const [y0, y1] of [[.04, .27], [.31, .54]]) { box([R[0] + 1, R[1] + 1, R[2] - 1, R[3] - 1], y0, y1, std({ color: '#eef3f5', transparent: true, opacity: .55, roughness: .2 })); boxAt(R[0] + 1, (R[1] + R[3]) / 2, .01, .4, (y0 + y1) / 2 - .002, (y0 + y1) / 2 + .002, fig('#ffffff')); }
    for (let i = 0; i < 3; i++) cyl(340, 646 + i * 10, .06, .04, .07, .2 - i * .03, fig(['#c98a4a', '#e9e2d4', '#b0473a'][i]), 10);
    for (let i = 0; i < 2; i++) boxAt(341, 650 + i * 13, .25, .17, .57, .7, std({ color: '#f4f0ea', transparent: true, opacity: .8 }));
    { const c = cyl(340, 664, .1, .06, .84, .93, fig('#f3f1ec'), 14); cyl(340, 649, .12, .08, .84, .96, fig('#f3f1ec'), 14); }
    cyl(339, 650, .09, .09, 1.26, 1.46, fig('#f1ede4'), 14); cyl(341, 665, .13, .1, 1.26, 1.32, mat.steel, 16); cyl(341, 665, .12, .09, 1.32, 1.37, mat.steel, 16);
    solid(R, 0, 1.27);
    occluder([326, 614, 356, 676], ...world.group.children.slice(n0));
    boxAt(316, 676, .2, .14, 0, .11, std({ map: T.box, roughness: .8 }));
    item('treatjar', 'Treat jar', 331, 687, 0, 'bowl', g2 => { mk(Cy(.07, .07, .2, 14), std({ color: '#e9f1ee', transparent: true, opacity: .55, roughness: .05 }), 0, .1, 0, g2, false); const f = mk(Cy(.062, .062, .12, 12), fig('#b5793f'), 0, .065, 0, g2); g2.userData.food = f; mk(Cy(.072, .072, .03, 14), mat.matt, 0, .215, 0, g2); }, { full: true });
    // the black tote bag on the hall door handle
    const leaf = world.walls.find(w => w.r[0] === 302 && w.r[1] === 609);
    if (leaf) { const tg = new THREE.Group(); tg.position.set(-.36, 0, L(5) / 2 + .035); leaf.g.add(tg); mk(Rb(.3, .38, .05, .02), mat.black, 0, .62, 0, tg); for (const sx of [-.07, .07]) { const hd = mk(new THREE.TorusGeometry(.07, .008, 5, 10, Math.PI), mat.black, sx, .81, 0, tg); } mk(Bx(.12, .06, .003), fig('#e8e2d4'), 0, .6, .027, tg, false); mk(Rb(.18, .12, .03, .01), fig('#e9b44a'), .05, .82, .01, tg); }
  }

  // ================================================= the white peninsula cabinet (panel doors and glass doors face the kitchen),
  // bar stools on the living side, the dining table against it
  {
    const p0 = world.group.children.length;
    box([88, 600, 211, 632], .04, .9, mat.white); box([90, 602, 209, 630], 0, .04, fig('#bfc3c4'));
    panel(149.5, 632.3, 's', L(123) - .01, .84, .47, std({ map: T.penFront, roughness: .45 }));
    panel(149.5, 599.7, 'n', L(123) - .01, .84, .47, std({ map: T.islandFront, roughness: .5 }));
    panel(211.3, 616, 'e', L(32) - .01, .84, .47, std({ map: T.islandEnd, roughness: .5 }));
    box([87, 593, 215, 637], .9, .95, mat.oak, { round: .008 });
    solid([87, 593, 215, 637], 0, .95);
    const top = .95;
    // dried flowers in a brown vase in the corner, a power strip, the water dispenser, the rice cooker, a steel pot, a diffuser, a tile trivet
    { const g = G(96, 598, top); mk(Cy(.045, .065, .24, 12), std({ color: '#6e5a48', roughness: 1, flatShading: true }), 0, .12, 0, g); for (let i = 0; i < 16; i++) { const a = rnd() * 6.28, t = .2 + rnd() * .35; const st = mk(Cy(.003, .003, .3, 3), fig('#b99a62'), Math.cos(a) * .05, .34, Math.sin(a) * .05, g); st.rotation.set(Math.sin(a) * t, 0, Math.cos(a) * t); mk(Sp(.022 + rnd() * .02, 5), fig(['#caa56c', '#d9bf8c', '#a57a4c', '#e4d2a8'][i % 4]), Math.cos(a) * (.06 + t * .25), .47 + rnd() * .1, Math.sin(a) * (.06 + t * .25), g); } }
    { const g = G(96, 624, top); mk(Bx(.07, .04, .32), fig('#f4f2ee'), 0, .02, 0, g); for (const z of [-.08, 0, .08]) mk(Bx(.045, .04, .04), fig('#ffffff'), 0, .06, z, g); for (let i = 0; i < 2; i++) { const c = mk(new THREE.TorusGeometry(.06, .005, 4, 12), fig(i ? '#1a1a1a' : '#f0f0f0'), .05, .01, -.02 + i * .05, g); c.rotation.x = -Math.PI / 2; } }
    { const g = G(122, 612, top); mk(Rb(.24, .44, .34, .02), mat.white, 0, .22, 0, g); mk(Rb(.1, .34, .3, .02), new THREE.MeshStandardMaterial({ color: '#dfe3ea', transparent: true, opacity: .9, roughness: .1 }), -.08, .24, 0, g); mk(Bx(.16, .015, .12), fig('#9a9ea4'), .02, .008, .19, g); mk(Bx(.04, .03, .01), fig('#59b8e8'), .06, .34, .172, g, false); }
    { const g = G(152, 609, top); mk(Rb(.28, .24, .27, .06), mat.white, 0, .12, 0, g); const d = mk(Sp(.13, 18), fig('#c8cdd2'), 0, .22, 0, g); d.scale.y = .45; mk(Cy(.05, .05, .01, 14), fig('#7a7f86'), 0, .2, .14, g, false).rotation.x = Math.PI / 2; }
    { const g = G(178, 612, top); mk(Cy(.13, .13, .14, 20), mat.steel, 0, .07, 0, g); for (const sx of [-.15, .15]) mk(Bx(.05, .02, .03), mat.steel, sx, .12, 0, g); }
    { const g = G(190, 628, top); mk(Cy(.03, .035, .08, 10), std({ color: '#e8eef0', transparent: true, opacity: .7 }), 0, .04, 0, g); for (let i = 0; i < 5; i++) { const st = mk(Cy(.002, .002, .22, 3), mat.black, Math.cos(i) * .01, .19, Math.sin(i) * .01, g); st.rotation.set(Math.sin(i * 2) * .25, 0, Math.cos(i * 2) * .25); } }
    { const g = G(204, 632, top, -.2); const t = mk(Bx(.18, .18, .015), std({ map: T.trivet, roughness: .8 }), 0, .09, 0, g); t.rotation.x = -.25; }
    item('lid', 'Pan lid', 168, 628, top, 'swat', g => { const l = mk(Sp(.13, 16), mat.matt, 0, 0, 0, g); l.scale.y = .25; mk(Bx(.05, .03, .02), fig('#111'), 0, .04, 0, g); }, { r: 9 });
    item('jug', 'Measuring jug', 142, 628, top, 'swat', g => { mk(Cy(.05, .04, .1, 12), std({ map: T.jug, transparent: true, opacity: .75, roughness: .1 }), 0, .05, 0, g, false); mk(Bx(.012, .07, .03), std({ color: '#f0f4f4', transparent: true, opacity: .7 }), .06, .06, 0, g, false); }, { r: 5 });
    item('bulbs1', 'Light-bulb box', 198, 606, top, 'swat', g => mk(Bx(.08, .17, .06), std({ map: T.bulbBox }), 0, .085, 0, g), { r: 6 });
    item('bulbs2', 'Light-bulb box', 207, 608, top, 'swat', g => mk(Bx(.08, .17, .06), std({ map: T.bulbBox }), 0, .085, 0, g), { r: 6 });
    fade([87, 593, 215, 637], 1.45, world.group.children.slice(p0));
    // bar stools on the living-room side
    for (const px of [128, 174]) stool(px, 579);
    // the dining table: chunky oak legs, two black chairs on the north side, two grey stools on the kitchen side, a wooden step stool at the end
    fades([215, 590, 300, 641], .76, () => {
      box([215, 590, 300, 641], .72, .76, mat.oak, { round: .008 });
      for (const [x, y] of [[220, 595], [295, 595], [295, 636], [220, 636]]) boxAt(x, y, .085, .085, 0, .72, mat.oak);
      box([217, 592, 298, 595], .63, .72, mat.oak); box([217, 636, 298, 639], .63, .72, mat.oak); box([216, 592, 219, 639], .63, .72, mat.oak); box([296, 592, 299, 639], .63, .72, mat.oak);
    });
    const tableFade = world.occluders.at(-1); fadeRef.table = tableFade;
    solid([215, 590, 300, 641], .72, .76);
    for (const px of [238, 277]) diningChair(px, 578, 0);
    for (const px of [236, 275]) greyStool(px, 656);
    stepStool(312, 628, Math.PI / 2);
    // clutter on the dining table
    const tt = .76;
    item('mug', 'Cat mug', 262, 628, tt, 'swat', g => { mk(Cy(.045, .045, .1, 14), mat.matt, 0, .05, 0, g); mk(new THREE.TorusGeometry(.03, .009, 6, 10), mat.matt, .05, .05, 0, g); mk(Bx(.05, .02, .002), fig('#e8c27a'), 0, .07, .046, g, false); }, { r: 5 });
    item('jar', 'Coffee jar', 248, 632, tt, 'swat', g => { mk(Cy(.04, .04, .1, 12), std({ color: '#c8ddd6', transparent: true, opacity: .85, roughness: .15 }), 0, .05, 0, g); mk(Cy(.042, .042, .025, 12), fig('#4a3426'), 0, .112, 0, g); }, { r: 5 });
    item('glasses', 'Glasses', 285, 622, tt, 'swat', g => { for (const sx of [-.035, .035]) { const r = mk(new THREE.TorusGeometry(.028, .004, 5, 14), mat.black, sx, .02, 0, g); r.rotation.x = -1.2; } mk(Bx(.02, .004, .004), mat.black, 0, .03, -.01, g); }, { r: 5 });
    item('thermos', 'Thermos', 272, 608, tt, 'swat', g => { mk(Cy(.04, .04, .22, 14), mat.black, 0, .11, 0, g); mk(Cy(.041, .041, .04, 14), fig('#3a3a3e'), 0, .24, 0, g); }, { r: 5 });
    item('coaster', 'Cork cat coaster', 232, 624, tt, 'swat', g => { const c = mk(Cy(.08, .08, .008, 12), fig('#b88a5a'), 0, .004, 0, g); c.scale.z = .6; for (const sx of [-.04, .04]) mk(new THREE.ConeGeometry(.015, .03, 4), fig('#b88a5a'), .07, .004, sx * .5, g).rotation.z = -Math.PI / 2; }, { r: 6 });
    item('tissues', 'Tissue basket', 241, 604, tt, 'swat', g => { mk(Rb(.16, .1, .12, .015), mat.white, 0, .05, 0, g); const t = mk(Sp(.05, 8), fig('#ffffff'), 0, .12, 0, g); t.scale.set(1.2, .9, .8); }, { r: 7 });
    item('cap', 'Black cap', 224, 598, tt, 'swat', g => { const c = mk(Sp(.08, 12), fig('#1e1e22'), 0, 0, 0, g); c.scale.set(1, .5, 1.1); mk(Rb(.14, .01, .08, .004), fig('#1e1e22'), 0, .005, .1, g); }, { r: 7 });
    item('dish', 'Glass dish', 256, 616, tt, 'swat', g => mk(Rb(.16, .04, .11, .01), std({ color: '#e8f2f2', transparent: true, opacity: .5, roughness: .05 }), 0, .02, 0, g, false), { r: 6 });
    world.items.slice(-8).forEach(it => joinFade(tableFade, it));
  }

  // ================================================= RUBBISH: snack leftovers for the cats to carry to the pedal bin
  {
    const tr = (id, name, px, py, y, build, extra) => item(id, name, px, py, y, 'trash', build, { r: 6, h: .1, ...extra });
    const foam = fig('#fbfaf7'), canMat = t => std({ map: t, metalness: .55, roughness: .3 }), alu = std({ color: '#d4d7da', metalness: .8, roughness: .25 });
    const can = (g, t, lying) => { const c = new THREE.Group(); g.add(c); mk(Cy(.033, .033, .12, 14), canMat(t), 0, 0, 0, c); mk(Cy(.03, .033, .01, 14), alu, 0, .064, 0, c); mk(Cy(.033, .03, .01, 14), alu, 0, -.064, 0, c);
      if (lying) { c.rotation.z = Math.PI / 2; c.rotation.y = .7; c.position.y = .033; } else c.position.y = .065; };
    tr('foodbox', 'Takeaway box', 175, 470, .45, g => {   // a foam clamshell with noodles left in it and chopsticks
      mk(Rb(.17, .055, .14, .012), foam, 0, .028, 0, g); mk(Bx(.15, .012, .12), fig('#e8b04a'), 0, .052, 0, g);
      const lid = mk(Rb(.17, .03, .14, .012), foam, 0, .07, -.09, g); lid.rotation.x = -1.1;
      for (const z of [-.01, .012]) { const c = mk(Bx(.2, .007, .007), fig('#c9a26b'), .02, .066, z, g); c.rotation.y = .3; }
      mk(Bx(.05, .004, .03), fig('#d6432f'), -.04, .06, .03, g, false); }, { r: 8, h: .09 });
    tr('can1', 'Drink can', 262, 540, 0, g => can(g, T.canRed, true), { h: .07 });
    tr('can2', 'Drink can', 107, 440, .572, g => can(g, T.canGreen, false), { h: .13 });
    tr('peel', 'Banana peel', 292, 505, 0, g => {   // careful: running over it is slippery!
      mk(Sp(.03, 10), fig('#f2cf4a'), 0, .015, 0, g).scale.set(1, .5, 1);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .4, f = mk(Rb(.035, .008, .1, .004), fig(i % 2 ? '#f2cf4a' : '#e8c03c'), Math.cos(a) * .05, .006, Math.sin(a) * .05, g); f.rotation.y = -a + Math.PI / 2; mk(Sp(.008, 6), fig('#5a3e1e'), Math.cos(a) * .1, .007, Math.sin(a) * .1, g); }
      mk(Cy(.008, .01, .03, 6), fig('#6b5a2a'), 0, .03, 0, g); }, { h: .03, slippery: true });
    tr('core', 'Apple core', 258, 615, 0, g => {   // under the dining table
      for (const [y, sc] of [[.022, 1], [.088, .9]]) { const b = mk(Sp(.03, 12), fig('#c0392b'), 0, y, 0, g); b.scale.set(sc, .55, sc); }
      mk(Cy(.018, .022, .06, 10), fig('#f3e7c4'), 0, .055, 0, g); mk(Cy(.004, .004, .03, 5), fig('#5a3e1e'), 0, .12, 0, g);
      mk(Sp(.004, 5), fig('#2a1a10'), .015, .06, .01, g, false); mk(Sp(.004, 5), fig('#2a1a10'), -.012, .05, .012, g, false); }, { h: .12 });
    tr('crisps', 'Crisp packet', 214, 494, .5, g => {   // on the sofa, half-eaten
      const b = mk(Rb(.14, .04, .19, .02), std({ map: T.crisps, metalness: .35, roughness: .35 }), 0, .02, 0, g); b.rotation.y = .5;
      for (let i = 0; i < 3; i++) mk(Sp(.016, 6), fig('#f0c25a'), .06 + i * .02, .01, .07 - i * .015, g).scale.y = .3; }, { r: 8, h: .05 });
    tr('paper', 'Paper ball', 285, 440, 0, g => { const p = mk(new THREE.IcosahedronGeometry(.04, 0), std({ color: '#f4f1ea', roughness: 1, flatShading: true }), 0, .04, 0, g); p.scale.set(1, .9, 1.1); p.rotation.set(.4, .8, .2); }, { h: .08 });
    tr('boba', 'Bubble tea cup', 292, 598, .76, g => {   // a finished bubble tea, straw and all
      mk(Cy(.042, .033, .15, 14), std({ color: '#f0ebe0', transparent: true, opacity: .55, roughness: .1 }), 0, .075, 0, g, false);
      mk(Cy(.036, .032, .04, 12), fig('#b88a5e'), 0, .02, 0, g); for (let i = 0; i < 6; i++) mk(Sp(.009, 6), fig('#2a1a14'), Math.cos(i) * .02, .012, Math.sin(i) * .02, g, false);
      const d = mk(Sp(.043, 14), std({ color: '#f6f3ec', transparent: true, opacity: .7, roughness: .1 }), 0, .15, 0, g, false); d.scale.y = .35;
      const st = mk(Cy(.006, .006, .2, 6), fig('#e85d75'), .01, .2, 0, g); st.rotation.z = -.15; }, { h: .2 });
    tr('juice', 'Juice box', 138, 712, .92, g => { mk(Bx(.06, .1, .04), std({ map: T.juice, roughness: .6 }), 0, .05, 0, g); const s2 = mk(Cy(.004, .004, .07, 5), fig('#f4f1ea'), .015, .12, 0, g); s2.rotation.z = .3; }, { h: .13 });
    const tr0 = world.items.length - 9;
    joinFade(coffeeFade, world.items[tr0]); joinFade(sofaFade, world.items[tr0 + 5]); joinFade(tableFade2(), world.items[tr0 + 7]); if (fadeRef.kitchen) joinFade(fadeRef.kitchen, world.items[tr0 + 8]);
  }

  // ================================================= lights (ceiling downlights)
  const down = (px, py, i, d = 4.6) => { const l = new THREE.PointLight('#ffd9a8', i, d, 1.4); l.position.set(X(px), 2.25, Z(py)); add(l); world.lights.push(l); return l; };
  down(165, 440, 1.7); down(290, 470, 1.25); const dl = down(250, 612, 1.5);
  world.pendant = { meshes: [], light: dl };

  // ------------------------------------------------ builders used above
  function picture(px, py, face, yc, w, hh, tex, mount = false) {
    const g = G(px, py, yc, FACE[face]); g.position.x += { e: .02, w: -.02 }[face] || 0;
    const half = w / 2 / S + 2; occluder(face === 'e' || face === 'w' ? [px - 3, py - half, px + 3, py + half] : [px - half, py - 3, px + half, py + 3], g);
    mk(Bx(w + .04, hh + .04, .025), mat.oakPale, 0, 0, 0, g);
    if (mount) mk(new THREE.PlaneGeometry(w, hh), fig('#f4efe4'), 0, 0, .0135, g, false);
    mk(new THREE.PlaneGeometry(w * (mount ? .78 : .98), hh * (mount ? .78 : .98)), std({ map: tex, roughness: .9 }), 0, 0, .014, g, false);
  }
  function curtain(x0, x1, py) {
    const w = L(x1 - x0), geo = new THREE.PlaneGeometry(w, 2.12, 18, 1), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) / w * Math.PI * 7) * .03);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat.sheer); m.position.set(X((x0 + x1) / 2), 1.08, Z(py)); m.castShadow = true; add(m);
    boxAt((x0 + x1) / 2, py, w + .1, .02, 2.16, 2.18, mat.white);
    occluder([x0, py - 4, x1, py + 4], m);
  }
  function ficus(px, py, hh) {
    const g = G(px, py); mk(Cy(.14, .12, .3, 14), fig('#3b3b3f'), 0, .15, 0, g); mk(new THREE.CircleGeometry(.13, 12), M.soil, 0, .295, 0, g).rotation.x = -Math.PI / 2;
    const trunk = mk(Cy(.015, .025, hh - .3, 6), mat.oakDark, 0, .3 + (hh - .3) / 2, 0, g); trunk.rotation.z = .04;
    const leafGeo = new THREE.SphereGeometry(.045, 5, 4);
    for (let i = 0; i < 150; i++) {
      const t = .45 + rnd() * (hh - .45), spread = .08 + Math.sin((t - .3) / (hh - .3) * Math.PI) * .3, a = rnd() * 6.28, r = spread * (.4 + rnd() * .6);
      const l = new THREE.Mesh(leafGeo, M.leaf[(i * 7) % 5]); l.scale.set(1.3, .35, .8); l.position.set(Math.cos(a) * r, t, Math.sin(a) * r); l.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); l.castShadow = true; g.add(l);
    }
    solid([px - 9, py - 9, px + 9, py + 9], 0, 1.8, false);
    occluder([px - 20, py - 20, px + 20, py + 20], g);
  }
  function rabbit(g, s, m) {
    const b = mk(Sp(.07 * s, 12), m, 0, .07 * s, 0, g); b.scale.set(.9, 1.1, 1.2);
    mk(Sp(.05 * s, 12), m, 0, .17 * s, .05 * s, g);
    for (const sx of [-.022, .022]) { const e = mk(Cy(.014 * s, .018 * s, .12 * s, 8), m, sx * s, .26 * s, .04 * s, g); e.rotation.x = -.15; e.rotation.z = sx * 3; }
    for (const sx of [-.02, .02]) mk(Sp(.006 * s, 5), fig('#7ab0d8'), sx * s, .18 * s, .095 * s, g, false);
  }
  function catFig(g, m) {
    const b = mk(Cy(.025, .035, .1, 10), m, 0, .05, 0, g); mk(Sp(.028, 10), m, 0, .12, 0, g);
    for (const sx of [-.016, .016]) mk(new THREE.ConeGeometry(.01, .025, 4), m, sx, .15, 0, g);
    const t = mk(Cy(.006, .006, .08, 4), m, 0, .04, -.03, g); t.rotation.x = .9;
  }
  function frog(g) {
    const gr = mat.plush('#86b84a');
    const b = mk(Sp(.08, 14), gr, 0, .07, 0, g); b.scale.set(1.25, .85, 1);
    for (const sx of [-.045, .045]) { mk(Sp(.03, 10), gr, sx, .135, .03, g); mk(Sp(.012, 6), fig('#1a1a1a'), sx, .145, .057, g, false); }
    mk(Bx(.07, .008, .01), fig('#3b5a26'), 0, .09, .078, g, false);
    const hp = mk(new THREE.TorusGeometry(.085, .012, 6, 16, Math.PI), fig('#2b2b2e'), 0, .11, -.01, g); hp.rotation.y = Math.PI / 2;
    for (const sx of [-.09, .09]) mk(Cy(.03, .03, .025, 12), fig('#9aa0a6'), sx, .1, 0, g).rotation.z = Math.PI / 2;
    for (const sx of [-.07, .07]) mk(Sp(.03, 8), gr, sx, .02, .06, g).scale.set(1, .6, 1.4);
  }
  function longRabbit(g) {
    const d = fig('#4a4a50'), w = fig('#f2efe8');
    mk(Cy(.03, .04, .13, 10), w, 0, .065, 0, g); mk(Sp(.035, 10), d, 0, .16, 0, g);
    for (const sx of [-.015, .015]) mk(Cy(.008, .012, .11, 6), d, sx, .24, 0, g);
    const sc = mk(new THREE.TorusGeometry(.03, .01, 6, 12), fig('#c0392b'), 0, .13, 0, g); sc.rotation.x = Math.PI / 2;
    mk(Bx(.015, .07, .01), fig('#c0392b'), .02, .09, .035, g);
  }
  function teddy(g) {
    const c = mat.plush('#d7b48a');
    const b = mk(Sp(.09, 12), c, 0, .08, 0, g); b.scale.set(1, 1.1, .9);
    mk(Sp(.07, 12), c, .01, .2, 0, g); for (const sz of [-.05, .05]) mk(Sp(.025, 8), c, .01, .26, sz, g);
    mk(Sp(.028, 8), fig('#e9d3b4'), -.055, .19, 0, g); mk(Sp(.01, 5), fig('#2a1d14'), -.08, .2, 0, g, false);
    for (const sz of [-.07, .07]) mk(Sp(.03, 8), c, -.04, .03, sz, g).scale.set(1.6, .8, .9);
    g.rotation.z = -.35;
  }
  function stool(px, py) {
    const g = G(px, py, 0, 0);
    for (const [x, z] of [[-.15, -.15], [.15, -.15], [.15, .15], [-.15, .15]]) { const l = mk(Cy(.014, .018, .68, 6), mat.oakPale, x * .86, .33, z * .86, g); l.rotation.set(z * .5, 0, -x * .5); }
    for (const z of [-.13, .13]) mk(Bx(.28, .02, .02), mat.oakPale, 0, .25, z, g);
    mk(Rb(.38, .05, .36, .02), mat.cream, 0, .66, 0, g);
    const b = mk(Rb(.36, .2, .04, .02), mat.cream, 0, .8, -.17, g); b.rotation.x = -.15;
    solid([px - 11, py - 11, px + 11, py + 11], .63, .685); solid([px - 12, py - 14, px + 12, py - 10], .685, .9, false);
  }
  function diningChair(px, py, rot) {
    const g = G(px, py, 0, rot);
    for (const [x, z] of [[-.19, -.19], [.19, -.19], [.19, .19], [-.19, .19]]) mk(Cy(.01, .01, .45, 6), mat.black, x, .225, z, g);
    mk(Bx(.42, .02, .42), mat.black, 0, .44, 0, g); mk(Rb(.44, .06, .43, .025), mat.greySeat, 0, .48, 0, g);
    for (const x of [-.19, .19]) mk(Cy(.01, .01, .38, 6), mat.black, x, .66, -.2, g);
    const b = mk(Rb(.44, .14, .03, .012), mat.oak, 0, .8, -.21, g); b.rotation.x = -.1;
    solid([px - 14, py - 14, px + 14, py + 14], .45, .51); solid([px - 14, py - 16, px + 14, py - 12], .51, .88, false);
  }
  function greyStool(px, py) {
    const g = G(px, py), gm = std({ color: '#c9c8c2', roughness: .6 });
    for (const [x, z] of [[-.13, -.13], [.13, -.13], [.13, .13], [-.13, .13]]) { const l = mk(Cy(.014, .014, .45, 8), gm, x, .225, z, g); l.rotation.set(z * .15, 0, -x * .15); }
    mk(Cy(.17, .17, .035, 20), gm, 0, .455, 0, g); mk(Cy(.16, .16, .01, 20), std({ color: '#d4d3cd', roughness: .5 }), 0, .476, 0, g);
    solid([px - 11, py - 11, px + 11, py + 11], .44, .48);
  }
  function stepStool(px, py, rot) {
    const g = G(px, py, 0, rot), w = mat.oakPale;
    for (const sx of [-.15, .15]) { const a = mk(Bx(.03, .62, .04), w, sx, .31, -.12, g); a.rotation.x = -.12; const b2 = mk(Bx(.03, .62, .04), w, sx, .31, .12, g); b2.rotation.x = .12; }
    mk(Rb(.36, .03, .3, .01), w, 0, .61, 0, g); mk(Bx(.3, .025, .1), w, 0, .3, .14, g);
    solid([px - 12, py - 12, px + 12, py + 12], .58, .63);
  }
  function woodChair(px, py, rot) {
    const g = G(px, py, 0, rot);
    for (const [x, z] of [[-.18, -.18], [.18, -.18], [.18, .18], [-.18, .18]]) mk(Bx(.035, .45, .035), mat.oakPale, x, .225, z, g);
    mk(Rb(.42, .04, .42, .015), mat.oakPale, 0, .46, 0, g);
    for (const x of [-.18, .18]) mk(Bx(.035, .4, .035), mat.oakPale, x, .66, -.19, g);
    mk(Rb(.4, .1, .025, .01), mat.oakPale, 0, .82, -.19, g);
    solid([px - 14, py - 14, px + 14, py + 14], .44, .48); solid([px - 14, py + 11, px + 14, py + 15], .48, .88, false);
  }
}

// ---------------------------------------------------------------- textures for this room
function textures(canvasTex, noise, rnd) {
  const T = {};
  const grainRows = (g, w, h, base, a, b, p = .35) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y++) if (rnd() < p) { g.fillStyle = rnd() < .5 ? a : b; g.fillRect(0, y, w, 1); } };
  T.oak = canvasTex(32, 32, (g, w, h) => { grainRows(g, w, h, '#d8b07a', '#cba26c', '#e2bd8a'); for (let i = 0; i < 10; i++) { g.fillStyle = '#bf9461'; g.fillRect(rnd() * w | 0, rnd() * h | 0, 3 + rnd() * 8 | 0, 1); } });
  T.oakDoor = canvasTex(32, 24, (g, w, h) => { grainRows(g, w, h, '#d8b07a', '#cba26c', '#e2bd8a'); g.fillStyle = '#9c7448'; g.fillRect(0, 0, w, 1); g.fillRect(0, h - 1, w, 1); g.fillRect(0, 0, 1, h); g.fillRect(w - 1, 0, 1, h); });
  T.rings = canvasTex(24, 24, (g, w, h) => { g.fillStyle = '#d8ad74'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b98a52'; for (let r = 2; r < 12; r += 2.2) { g.beginPath(); g.arc(12 + rnd(), 12 + rnd(), r, 0, 7); g.stroke(); } g.fillStyle = '#8a5e34'; g.fillRect(11, 11, 2, 2); });
  T.velvet = canvasTex(32, 32, (g, w, h) => { g.fillStyle = '#24335f'; g.fillRect(0, 0, w, h); noise(g, w, h, ['#2b3c6e', '#1e2a50', '#2f4278', '#223058'], 600); });
  T.boucle = canvasTex(32, 32, (g, w, h) => { g.fillStyle = '#dcb7ad'; g.fillRect(0, 0, w, h); noise(g, w, h, ['#cfa79c', '#e6c6be', '#f1d8d1', '#c99d92'], 700); });
  T.mustard = canvasTex(32, 32, (g, w, h) => { g.fillStyle = '#d4a12e'; g.fillRect(0, 0, w, h); noise(g, w, h, ['#c8951f', '#e0b043', '#bb8a1c'], 500); });
  T.marble = canvasTex(64, 64, (g, w, h) => {
    g.fillStyle = '#f2f0ec'; g.fillRect(0, 0, w, h); noise(g, w, h, ['#e9e7e3', '#f8f7f4', '#e4e2de'], 700);
    for (let k = 0; k < 9; k++) { let x = rnd() * w, y = rnd() * h, a = rnd() * 6.28; g.fillStyle = k % 3 ? '#9b9ba2' : '#4a4a52'; for (let i = 0; i < 40; i++) { g.fillRect(x | 0, y | 0, 1, 1); a += (rnd() - .5) * .9; x = (x + Math.cos(a) + w) % w; y = (y + Math.sin(a) + h) % h; } }
  });
  // the Beni Ourain rug: shaggy cream with irregular black diamond lines
  T.beni = canvasTex(96, 140, (g, w, h) => {
    g.fillStyle = '#eee8db'; g.fillRect(0, 0, w, h); noise(g, w, h, ['#e3dccb', '#f7f3ea', '#e8e0cf', '#dbd2bf', '#fbf8f1'], 5200);
    const ink = (x, y) => { g.fillStyle = rnd() < .8 ? '#2b2a2e' : '#55534f'; g.fillRect(x | 0, y | 0, 2, 1); };
    const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (rnd() > .08) ink(x0 + (x1 - x0) * i / n + (rnd() - .5) * 1.4, y0 + (y1 - y0) * i / n); };
    for (let cy = 4; cy < h; cy += 44) for (let cx = 0; cx <= w; cx += 48) { line(cx, cy, cx + 24, cy + 22); line(cx + 24, cy + 22, cx, cy + 44); line(cx, cy + 44, cx - 24, cy + 22); line(cx - 24, cy + 22, cx, cy); }
    for (let cy = 26; cy < h; cy += 44) for (let cx = 24; cx < w; cx += 48) { line(cx - 6, cy + 4, cx, cy - 4); line(cx, cy - 4, cx + 6, cy + 4); line(cx - 6, cy + 4, cx + 6, cy + 4); }
    for (let i = 0; i < 26; i++) { const x = 2 + rnd() * (w - 4), y = 2 + rnd() * (h - 4); ink(x, y); ink(x + 2, y + 2); ink(x - 2, y + 2); }
    noise(g, w, h, ['#efe9dc', '#e6dfcf'], 900);
  });
  T.tiles = canvasTex(32, 16, (g, w, h) => { g.fillStyle = '#b8bcc1'; g.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let c = -1; c < 4; c++) { const x = c * 8 + (r % 2) * 4, col = ['#8b929a', '#939aa2', '#878e96'][(r + c + 3) % 3]; g.fillStyle = col; g.fillRect(x + 1, r * 4 + 1, 7, 3); g.fillStyle = '#a6adb4'; g.fillRect(x + 1, r * 4 + 1, 7, 1); } });
  const fronts = (W, H, base, line, cols, rows = 1, extra) => canvasTex(W, H, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.fillStyle = line; for (let i = 1; i < cols; i++) g.fillRect(Math.round(i * w / cols), 0, 1, h); for (let i = 1; i < rows; i++) g.fillRect(0, Math.round(i * h / rows), w, 1); if (extra) extra(g, w, h); });
  T.cabFront2 = fronts(32, 14, '#f5f3ee', '#cfcbc3', 2);
  // base units seen from the kitchen, plan x 127..354 at 2 plan px per texel; black edges like the real handleless doors
  T.baseFront = canvasTex(114, 28, (g, w, h) => {
    g.fillStyle = '#f5f3ee'; g.fillRect(0, 0, w, h);
    const X0 = 127, px = x => Math.round((x - X0) / 2), edge = '#2a2a2e';
    g.fillStyle = edge; g.fillRect(0, 0, w, 1);
    for (const x of [150, 190, 214, 237, 260, 280, 300, 327]) g.fillRect(px(x), 0, 1, h);
    for (const y of [9, 18]) g.fillRect(0, y, px(150), 1);
    g.fillStyle = '#18181c'; g.fillRect(px(151), 2, px(189) - px(151), h - 5); g.fillStyle = '#2f3036'; g.fillRect(px(152), 8, px(188) - px(152), h - 12);
    g.fillStyle = '#b6bbc0'; g.fillRect(px(152), 3, px(188) - px(152), 3); g.fillStyle = '#e8eef2'; g.fillRect(px(166), 4, 4, 1);
    g.fillStyle = '#1c1c20'; g.fillRect(px(215), 4, px(236) - px(215), h - 6); g.fillStyle = '#3a3530'; for (let y = 8; y < h - 4; y += 5) g.fillRect(px(216), y, px(235) - px(216), 1);
    g.fillStyle = '#c9c6bf'; g.fillRect(0, h - 1, w, 1);
  });
  T.towel = canvasTex(8, 16, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); noise(g, w, h, ['#e8e8e8', '#f6f6f6'], 40); g.fillStyle = '#d8d8d8'; g.fillRect(0, h - 2, w, 1); });
  T.cupInk = canvasTex(32, 8, (g, w, h) => { g.fillStyle = '#f6f2e8'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a3a4a'; for (let i = 0; i < 10; i++) g.fillRect(rnd() * w | 0, 2 + rnd() * 4 | 0, 2 + rnd() * 3 | 0, 1); });
  T.box = canvasTex(16, 12, (g, w, h) => { g.fillStyle = '#f1ede6'; g.fillRect(0, 0, w, h); g.fillStyle = '#c0392b'; g.fillRect(0, 0, w, 3); g.fillStyle = '#8a8a8a'; g.fillRect(3, 6, 9, 1); g.fillRect(3, 8, 6, 1); });
  T.trivet = canvasTex(12, 12, (g, w, h) => { g.fillStyle = '#b88a5a'; g.fillRect(0, 0, w, h); for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.fillStyle = (x + y) % 2 ? '#2f5d8a' : '#d94f3a'; g.fillRect(2 + x * 4, 2 + y * 4, 4, 4); g.fillStyle = '#f2efe6'; g.fillRect(3 + x * 4, 3 + y * 4, 2, 2); } });
  T.jug = canvasTex(16, 16, (g, w, h) => { g.fillStyle = '#eef4f4'; g.fillRect(0, 0, w, h); g.fillStyle = '#d0392b'; for (let y = 3; y < 14; y += 3) g.fillRect(2, y, 4, 1); });
  // the peninsula cabinet from the kitchen side: two panel doors with rounded insets and two glass doors with shelves, brass hinges
  T.penFront = canvasTex(124, 34, (g, w, h) => {
    g.fillStyle = '#f4f2ec'; g.fillRect(0, 0, w, h);
    const door = (x, dw, glass) => {
      g.fillStyle = '#d9d6ce'; g.fillRect(x, 1, 1, h - 2); g.fillRect(x + dw - 1, 1, 1, h - 2);
      if (glass) { g.fillStyle = '#c9d6d8'; g.fillRect(x + 3, 3, dw - 6, h - 6); g.fillStyle = '#f6f4ee'; g.fillRect(x + 3, 13, dw - 6, 1); g.fillRect(x + 3, 23, dw - 6, 1);
        for (let i = 0; i < 4; i++) { g.fillStyle = ['#d98a4a', '#f2efe6', '#b0473a', '#e8c46a'][i]; g.fillRect(x + 5 + i * 6, 17, 4, 6); g.fillRect(x + 6 + i * 5, 27, 3, 4); } g.fillStyle = '#e9eef0'; g.fillRect(x + 5, 6, dw - 10, 5); }
      else { g.fillStyle = '#e3e0d8'; g.beginPath(); g.roundRect(x + 4, 4, dw - 8, h - 8, 4); g.fill(); g.fillStyle = '#f7f5f0'; g.beginPath(); g.roundRect(x + 5, 5, dw - 10, h - 10, 3); g.fill(); }
      g.fillStyle = '#b08a48'; g.fillRect(x + 1, 6, 1, 3); g.fillRect(x + 1, h - 9, 1, 3);
    };
    door(0, 31, false); door(31, 31, false); door(62, 31, true); door(93, 31, true);
    g.fillStyle = '#5a4a3a'; g.fillRect(28, 17, 2, 2); g.fillRect(65, 17, 2, 2); g.fillRect(96, 17, 2, 2);
  });
  T.islandEnd = fronts(16, 34, '#f4f2ec', '#d9d6ce', 1, 1, (g, w, h) => { g.fillStyle = '#e3e0d8'; g.fillRect(3, 3, w - 6, h - 6); g.fillStyle = '#f7f5f0'; g.fillRect(4, 4, w - 8, h - 8); });
  T.cabFront = fronts(96, 24, '#f5f3ee', '#cfcbc3', 8);
  T.islandFront = fronts(62, 26, '#f3f1ec', '#d2cec6', 4, 1, (g, w) => { g.fillStyle = '#9b978f'; g.fillRect(0, 2, w, 1); });
  T.tallFront = fronts(20, 72, '#f5f3ee', '#cfcbc3', 1, 1, (g, w, h) => { g.fillRect(0, 31, w, 1); g.fillStyle = '#2a2a2e'; g.fillRect(w - 2, 0, 1, h); });
  T.oven = canvasTex(24, 24, (g, w, h) => { g.fillStyle = '#16161a'; g.fillRect(0, 0, w, h); g.fillStyle = '#2b2c31'; g.fillRect(2, 7, w - 4, h - 9); g.fillStyle = '#3c3e45'; g.fillRect(3, 8, w - 6, 2); g.fillStyle = '#9aa0a6'; g.fillRect(2, 2, 3, 3); g.fillRect(w - 5, 2, 3, 3); g.fillStyle = '#e6eef2'; g.fillRect(9, 2, 6, 2); });
  T.micro = canvasTex(24, 16, (g, w, h) => { g.fillStyle = '#1b1b1f'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a3c43'; g.fillRect(2, 2, 15, 12); g.fillStyle = '#c9cdd1'; g.fillRect(18, 2, 4, 12); g.fillStyle = '#5ed8ff'; g.fillRect(19, 3, 2, 1); });
  T.sideFront = canvasTex(84, 26, (g, w, h) => {
    g.fillStyle = '#d9dad4'; g.fillRect(0, 0, w, h);
    const pane = (x, y, pw, ph, knob) => { g.fillStyle = '#c4c5bf'; g.fillRect(x, y, pw, ph); g.fillStyle = '#e4e5df'; g.fillRect(x + 1, y + 1, pw - 2, ph - 2); g.fillStyle = '#cfd0ca'; g.fillRect(x + 3, y + 3, pw - 6, ph - 6); g.fillStyle = '#e8e9e3'; g.fillRect(x + 4, y + 4, pw - 8, ph - 8); if (knob) { g.fillStyle = '#c89a62'; g.fillRect(knob[0], knob[1], 2, 2); } };
    pane(1, 1, 18, 24, [16, 12]); pane(19, 1, 18, 24, [20, 12]);
    for (let c = 0; c < 2; c++) for (let r = 0; r < 3; r++) pane(38 + c * 23, 1 + r * 8, 23, 8, [38 + c * 23 + 10, 4 + r * 8]);
  });
  T.throw = canvasTex(32, 32, (g, w, h) => { g.fillStyle = '#22336a'; g.fillRect(0, 0, w, h); noise(g, w, h, ['#2a3d7a', '#1b2a58'], 300); g.fillStyle = '#f2efe6'; g.fillRect(0, 4, w, 2); g.fillRect(0, 26, w, 2); g.fillRect(24, 0, 2, h); });
  T.cow = canvasTex(32, 32, (g, w, h) => { g.fillStyle = '#ece6d8'; g.fillRect(0, 0, w, h); g.fillStyle = '#26252a'; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 5, 2 + rnd() * 4, rnd() * 3, 0, 7); g.fill(); } g.fillStyle = '#8a8378'; g.fillRect(0, 0, w, 2); g.fillRect(0, h - 2, w, 2); });
  T.patCushion = canvasTex(16, 16, (g, w, h) => { g.fillStyle = '#f3efe4'; g.fillRect(0, 0, w, h); g.fillStyle = '#d64a3a'; g.fillRect(0, 0, 8, 16); g.fillStyle = '#e6b23a'; g.fillRect(8, 8, 8, 8); g.fillStyle = '#2a2a2e'; g.fillRect(8, 7, 8, 1); });
  T.bag = canvasTex(32, 32, (g, w, h) => { g.fillStyle = '#efebe2'; g.fillRect(0, 0, w, h); noise(g, w, h, ['#e4dfd4', '#f6f3ec'], 200); g.fillStyle = '#4a4a50'; for (let i = 0; i < 4; i++) g.fillRect(6 + i, 8 + i * 5, 10, 3); });
  T.bulbBox = canvasTex(8, 16, (g, w, h) => { g.fillStyle = '#7b4aa8'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2f0f4'; g.fillRect(0, 9, w, 5); g.fillStyle = '#e94b8a'; g.fillRect(1, 2, 3, 3); g.fillStyle = '#ffd75e'; g.fillRect(4, 10, 3, 3); });
  T.calendar = canvasTex(16, 24, (g, w, h) => { g.fillStyle = '#fbfaf5'; g.fillRect(0, 0, w, h); g.fillStyle = '#c9b48f'; g.fillRect(1, 1, 14, 9); g.fillStyle = '#7a8a6a'; g.fillRect(3, 5, 10, 4); g.fillStyle = '#c0392b'; g.fillRect(1, 11, 14, 2); g.fillStyle = '#b5b1a8'; for (let y = 14; y < 23; y += 2) for (let x = 1; x < 15; x += 2) g.fillRect(x, y, 1, 1); });
  // the prints of the gallery wall (pixel interpretations)
  T.art = {
    leaf: canvasTex(20, 28, (g, w, h) => {
      g.fillStyle = '#efe6d6'; g.fillRect(0, 0, w, h); g.fillStyle = '#e7a33e'; g.beginPath(); g.arc(13, 9, 3.5, 0, 7); g.fill();
      g.fillStyle = '#48484c'; for (const [x, y, rx, ry, a] of [[10, 18, 1.6, 5, 0], [7, 16, 1.5, 4.5, -.5], [13, 16, 1.5, 4.5, .5], [5, 19, 1.3, 3.5, -1], [15, 19, 1.3, 3.5, 1], [8, 12, 1.2, 3, -.3], [12, 12, 1.2, 3, .3]]) { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); }
      g.fillStyle = '#9b958a'; g.fillRect(6, 2, 8, 1); g.fillRect(5, 25, 10, 1);
    }),
    dark: canvasTex(24, 18, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#1f2124'); gr.addColorStop(1, '#4a4c50'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#d9dad4'; for (const x of [8, 14]) { g.fillRect(x, 5, 3, 3); g.fillStyle = '#76787c'; g.fillRect(x, 8, 3, 6); g.fillStyle = '#d9dad4'; } }),
    tram: canvasTex(20, 26, (g, w, h) => { g.fillStyle = '#f7f6f2'; g.fillRect(0, 0, w, h); g.fillStyle = '#b9bab8'; for (let x = 6; x < 16; x += 2) g.fillRect(x, 1, 1, 16 - (x % 3)); for (let y = 2; y < 17; y += 2) g.fillRect(6, y, 10, 1); g.fillStyle = '#2e7d4f'; g.fillRect(9, 16, 7, 7); g.fillStyle = '#cfe2d6'; g.fillRect(10, 17, 5, 1); g.fillRect(10, 20, 5, 1); g.fillStyle = '#555'; g.fillRect(8, 23, 9, 1); }),
    tree: canvasTex(24, 32, (g, w, h) => {
      g.fillStyle = '#f1ebdf'; g.fillRect(0, 0, w, h); g.fillStyle = '#2b2a2e';
      const br = (x, y, a, len, d) => { for (let i = 0; i < len; i++) { x += Math.cos(a); y += Math.sin(a); g.fillRect(x | 0, y | 0, 1, 1); } if (d > 0) { br(x, y, a - .5 - rnd() * .3, len * .7, d - 1); br(x, y, a + .5 + rnd() * .3, len * .7, d - 1); } else { g.fillRect(x | 0, y | 0, 2, 1); } };
      br(12, 22, -Math.PI / 2, 5, 4); g.fillRect(11, 22, 3, 1);
      g.fillStyle = '#4b4a4e'; g.fillRect(5, 25, 14, 1); g.fillStyle = '#8d8a84'; g.fillRect(8, 27, 8, 1); g.fillRect(9, 29, 6, 1);
    }),
    still: canvasTex(28, 20, (g, w, h) => { g.fillStyle = '#5db1db'; g.fillRect(0, 0, w, 12); g.fillStyle = '#ecdfc2'; g.fillRect(0, 12, w, 8); g.fillStyle = '#2f5a3a'; g.fillRect(4, 6, 2, 8); g.fillStyle = '#f5f2ea'; g.fillRect(9, 7, 2, 7); g.fillRect(13, 8, 2, 6); g.fillStyle = '#3a2a24'; g.fillRect(22, 6, 2, 8); g.fillStyle = '#ffffff'; g.fillRect(10, 15, 7, 2); g.fillStyle = '#b8473d'; g.fillRect(19, 12, 2, 2); g.fillStyle = '#6a8a4a'; g.fillRect(6, 3, 5, 1); }),
    people: canvasTex(48, 48, (g, w, h) => { g.fillStyle = '#e9dca6'; g.fillRect(0, 0, w, h); const cols = ['#3b3b40', '#5a4a3a', '#2f4a6b', '#8a3a32', '#6b6b70', '#2a2a2e', '#9a7a5a', '#4a6a5a', '#b0a090']; for (let r = 0; r < 8; r++) for (let c = 0; c < 13; c++) { const x = 2 + c * 3.5, y = 3 + r * 5.6; g.fillStyle = '#e6c4a0'; g.fillRect(x | 0, y | 0, 1, 1); g.fillStyle = cols[(rnd() * cols.length) | 0]; g.fillRect(x | 0, (y + 1) | 0, 2, 3); } }),
    cafe: canvasTex(18, 22, (g, w, h) => { g.fillStyle = '#f7f5f0'; g.fillRect(0, 0, w, h); g.fillStyle = '#4fb3dc'; g.fillRect(0, 12, w, 10); g.fillStyle = '#ffffff'; g.fillRect(2, 8, 7, 5); g.fillStyle = '#5a3a26'; g.fillRect(3, 9, 5, 1); g.fillStyle = '#e8c43a'; g.fillRect(10, 15, 4, 3); g.fillStyle = '#5e9a4a'; g.fillRect(12, 14, 4, 2); }),
    birds: canvasTex(16, 16, (g, w, h) => { g.fillStyle = '#f4f3ef'; g.fillRect(0, 0, w, h); g.fillStyle = '#8f9096'; g.fillRect(4, 4, 4, 11); g.fillStyle = '#2a2a2e'; for (const [x, y] of [[10, 4], [12, 7], [9, 9], [13, 11], [11, 13]]) g.fillRect(x, y, 2, 1); }),
  };
  // rubbish labels
  const canLabel = (base, band, dot) => (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.fillStyle = band; g.fillRect(0, h * .55, w, h * .14); g.fillStyle = dot; for (let x = 2; x < w; x += 8) { g.beginPath(); g.arc(x, h * .3, 2.5, 0, 7); g.fill(); } };
  T.canRed = canvasTex(32, 24, canLabel('#d63a33', '#f6f1e8', '#ffffff'));
  T.canGreen = canvasTex(32, 24, canLabel('#3f9a5a', '#f4e04d', '#e8f5e9'));
  T.crisps = canvasTex(24, 32, (g, w, h) => { g.fillStyle = '#e9812f'; g.fillRect(0, 0, w, h); g.fillStyle = '#f9d35b'; g.beginPath(); g.arc(12, 16, 7, 0, 7); g.fill(); g.fillStyle = '#c94a26'; g.fillRect(0, 0, w, 4); g.fillRect(0, h - 4, w, 4); g.fillStyle = '#ffffff'; g.fillRect(5, 26, 14, 2); });
  T.juice = canvasTex(12, 20, (g, w, h) => { g.fillStyle = '#f6d34a'; g.fillRect(0, 0, w, h); g.fillStyle = '#5cae4a'; g.fillRect(0, 0, w, 4); g.fillStyle = '#f08a2c'; g.beginPath(); g.arc(6, 12, 3.5, 0, 7); g.fill(); });
  return T;
}
