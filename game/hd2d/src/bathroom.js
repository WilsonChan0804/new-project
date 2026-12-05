// The bathroom, from the photos. In from the hall door (west wall):
//  north: the bath in a tiled alcove (white subway tiles, dark grout) behind a tiled end wall; a black
//         curtain rail along the front, a yellow-and-grey dotted curtain pulled to the west end and a
//         black-framed glass screen at the shower (east) end; inside: a shelf of pump bottles, a black
//         wire caddy with a jar and a sock, a folded bath mat over the end, the sebamed bottle on the rim
//  NW corner: a white four-tier shelf of cleaning things with the diatomite mat board leaning on it,
//         a blue and white striped rug in front of the bath, the grey laundry basket with a slotted lid
//  east: the white fitted unit: a rectangular basin, then the WC (round chrome flush button), mugs,
//         a little shelf riser with baskets, a wooden-lidded box and a money tree; tiles to the ceiling,
//         a thin black mirror with a black shelf (diffuser, dried grass, a digital frame)
//  south: the toilet brush, the roll holder, a black towel radiator with blue star towels, and the
//         white kids' step stool. Plain white walls with a dark skirting, dark slate floor.
// Plan: x 628..757, y 303..447. 66 px = 1 m. North is up (small y).
import * as THREE from 'three';
import { RoundedBoxGeometry as RB } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function buildBathroom(h) {
  const { X, Z, add, box, boxAt, cyl, solid, fade, fades, std, canvasTex, shadowy, world, WALL_H } = h;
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
  let seed = 41; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const S = 1 / 66;

  // ================================================================ materials
  const subway = canvasTex(128, 128, (g, w, hh) => {   // 0.6 m square: white 15 x 7.5 cm tiles, dark grout
    g.fillStyle = '#55565a'; g.fillRect(0, 0, w, hh);
    for (let r = 0; r < 8; r++) for (let c = -1; c < 4; c++) {
      const x = c * 32 + (r % 2) * 16 + 1, y = r * 16 + 1;
      const gr = g.createLinearGradient(x, y, x, y + 14); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.6, ['#f3f3ef', '#f6f5f1', '#efefeb'][rnd() * 3 | 0]); gr.addColorStop(1, '#e2e2de');
      g.fillStyle = gr; g.beginPath(); g.roundRect(x, y, 30, 14, 2); g.fill();
    }
  }, false);
  const tile = std({ map: subway, roughness: .22, metalness: .02 });
  const white = std({ color: '#f6f6f3', roughness: .35 }), ceramic = std({ color: '#fbfbf9', roughness: .12 });
  const black = fig('#1b1b1e'), chrome = std({ color: '#e4e8ec', metalness: 1, roughness: .12 });
  const glass = std({ color: '#dff0f4', transparent: true, opacity: .18, roughness: .05, metalness: .1 }); glass.depthWrite = false;
  const mirrorMat = std({ color: '#d8e4ea', metalness: .95, roughness: .04 });
  // a box whose tiles keep their size (UVs in metres, like the walls)
  const tileBox = (r, y0, y1, mat = tile) => {
    const w = (r[2] - r[0]) * S, d = (r[3] - r[1]) * S, hh = y1 - y0, geo = Bx(w, hh, d);
    const pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const ny = Math.abs(nor.getY(i)), u = Math.abs(nor.getX(i)) > .5 ? pos.getZ(i) : pos.getX(i);
      uv.setXY(i, ny > .5 ? pos.getX(i) / .6 : u / .6, ny > .5 ? pos.getZ(i) / .6 : (pos.getY(i) + hh / 2 + y0) / .6);
    }
    const m = new THREE.Mesh(geo, mat); m.position.set(X((r[0] + r[2]) / 2), (y0 + y1) / 2, Z((r[1] + r[3]) / 2)); m.receiveShadow = true; m.castShadow = true; add(m); return m;
  };
  const T = {
    curtain: tex(128, 256, (g, w, hh) => {   // pale yellow with grey and mustard dots
      g.fillStyle = '#f4ecc8'; g.fillRect(0, 0, w, hh);
      for (let y = 6; y < hh; y += 14) for (let x = (y / 14 % 2) * 8 + 4; x < w; x += 16) { g.fillStyle = (x + y) % 3 ? '#9a9ca2' : '#e2b83a'; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
    }),
    stripes: tex(64, 96, (g, w, hh) => {   // the blue and white striped bath rug
      g.fillStyle = '#f4f6f8'; g.fillRect(0, 0, w, hh);
      for (let y = 0; y < hh; y += 12) { g.fillStyle = (y / 12) % 3 === 1 ? '#8fb0d8' : '#2f4f8a'; g.fillRect(0, y, w, 5); }
      g.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 300; i++) g.fillRect(rnd() * w | 0, rnd() * hh | 0, 1, 1);
    }),
    stars: c => tex(64, 64, (g, w, hh) => {   // a towel with little white stars
      g.fillStyle = c; g.fillRect(0, 0, w, hh);
      g.fillStyle = 'rgba(255,255,255,.85)';
      for (let y = 6; y < hh; y += 14) for (let x = (y / 14 % 2) * 7 + 4; x < w; x += 14) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 1.4 : 3.4; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); }
      for (let i = 0; i < 400; i++) { g.fillStyle = rnd() < .5 ? 'rgba(0,0,0,.06)' : 'rgba(255,255,255,.06)'; g.fillRect(rnd() * w | 0, rnd() * hh | 0, 1, 1); }
    }),
    diatom: tex(64, 96, (g, w, hh) => {   // the speckled grey diatomite board
      g.fillStyle = '#b9b7b0'; g.fillRect(0, 0, w, hh); for (let i = 0; i < 900; i++) { g.fillStyle = ['#a9a7a0', '#c8c6bf', '#9c9a94'][rnd() * 3 | 0]; g.fillRect(rnd() * w | 0, rnd() * hh | 0, 1, 1); }
    }),
    frame: tex(64, 48, (g, w, hh) => {   // the digital photo frame: the two cats on the sofa
      g.fillStyle = '#e9dccb'; g.fillRect(0, 0, w, hh); g.fillStyle = '#c9a886'; g.fillRect(0, 30, w, 18);
      g.fillStyle = '#2b2a2e'; g.beginPath(); g.ellipse(22, 30, 10, 8, 0, 0, 7); g.fill(); g.beginPath(); g.arc(18, 21, 6, 0, 7); g.fill();
      g.fillStyle = '#f2efe8'; g.beginPath(); g.ellipse(44, 31, 9, 7, 0, 0, 7); g.fill(); g.beginPath(); g.arc(48, 23, 5.5, 0, 7); g.fill();
    }),
  };

  // ================================================================ the walls: tiles where the photos show them, a dark skirting elsewhere
  { const N = onWall(tileBox([650, 303, 757, 304.2], 0, WALL_H), 700, 300);   // the back of the bath alcove
    const E = onWall(tileBox([755.8, 303, 757, 447], 0, WALL_H), 760, 380);   // the shower end and over the fitted unit
    void N; void E;
    const sk = fig('#4a4a4e');
    for (const [r, wx, wy] of [[[628, 303, 628.9, 380], 625, 340], [[628, 445, 628.9, 447], 625, 446], [[628, 446.1, 720, 447], 670, 450], [[720, 446.1, 737, 447], 728, 450], [[628, 303, 650, 303.9], 640, 300]]) onWall(box(r, 0, .08, sk, { round: 0 }), wx, wy);
  }
  // the tiled end wall of the bath alcove (fades if the cat is behind it)
  fades([640, 303, 656, 352], WALL_H, () => { tileBox([650, 303, 656, 349], 0, WALL_H); box([649.5, 348.6, 656.5, 349.6], 0, WALL_H, fig('#e8e8e4'), { round: 0 }); });
  solid([650, 303, 656, 349], 0, WALL_H, false);

  // ================================================================ the bath
  const bath = [656, 303, 757, 349];
  { const rim = .55, panel = std({ color: '#f7f7f4', roughness: .3 });
    for (const r of [[656, 303, 757, 309], [656, 303, 663, 349], [750, 303, 757, 349]]) { box(r, 0, rim, ceramic, { round: .012 }); solid(r, 0, rim); }
    const front = box([656, 342, 757, 349], 0, rim, panel, { round: .012 }); solid([656, 342, 757, 349], 0, rim);
    fade([656, 300, 757, 349], rim, [front]);
    box([663, 309, 750, 342], 0, .12, std({ color: '#eef3f4', roughness: .15 })); solid([663, 309, 750, 342], 0, .12);
    cyl(737, 326, .025, .025, .121, .124, chrome, 14);   // the plug
  }
  // the shower at the east end: a slide rail, the head, a hose loop and the mixer
  { const g = G(756, 326, 0, FACE.w);
    mk(Cy(.012, .012, .8, 8), chrome, 0, 1.45, .04, g); for (const y of [1.06, 1.84]) mk(Bx(.03, .03, .05), chrome, 0, y, .02, g);
    const hd = new THREE.Group(); hd.position.set(0, 1.82, .1); hd.rotation.x = .5; g.add(hd);
    mk(Cy(.055, .045, .03, 20), chrome, 0, 0, 0, hd); mk(Cy(.05, .05, .002, 20), fig('#c8ccd0'), 0, -.016, 0, hd, false); mk(Cy(.012, .014, .14, 8), chrome, 0, -.02, -.07, hd).rotation.x = 1.3;
    const hose = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1.75, .06), new THREE.Vector3(.04, 1.3, .1), new THREE.Vector3(.02, .8, .08), new THREE.Vector3(-.03, .78, .05), new THREE.Vector3(0, .95, .03)]);
    mk(new THREE.TubeGeometry(hose, 30, .008, 6), chrome, 0, 0, 0, g);
    mk(Rb(.32, .06, .06, .02), chrome, 0, .95, .03, g); for (const x of [-.16, .16]) mk(Cy(.03, .03, .04, 14), chrome, x, .95, .04, g).rotation.z = Math.PI / 2;
    onWall(g, 757, 326); }
  // the black curtain rail, the black-framed glass screen at the shower end, the dotted curtain pulled west
  fades([652, 340, 757, 356], 2.1, () => {
    const g = G(706, 349, 0, 0);
    mk(Cy(.012, .012, 106 * S, 8), black, 0, 2.02, 0, g).rotation.z = Math.PI / 2;
    const sw = 30 * S, sx = (742 - 706) * S;   // the screen: x 727..757
    mk(new THREE.PlaneGeometry(sw, 1.45), glass, sx, 1.28, 0, g, false).material.side = THREE.DoubleSide;
    for (const [x, y, w, hh] of [[sx - sw / 2, 1.28, .025, 1.45], [sx + sw / 2 - .01, 1.28, .02, 1.45], [sx, 2.0, sw, .025], [sx, .56, sw, .025]]) mk(Bx(w, hh, .025), black, x, y, 0, g);
    mk(Cy(.008, .008, .69, 6), black, sx - sw / 2, 2.0, -.35, g).rotation.x = Math.PI / 2;   // the brace to the wall
    // the curtain: bunched folds hanging inside the rim
    const cw = .4, cg = new THREE.PlaneGeometry(cw, 1.5, 24, 1), p = cg.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, Math.sin((x + cw / 2) * 52) * .035 + (p.getY(i) < 0 ? .01 : 0)); }
    cg.computeVertexNormals();
    const cm = std({ map: T.curtain, roughness: .9, side: THREE.DoubleSide });
    const c = mk(cg, cm, (668 - 706) * S, 1.27, -.03, g); c.rotation.y = .05;
    for (let i = 0; i < 9; i++) mk(new THREE.TorusGeometry(.016, .004, 5, 10), chrome, (668 - 706) * S - .19 + i * .047, 2.02, 0, g, false).rotation.y = Math.PI / 2;
  });
  // inside the bath: the shelf of pump bottles, the wire caddy with a jar and a hanging sock, a folded mat over the end
  { const g = G(708, 304.2, .98, FACE.s);
    mk(Rb(.62, .025, .12, .006), white, 0, 0, .06, g);
    for (const [x, c, hh, cap] of [[-.24, '#f4f1ea', .19, '#e9e6df'], [-.14, '#cfe2ee', .21, '#ffffff'], [-.04, '#f6d7c8', .17, '#f4f1ea'], [.07, '#2f3a4a', .2, '#1b1b1e'], [.17, '#e8eef0', .16, '#9fb8c8'], [.25, '#d8e8d0', .14, '#ffffff']]) {
      mk(Cy(.03, .033, hh, 12), fig(c), x, .012 + hh / 2, .06, g); mk(Cy(.012, .012, .03, 8), fig(cap), x, .027 + hh, .06, g); mk(Bx(.05, .008, .01), fig(cap), x + .02, .04 + hh, .06, g);
    }
    onWall(g, 708, 301); }
  { const g = G(656.3, 318, .9, FACE.e);   // the black wire caddy on the end wall
    const wire = fig('#141416');
    for (const [y, w] of [[0, .3], [.16, .3]]) mk(Bx(w, .008, .008), wire, 0, y, .1, g);
    for (let i = 0; i < 7; i++) mk(Bx(.006, .16, .006), wire, -.15 + i * .05, .08, .1, g);
    mk(Bx(.3, .006, .1), wire, 0, 0, .05, g); for (const x of [-.15, .15]) mk(Bx(.006, .16, .1), wire, x, .08, .05, g);
    mk(Cy(.04, .04, .1, 14), std({ color: '#f2f0ea', transparent: true, opacity: .85, roughness: .2 }), -.06, .055, .05, g); mk(Cy(.042, .042, .025, 14), fig('#d8b46a'), -.06, .12, .05, g);
    mk(Cy(.025, .028, .14, 10), fig('#7ab0d0'), .07, .075, .05, g);
    const sock = mk(Rb(.06, .18, .02, .01), cloth('#e7dccb'), .12, -.1, .11, g); sock.rotation.z = .1; mk(Rb(.09, .05, .02, .01), cloth('#e7dccb'), .1, -.18, .11, g);
    onWall(g, 656, 318); }
  { const m = cloth('#c9d6dc'), g = G(659.5, 326, 0);   // the folded mat over the west end rim
    mk(Bx(.1, .02, .3), m, 0, .565, 0, g); mk(Bx(.02, .22, .3), m, .05, .46, 0, g); mk(Bx(.02, .3, .3), m, -.05, .42, 0, g); }
  { const g = G(745, 345.5, .55);   // the sebamed pump bottle on the rim
    mk(Cy(.035, .035, .2, 14), fig('#f2f4f6'), 0, .1, 0, g); mk(Cy(.036, .036, .07, 14), fig('#2a6a6a'), 0, .09, 0, g); mk(Cy(.012, .012, .04, 8), fig('#f2f4f6'), 0, .22, 0, g); mk(Bx(.05, .01, .012), fig('#f2f4f6'), .02, .24, 0, g); }
  { const duck = G(724, 320, .12, -.6); mk(Sp(.05, 10), fig('#f6cf3a'), 0, .04, 0, duck).scale.set(1.2, .8, 1); mk(Sp(.033, 10), fig('#f6cf3a'), .04, .1, 0, duck);
    mk(new THREE.ConeGeometry(.012, .03, 6), fig('#f08a2c'), .08, .1, 0, duck).rotation.z = -Math.PI / 2; for (const z of [-.015, .015]) mk(Sp(.006, 5), fig('#1d1c21'), .06, .115, z, duck); shadowy(duck); }

  // ================================================================ NW corner: the white four-tier shelf, the diatomite board
  { const r = [630, 304, 649, 323], H = 1.1;
    fades([626, 300, 652, 330], H, () => {
      for (const [x, y] of [[r[0] + 1, r[1] + 1], [r[2] - 1, r[1] + 1], [r[0] + 1, r[3] - 1], [r[2] - 1, r[3] - 1]]) cyl(x, y, .01, .01, 0, H, white, 8);
      for (const y of [.06, .4, .74, 1.08]) box(r, y, y + .02, white, { round: .004 });
      const bot = [[.08, 'spray', '#3a8ed0'], [.08, 'jug', '#f4f1ea'], [.42, 'spray', '#f2c14e'], [.42, 'bottle', '#e85d75'], [.42, 'jug', '#9be08a'], [.76, 'bottle', '#f4f1ea'], [.76, 'tub', '#cfe2ee'], [.76, 'bottle', '#7ab8e8'], [1.1, 'tub', '#f6d7c8']];
      const n = {}; for (const [y, kind, c] of bot) { const i = n[y] = (n[y] || 0) + 1, px = r[0] + 3 + (i - 1) * 6, py = 312 + (i % 2) * 4;
        if (kind === 'spray') { cyl(px, py, .03, .035, y, y + .17, fig(c), 10); boxAt(px, py, .04, .05, y + .17, y + .23, fig('#f4f4f0'), .006); boxAt(px + .5, py, .03, .02, y + .21, y + .23, fig('#f4f4f0'), .004); }
        else if (kind === 'jug') { boxAt(px, py, .08, .06, y, y + .2, fig(c), .015); cyl(px, py, .015, .015, y + .2, y + .24, fig('#3a8ed0'), 8); }
        else if (kind === 'tub') { cyl(px, py, .045, .04, y, y + .09, fig(c), 12); cyl(px, py, .047, .047, y + .09, y + .11, fig('#ffffff'), 12); }
        else { cyl(px, py, .025, .03, y, y + .16, fig(c), 10); cyl(px, py, .012, .012, y + .16, y + .19, fig('#2a2a2e'), 8); } }
      // the diatomite board leaning on the front
      const b = G(640, 326, 0, FACE.s); const lean = new THREE.Group(); lean.rotation.x = -.2; lean.position.z = .06; b.add(lean);
      mk(Rb(.36, .58, .012, .004), std({ map: T.diatom, roughness: 1 }), 0, .29, 0, lean); shadowy(b);
    });
    for (const y of [.06, .4, .74]) solid(r, y, y + .02); solid(r, 1.08, 1.1);
  }
  rugRect([660, 352, 704, 386], T.stripes);
  function rugRect(r, map) { const geo = new THREE.PlaneGeometry((r[2] - r[0]) * S, (r[3] - r[1]) * S); geo.rotateX(-Math.PI / 2); const m = new THREE.Mesh(geo, std({ map, roughness: 1 })); m.position.set(X((r[0] + r[2]) / 2), .014, Z((r[1] + r[3]) / 2)); m.receiveShadow = true; add(m); }

  // ================================================================ the east wall: the fitted unit, basin, mirror and shelf
  const top = .86;
  { box([737, 355, 757, 447], 0, top - .03, white, { round: .006 }); box([735.5, 354, 757, 447], top - .03, top, std({ color: '#f9f9f7', roughness: .25 }), { round: .006 });
    solid([735.5, 354, 757, 447], 0, top);
    const g = G(736.9, 401, 0, FACE.w);   // door seams, a recessed plinth
    for (const x of [-.36, 0, .36]) mk(Bx(.004, .7, .004), fig('#dcdcd8'), x, .45, .001, g, false);
    mk(Bx(1.39, .08, .01), fig('#6a6a6e'), 0, .04, -.02, g, false);
  }
  // the rectangular basin, the tap, the black soap pump
  { const r = [731, 360, 757, 390];
    box(r, top, top + .13, ceramic, { round: .02 }); box([734, 363, 754, 387], top + .03, top + .131, std({ color: '#e6edf0', roughness: .1 }), { round: .015 });
    solid(r, 0, top + .13);
    const t = G(754.5, 375, top + .13, FACE.w); mk(Cy(.018, .02, .2, 12), chrome, 0, .1, 0, t); mk(Cy(.014, .014, .12, 10), chrome, 0, .19, .05, t).rotation.x = Math.PI / 2; mk(Bx(.015, .015, .08), chrome, 0, .24, -.02, t).rotation.x = -.3;
    const p = G(751, 394, top); mk(Cy(.03, .032, .14, 14), black, 0, .07, 0, p); mk(Cy(.008, .008, .05, 8), chrome, 0, .165, 0, p); mk(Bx(.05, .01, .012), chrome, -.02, .19, 0, p); }
  // things on the counter, from the basin towards the south wall
  { cyl(744, 396.5, .03, .03, top, top + .1, black, 12);   // the black toothbrush cup
    for (const [dx, c] of [[-.01, '#7ac8e8'], [.012, '#f28aa0']]) { const b = cyl(744 + dx * 66, 396.5, .005, .005, top + .05, top + .2, fig(c), 6); b.rotation.z = dx * 6; }
    boxAt(749, 406, .16, .1, top, top + .19, std({ color: '#e8eef2', transparent: true, opacity: .55, roughness: .1 }), .008);   // the clear drawers
    for (const y of [.05, .11, .17]) boxAt(743.5, 406, .005, .08, top + y - .01, top + y + .01, fig('#c8d0d6'), 0);
    cyl(749, 406, .055, .055, top + .19, top + .29, cloth('#ffffff'), 16);   // a spare roll on top
    cyl(750, 415, .035, .035, top, top + .006, chrome, 20); cyl(750, 415, .02, .02, top + .006, top + .009, fig('#c8ccd0'), 16);   // the flush button
    boxAt(748, 427, .14, .24, top, top + .13, white, .006); for (const y of [427 - 3.5, 427 + 3.5]) boxAt(748, y, .14, .1, top + .13, top + .21, fig('#f4f2ec'), .012);   // the shelf riser and baskets
    boxAt(741, 440, .1, .08, top, top + .07, fig('#8a8c90'), .008); boxAt(741, 440, .105, .085, top + .07, top + .085, std({ color: '#b98a54', roughness: .6 }), .006);   // the grey box with a wooden lid
    // the money tree on its grey tray with a bunny
    boxAt(751, 442, .1, .1, top, top + .015, fig('#9a9ca0'), .004);
    const pot = cyl(751, 442, .05, .04, top + .015, top + .12, fig('#f4f2ee'), 20);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, rib = new THREE.Mesh(Bx(.008, .1, .008), fig('#e4e2dc')); rib.position.set(Math.cos(a) * .046, 0, Math.sin(a) * .046); pot.add(rib); }
    const tr = G(751, 442, top + .12); mk(Cy(.006, .009, .2, 6), fig('#6a5a3a'), 0, .1, 0, tr);
    for (let i = 0; i < 6; i++) { const br = new THREE.Group(); br.position.y = .14 + (i % 3) * .03; br.rotation.y = i * 1.1; tr.add(br);
      for (let j = 0; j < 5; j++) { const l = mk(Sp(.03, 8), fig(['#4f8a3a', '#5fa04a', '#3f7a32'][j % 3]), .05 + Math.cos(j * 1.25) * .025, .02, Math.sin(j * 1.25) * .025, br); l.scale.set(1, .2, .6); l.rotation.y = j * 1.25; } }
    const bun = G(748.5, 444.5, top + .015, FACE.w); mk(Sp(.018, 10), fig('#f4f0e8'), 0, .016, 0, bun).scale.set(1, .9, 1.1); mk(Sp(.012, 8), fig('#f4f0e8'), 0, .04, .01, bun);
    for (const x of [-.006, .006]) mk(Cy(.003, .004, .03, 5), fig('#f4f0e8'), x, .06, .008, bun);
  }
  // the thin black mirror and its black shelf (diffuser, a little white jar, a black vase of dried grass, a digital frame)
  { const g = G(755.8, 395, 0, FACE.w), mw = 70 * S, my0 = 1.16, my1 = 1.9;
    mk(new THREE.PlaneGeometry(mw - .02, my1 - my0 - .02), mirrorMat, 0, (my0 + my1) / 2, .012, g, false);
    for (const [x, y, w, hh] of [[0, my1, mw, .012], [0, my0, mw, .012], [-mw / 2, (my0 + my1) / 2, .012, my1 - my0], [mw / 2, (my0 + my1) / 2, .012, my1 - my0]]) mk(Bx(w, hh, .02), black, x, y, .01, g);
    mk(Bx(mw, .018, .11), black, 0, 1.12, .055, g);
    const sy = 1.129;
    mk(Cy(.028, .035, .09, 14), std({ color: '#c8822e', transparent: true, opacity: .85, roughness: .15 }), -.38, sy + .045, .06, g);   // the amber diffuser
    for (let i = 0; i < 5; i++) { const s = mk(Cy(.002, .002, .24, 4), fig('#3a2a1a'), -.38 + (i - 2) * .008, sy + .2, .06, g); s.rotation.z = (i - 2) * .12; }
    mk(Cy(.022, .022, .05, 12), fig('#f6f4ee'), -.24, sy + .025, .06, g);
    mk(Cy(.03, .02, .14, 12), black, .02, sy + .07, .06, g);   // the black vase with dried grass
    for (let i = 0; i < 9; i++) { const s = new THREE.Group(); s.position.set(.02, sy + .13, .06); s.rotation.set((rnd() - .5) * .6, 0, (i - 4) * .1); g.add(s); mk(Cy(.002, .002, .26, 3), fig('#cdb68a'), 0, .13, 0, s, false); mk(Sp(.012, 5), fig('#e6d6b0'), 0, .27, 0, s, false).scale.set(.6, 1.6, .6); }
    const fr = new THREE.Group(); fr.position.set(.25, sy, .06); fr.rotation.x = -.15; g.add(fr); mk(Bx(.16, .12, .02), black, 0, .06, 0, fr); mk(new THREE.PlaneGeometry(.14, .1), std({ map: T.frame, roughness: .4, emissive: '#ffffff', emissiveMap: T.frame, emissiveIntensity: .25 }), 0, .06, .011, fr, false);
    mk(Sp(.015, 8), fig('#e8a8a0'), .4, sy + .015, .06, g); mk(Sp(.01, 8), fig('#e8a8a0'), .4, sy + .04, .06, g);   // a tiny figurine
    onWall(g, 757, 395);
    // the toothbrush holders stuck to the tiles: a green frog and a red one
    for (const [y, c] of [[401, '#5fae3d'], [409, '#d84a3a']]) { const t = G(756, y, 1.0, FACE.w); mk(Sp(.025, 10), fig(c), 0, 0, .02, t).scale.set(1, .9, .7); for (const x of [-.012, .012]) mk(Sp(.008, 6), fig(c === '#5fae3d' ? '#ffffff' : '#1b1b1e'), x, .02, .035, t); mk(Cy(.004, .004, .17, 5), fig(c === '#5fae3d' ? '#7ac8e8' : '#f2c14e'), .03, .02, .04, t); onWall(t, 757, y); }
  }
  // the faux eucalyptus with a yellow flower in a tall glass vase, at the end of the bath by the unit
  { const g = G(729, 352.5, 0);
    mk(Cy(.05, .055, .36, 16), std({ color: '#e8f2f0', transparent: true, opacity: .4, roughness: .05 }), 0, .18, 0, g);
    mk(Cy(.045, .045, .12, 14), std({ color: '#b8d8d0', transparent: true, opacity: .35, roughness: .05 }), 0, .06, 0, g, false);
    for (let i = 0; i < 6; i++) { const s = new THREE.Group(); s.position.y = .3; s.rotation.set((rnd() - .5) * .5, i, (rnd() - .5) * .5); g.add(s); mk(Cy(.003, .003, .5, 3), fig('#6a7a5a'), 0, .25, 0, s, false);
      for (let j = 0; j < 7; j++) { const l = mk(Sp(.024, 8), fig(['#8aa898', '#9cb8a8', '#7a9888'][j % 3]), (j % 2 ? .02 : -.02), .12 + j * .055, 0, s); l.scale.set(1, 1, .15); } }
    const f = new THREE.Group(); f.position.set(.03, .78, 0); g.add(f); mk(Sp(.03, 10), fig('#f2c62e'), 0, 0, 0, f).scale.y = .6; for (let i = 0; i < 8; i++) { const p = mk(Sp(.02, 6), fig('#f6d84a'), Math.cos(i * .8) * .035, 0, Math.sin(i * .8) * .035, f); p.scale.set(1.4, .3, .8); }
    solid([725, 349, 733, 356], 0, .4, false); }

  // ================================================================ the toilet (back to the unit), its brush and the roll holder
  { const g = G(721, 415, 0, FACE.e);   // local +x points north, +z east (towards the unit)
    const bowl = mk(Cy(.17, .13, .36, 24), ceramic, 0, .18, -.02, g); bowl.scale.set(1, 1, 1.35);
    mk(Rb(.38, .06, .18, .03), ceramic, 0, .36, .19, g);
    const seat = mk(Cy(.185, .185, .03, 28), white, 0, .4, -.02, g); seat.scale.set(1, 1, 1.3);
    const lid = mk(Cy(.18, .18, .02, 28), white, 0, .425, -.03, g); lid.scale.set(1, 1, 1.28);
    shadowy(g); solid([703, 404, 737, 426], 0, .43); }
  { const g = G(722, 441, 0); mk(Cy(.05, .045, .14, 16), black, 0, .07, 0, g); mk(Cy(.008, .008, .3, 6), black, 0, .28, 0, g); mk(Sp(.016, 8), black, 0, .44, 0, g); solid([718, 437, 726, 445], 0, .14, false); }
  { const g = G(729, 446.4, .66, FACE.n); mk(Bx(.08, .06, .02), chrome, 0, 0, .01, g); mk(Cy(.006, .006, .13, 6), chrome, 0, -.02, .06, g).rotation.z = Math.PI / 2;
    mk(Cy(.055, .055, .1, 16), cloth('#ffffff'), .02, -.04, .07, g).rotation.z = Math.PI / 2; onWall(g, 729, 449); }

  // ================================================================ the south wall: the black towel radiator with the star towels
  { const g = G(655, 446.4, 0, FACE.n);   // local +x points west
    for (const x of [-.24, .24]) mk(Cy(.014, .014, .95, 8), black, x, .75, .05, g);
    for (let i = 0; i < 9; i++) mk(Cy(.009, .009, .48, 6), black, 0, .32 + i * .1, .05, g).rotation.z = Math.PI / 2;
    for (const x of [-.24, .24]) for (const y of [.36, 1.15]) mk(Bx(.02, .02, .05), black, x, y, .025, g);
    // the navy bath towel over the upper bars, the little light blue one in front
    const navy = std({ map: T.stars('#24345e'), roughness: 1 }), sky = std({ map: T.stars('#9cc6e8'), roughness: 1 });
    mk(Rb(.46, .62, .03, .012), navy, 0, .86, .085, g); mk(Rb(.46, .34, .03, .012), navy, 0, 1.0, .02, g);
    mk(Rb(.32, .36, .028, .01), sky, -.04, .72, .11, g); mk(Bx(.32, .03, .07), sky, -.04, .9, .08, g);
    shadowy(g); onWall(g, 655, 449); solid([636, 438, 674, 447], .3, 1.2, false); }
  // the white kids' step stool (the cats like standing on it)
  { const g = G(657, 424, 0, .12);
    mk(Rb(.36, .02, .24, .008), white, 0, .2, 0, g); for (const x of [-.17, .17]) mk(Rb(.02, .2, .24, .006), white, x, .1, 0, g);
    mk(Rb(.3, .02, .1, .006), white, 0, .1, .07, g); mk(Bx(.08, .02, .005), fig('#e0e0dc'), 0, .21, .12, g, false);
    solid([645, 416, 669, 432], 0, .21); }

  // ================================================================ things the cat can help with
  // the grey laundry basket has been nudged into the middle of the room: push it back in front of the bath
  item('basket', 'Laundry basket', 718, 371, 0, 'push', g => {
    const grey = fig('#9a9ca2'), lid = fig('#b4b6ba');
    mk(Rb(.32, .48, .32, .03), grey, 0, .24, 0, g);
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { mk(Bx(.03, .3, .004), fig('#7a7c82'), -.1 + i * .05, .26, s * .161, g, false); mk(Bx(.004, .3, .03), fig('#7a7c82'), s * .161, .26, -.1 + i * .05, g, false); }
    mk(Rb(.34, .03, .34, .02), lid, 0, .495, 0, g); for (let i = 0; i < 4; i++) mk(Bx(.18, .004, .02), fig('#6e7076'), 0, .512, -.075 + i * .05, g, false);
    mk(Cy(.01, .01, .06, 6), cloth('#f2efe6'), .12, .48, .17, g).rotation.x = 1.2;   // a sleeve poking out
  }, { r: 12, h: .5 });
  item('mugB', 'Orange mug', 742, 412, top, 'swat', g => { mk(Cy(.04, .036, .1, 16), fig('#e8782e'), 0, .05, 0, g); mk(new THREE.TorusGeometry(.025, .007, 6, 12), fig('#e8782e'), .045, .05, 0, g); }, { r: 6 });
  { const g = G(741, 420, top); mk(Cy(.04, .036, .1, 16), fig('#26345a'), 0, .05, 0, g); mk(new THREE.TorusGeometry(.025, .007, 6, 12), fig('#26345a'), .045, .05, 0, g); shadowy(g); }
  item('bottleB', 'Empty shampoo bottle', 698, 438, 0, 'trash', g => { const b = mk(Cy(.03, .03, .16, 12), fig('#cfe2ee'), 0, .03, 0, g); b.rotation.z = Math.PI / 2; mk(Cy(.014, .014, .03, 8), fig('#ffffff'), .095, .03, 0, g).rotation.z = Math.PI / 2; }, { r: 7, h: .06 });

  // the light
  { const l = new THREE.PointLight('#fff2de', 1.38, 3.4, 1.6); l.position.set(X(695), 2.2, Z(380)); add(l); world.lights.push(l); }
  return { bath };
}
