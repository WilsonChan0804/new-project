// The home, built from the real floor plan (art-source/floor-plan-real.png).
// All positions are given in pixels of that plan; 66 plan pixels = 1 metre.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildLiving } from './living.js';
import { buildDetails } from './details.js';
import { buildStudy } from './study.js';
import { upscale, hiTextures, contactShadows } from './hifi.js';
let lofi = /[?&]lofi/.test(location.search); try { lofi = lofi || localStorage.getItem('gfx') === 'fast'; } catch (e) { }
export const HIFI = !lofi;

export const S = 1 / 66, CX = 410, CY = 400;
export const X = px => (px - CX) * S, Z = py => (py - CY) * S, L = px => px * S;
export const WALL_H = 2.4;

// ---------------------------------------------------------------- rooms
// floor: rectangles [x0, y0, x1, y1] in plan pixels
export const ROOMS = {
  living:   { name: 'Living Room & Kitchen', floor: [[87, 345, 357, 735]], mat: 'wood' },
  balcony:  { name: 'Balcony', floor: [[87, 222, 335, 325]], mat: 'stone' },
  hall:     { name: 'Hall', floor: [[362, 477, 625, 545], [362, 545, 457, 740], [552, 300, 625, 477]], mat: 'wood' },
  bedroom2: { name: 'Study', floor: [[362, 232, 545, 470]], mat: 'carpet' },
  master:   { name: 'Master Bedroom', floor: [[362, 45, 600, 226], [552, 160, 757, 297]], mat: 'carpet' },
  ensuite:  { name: 'Ensuite', floor: [[606, 45, 757, 157]], mat: 'tile' },
  bathroom: { name: 'Bathroom', floor: [[628, 303, 757, 447]], mat: 'tile' },
  cupboard: { name: 'Cupboard', floor: [[628, 455, 720, 545]], mat: 'wood' },
};
// openings between rooms (walkable, part of no room)
export const DOORS = [
  [355, 557, 362, 612],  // hall - living room
  [480, 470, 545, 477],  // hall - bedroom 2
  [557, 297, 615, 303],  // hall - master bedroom
  [622, 380, 628, 445],  // hall - bathroom
  [622, 475, 628, 535],  // hall - cupboard
  [620, 157, 665, 163],  // master - ensuite
  [120, 325, 300, 345],  // living room - balcony (glass doors, open)
];

// ---------------------------------------------------------------- walls
// kind: solid | window (sill to head is glass) | glass (floor-to-ceiling glazing)
export const WALLS = [
  // outside walls
  { r: [62, 192, 87, 752] }, { r: [62, 735, 385, 752] }, { r: [445, 735, 475, 752] },
  { r: [457, 545, 475, 752] }, { r: [457, 545, 778, 562] }, { r: [757, 20, 778, 562] },
  { r: [720, 447, 778, 562] }, { r: [335, 20, 778, 45] },
  { r: [335, 20, 362, 110] }, { r: [335, 110, 362, 195], kind: 'window' }, { r: [335, 195, 362, 240] },
  { r: [335, 240, 362, 310], kind: 'tall' }, { r: [335, 310, 362, 345] },
  { r: [87, 325, 120, 345] }, { r: [120, 325, 300, 345], kind: 'glass' }, { r: [300, 325, 335, 345] },
  // inside walls
  { r: [355, 345, 362, 557] }, { r: [355, 612, 362, 735] },
  { r: [362, 470, 480, 477] }, { r: [545, 470, 552, 477] }, { r: [545, 226, 552, 477] }, { r: [362, 226, 552, 232] },
  { r: [552, 297, 557, 303] }, { r: [615, 297, 757, 303] },
  { r: [622, 303, 628, 380] }, { r: [622, 445, 628, 455] }, { r: [628, 447, 720, 455] },
  { r: [622, 455, 628, 475] }, { r: [622, 535, 628, 545] },
  { r: [600, 45, 606, 160] }, { r: [600, 157, 620, 163] }, { r: [665, 157, 757, 163] },
];

// ---------------------------------------------------------------- pixel textures
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
function canvasTex(w, h, draw, nearest = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(HIFI && nearest ? upscale(c) : c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (nearest && !HIFI) { t.magFilter = THREE.NearestFilter; }
  t.anisotropy = 8;
  return t;
}
const shade = (hex, k) => { const c = new THREE.Color(hex); c.offsetHSL(0, 0, k); return '#' + c.getHexString(); };
function noise(g, w, h, cols, n) { for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(rnd() * cols.length)]; g.fillRect(Math.floor(rnd() * w), Math.floor(rnd() * h), 1, 1); } }

export const TEX = {};
function makeTextures() {
  // pale oak planks running north-south, as in the living room; one texture tile = 1 m x 2.4 m
  TEX.wood = canvasTex(40, 96, (g, w, h) => {
    const base = ['#e2bf90', '#d9b282', '#e8c89c', '#d6ab78', '#dfb98a', '#e5c495'];
    for (let col = 0; col < 5; col++) {
      let y = -Math.floor(rnd() * 50);
      while (y < h) {
        const len = 36 + Math.floor(rnd() * 40), c = base[Math.floor(rnd() * base.length)];
        g.fillStyle = c; g.fillRect(col * 8, y, 8, len);
        for (let k = 0; k < 6; k++) { g.fillStyle = shade(c, rnd() < .5 ? -.035 : .03); g.fillRect(col * 8 + 1 + Math.floor(rnd() * 6), y + Math.floor(rnd() * len), 1, 4 + Math.floor(rnd() * 10)); }
        g.fillStyle = '#b8936a'; g.fillRect(col * 8, y + len - 1, 8, 1);
        y += len;
      }
      g.fillStyle = '#c29d72'; g.fillRect(col * 8 + 7, 0, 1, h);
    }
  });
  TEX.carpet = canvasTex(32, 32, (g, w, h) => { g.fillStyle = '#d9c8b0'; g.fillRect(0, 0, w, h); noise(g, w, h, ['#cfbda4', '#e2d3bd', '#d3c1a8', '#c9b79e'], 500); });
  TEX.tile = canvasTex(32, 32, (g, w, h) => {
    g.fillStyle = '#e8eef0'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const col = ['#8fc1d4', '#9ccbdc', '#86b8cc', '#a6d2e0'][Math.floor(rnd() * 4)];
      g.fillStyle = col; g.fillRect(x * 8 + 1, y * 8 + 1, 7, 7);
      g.fillStyle = shade(col, .08); g.fillRect(x * 8 + 1, y * 8 + 1, 7, 1);
    }
  });
  TEX.stone = canvasTex(32, 32, (g, w, h) => {
    g.fillStyle = '#b9ad9c'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { const col = ['#cbbfac', '#c3b7a3', '#d2c7b5'][Math.floor(rnd() * 3)]; g.fillStyle = col; g.fillRect(x * 16 + 1, y * 16 + 1, 15, 15); }
    noise(g, w, h, ['#b3a794', '#d8cebe'], 120);
  });
  // wall: 1 m wide x 2.4 m tall: warm white paint over a white skirting board
  TEX.wall = canvasTex(32, 77, (g, w, h) => {
    g.fillStyle = '#f1ede6'; g.fillRect(0, 0, w, h); noise(g, w, 73, ['#ece7df', '#f5f2ec', '#efebe3'], 240);
    g.fillStyle = '#d9d4cb'; g.fillRect(0, 72, w, 1); g.fillStyle = '#fbfaf7'; g.fillRect(0, 73, w, 4); g.fillStyle = '#e6e2da'; g.fillRect(0, 76, w, 1);
  });
  TEX.bathWall = canvasTex(32, 77, (g, w, h) => {
    g.fillStyle = '#f4efe4'; g.fillRect(0, 0, w, h); noise(g, w, 40, ['#ece5d8', '#faf6ee'], 160);
    for (let y = 40; y < 77; y += 6) for (let x = 0; x < w; x += 8) { g.fillStyle = (x + y) % 16 ? '#dfeef2' : '#cfe5ec'; g.fillRect(x + ((y / 6) % 2) * 4, y, 7, 5); }
  });
  TEX.rugLiving = canvasTex(64, 64, (g, w, h) => {
    g.fillStyle = '#efe6d3'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#33476b'; g.lineWidth = 2;
    for (let i = -64; i < 128; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 64, 64); g.stroke(); g.beginPath(); g.moveTo(i + 64, 0); g.lineTo(i, 64); g.stroke(); }
    g.fillStyle = '#33476b'; g.fillRect(0, 0, w, 3); g.fillRect(0, h - 3, w, 3); g.fillRect(0, 0, 3, h); g.fillRect(w - 3, 0, 3, h);
    noise(g, w, h, ['#e6dcc6', '#f6efe0'], 300);
  });
  TEX.runner = canvasTex(32, 96, (g, w, h) => {
    g.fillStyle = '#2f5d8a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e3c06a'; g.fillRect(2, 2, w - 4, h - 4); g.fillStyle = '#2f5d8a'; g.fillRect(4, 4, w - 8, h - 8);
    for (let y = 12; y < h - 8; y += 18) { g.fillStyle = '#e3c06a'; g.beginPath(); g.moveTo(16, y - 7); g.lineTo(24, y); g.lineTo(16, y + 7); g.lineTo(8, y); g.fill(); g.fillStyle = '#c7553f'; g.fillRect(14, y - 2, 4, 4); }
  });
  TEX.roundRug = canvasTex(64, 64, (g, w, h) => {
    g.fillStyle = '#e9dcc0'; g.beginPath(); g.arc(32, 32, 31, 0, 7); g.fill();
    g.strokeStyle = '#c9a971'; g.lineWidth = 2; for (const r of [26, 18, 10]) { g.beginPath(); g.arc(32, 32, r, 0, 7); g.stroke(); }
  }, false);
  TEX.daisy = canvasTex(64, 64, (g, w, h) => {
    g.fillStyle = '#9fb59a'; g.fillRect(0, 0, w, h); noise(g, w, h, ['#94ab8f', '#a9bfa4'], 300);
    for (let i = 0; i < 14; i++) {
      const x = Math.floor(rnd() * w), y = Math.floor(rnd() * h);
      g.fillStyle = '#fbf8ef'; for (const [dx, dy] of [[-3, 0], [3, 0], [0, -3], [0, 3], [-2, -2], [2, 2], [-2, 2], [2, -2]]) g.fillRect((x + dx + w) % w, (y + dy + h) % h, 2, 2);
      g.fillStyle = '#e8b93a'; g.fillRect(x, y, 2, 2);
    }
  });
  TEX.navyFlower = canvasTex(64, 64, (g, w, h) => {
    g.fillStyle = '#2d3f73'; g.fillRect(0, 0, w, h); noise(g, w, h, ['#283a6a', '#33477d'], 300);
    for (let i = 0; i < 12; i++) {
      const x = Math.floor(rnd() * w), y = Math.floor(rnd() * h);
      g.fillStyle = '#e9cf8a'; for (const [dx, dy] of [[-4, 0], [4, 0], [0, -4], [0, 4], [-3, -3], [3, 3], [-3, 3], [3, -3]]) g.fillRect((x + dx + w) % w, (y + dy + h) % h, 3, 2);
      g.fillStyle = '#f6eed2'; g.fillRect(x, y, 2, 2);
    }
  });
  TEX.sky = paintedSky();
  TEX.blob = canvasTex(64, 64, (g, w, h) => {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(30,15,8,.8)'); gr.addColorStop(.6, 'rgba(30,15,8,.38)'); gr.addColorStop(1, 'rgba(40,20,10,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, false);
  TEX.glow = canvasTex(64, 64, (g, w, h) => {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.3, 'rgba(255,240,200,.5)'); gr.addColorStop(1, 'rgba(255,220,150,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, false);
  TEX.beam = canvasTex(8, 64, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,230,170,.9)'); gr.addColorStop(1, 'rgba(255,230,170,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, false);
  TEX.facade = canvasTex(48, 48, (g, w, h) => {
    g.fillStyle = '#d6c7ae'; g.fillRect(0, 0, w, h); noise(g, w, h, ['#cdbda3', '#ddd0b9', '#c9b99f'], 400);
    g.fillStyle = '#bfae92'; g.fillRect(0, 0, w, 2);
    for (const x of [6, 30]) { const lit = rnd() < .5; g.fillStyle = '#5b4a3a'; g.fillRect(x - 1, 9, 14, 24); g.fillStyle = lit ? '#ffcf7e' : '#7a90a8'; g.fillRect(x, 10, 12, 22); g.fillStyle = '#5b4a3a'; g.fillRect(x + 5, 10, 2, 22); g.fillRect(x, 20, 12, 2); g.fillStyle = '#efe5d2'; g.fillRect(x - 2, 33, 16, 2); }
  });
  // little paintings for the walls
  TEX.art = [0, 1, 2, 3, 4].map(k => canvasTex(24, 18, (g, w, h) => {
    const skies = ['#9cc7e8', '#f2c48f', '#bfe0d0', '#c9b6e6', '#f4d6a0'];
    g.fillStyle = skies[k]; g.fillRect(0, 0, w, h);
    if (k === 1 || k === 4) { g.fillStyle = '#fff1b8'; g.fillRect(16, 3, 4, 4); }
    g.fillStyle = ['#5f9a58', '#7c9a52', '#4f8a6a', '#6b8f5a', '#8aa45a'][k];
    for (let x = 0; x < w; x++) { const y = Math.round(11 + Math.sin(x * .45 + k) * 2 + Math.sin(x * .2) * 1.5); g.fillRect(x, y, 1, h - y); }
    g.fillStyle = ['#3f6f3c', '#56703a', '#2f6a4c', '#4a6e3c', '#62803c'][k];
    for (let x = 0; x < w; x++) { const y = Math.round(14 + Math.sin(x * .7 + k * 2) * 1.2); g.fillRect(x, y, 1, h - y); }
    if (k === 2) { g.fillStyle = '#f7f2e8'; g.fillRect(9, 9, 6, 4); g.fillRect(9, 7, 2, 2); g.fillRect(13, 7, 2, 2); } // a little white cat on the hill
  }));
}

// ---------------------------------------------------------------- materials
const M = {};
const std = (o) => new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0, ...o });
function makeMaterials() {
  M.wallTop = std({ color: '#3b3440', roughness: 1 });
  M.woodDark = std({ color: '#7a5232' }); M.woodMid = std({ color: '#a8743f' }); M.woodLight = std({ color: '#d1a56c' });
  M.white = std({ color: '#f4efe6' }); M.cream = std({ color: '#efe3c9' }); M.metal = std({ color: '#c9c5bd', metalness: .6, roughness: .35 });
  M.black = std({ color: '#26222a', roughness: .5 }); M.porcelain = std({ color: '#fbfaf6', roughness: .25 });
  M.blue = std({ color: '#355789', roughness: .95 }); M.blueLight = std({ color: '#4a6ea3', roughness: .95 });
  M.mustard = std({ color: '#e0a83a', roughness: .95 }); M.orange = std({ color: '#e07a3a', roughness: .95 });
  M.terracotta = std({ color: '#c4673f' }); M.potCream = std({ color: '#ece2cf' }); M.soil = std({ color: '#4a3424' });
  M.marble = std({ color: '#f3f0ea', roughness: .3 });
  M.glass = new THREE.MeshStandardMaterial({ color: '#cfe8ff', emissive: '#bfe0ff', emissiveIntensity: .18, transparent: true, opacity: .28, roughness: .1, depthWrite: false });
  M.frame = std({ color: '#f6f1e6' });
  M.shade = std({ color: '#fff2cf', emissive: '#ffcf7a', emissiveIntensity: 1.6 });
  M.bulb = std({ color: '#fff6dc', emissive: '#ffd890', emissiveIntensity: 2.6 });
  M.screen = std({ color: '#203040', emissive: '#4a7aa0', emissiveIntensity: .5, roughness: .3 });
  M.leaf = [ '#3f7d3a', '#4f8f42', '#5fa04a', '#356d34', '#6fae55' ].map(c => std({ color: c, side: THREE.DoubleSide, roughness: .7 }));
  M.canopy = [ '#3f8a45', '#5aa24c', '#77b552', '#2f7444', '#8cc25c' ].map(c => std({ color: c, roughness: .95 }));
  M.flower = [ '#f4d03f', '#f29bb5', '#f7f2e8', '#e9784f', '#b79be8' ].map(c => std({ color: c, roughness: .7 }));
  M.book = [ '#b8473d', '#3f6c8f', '#d9a441', '#4f7d56', '#8a5a8a', '#e8dcc2', '#2f4a6b' ].map(c => std({ color: c }));
}

// ---------------------------------------------------------------- helpers
// one cumulus cloud with sunny tops and lavender shadows, painted on a transparent canvas
function cumulus(g, cx, base, size, r) {
  const bumps = [], n = 6 + Math.floor(r() * 6);
  for (let i = 0; i < n; i++) { const t = i / (n - 1) - .5, rr = size * (.35 + (1 - Math.abs(t) * 1.6) * .45 + r() * .2); bumps.push([cx + t * size * 2.2 + (r() - .5) * size * .3, base - rr * (.45 + r() * .4), Math.max(size * .18, rr)]); }
  for (let i = 0; i < n - 2; i++) { const a = bumps[1 + Math.floor(r() * (n - 2))]; bumps.push([a[0] + (r() - .5) * size * .5, a[1] - a[2] * (.4 + r() * .4), a[2] * (.5 + r() * .3)]); }
  const draw = (col, ox, oy, k) => { g.fillStyle = col; for (const [x, y, rad] of bumps) { g.beginPath(); g.arc(x + ox, Math.min(base - rad * .2, y) + oy, rad * k, 0, 7); g.fill(); } g.fillRect(cx - size * 1.1 + ox, base - size * .3 + oy, size * 2.2, size * .3); };
  draw('#a9b6d8', size * .06, size * .1, 1);
  draw('#f6f3ee', -size * .02, 0, .96);
  draw('#fffdf4', -size * .07, -size * .06, .72);
  g.fillStyle = 'rgba(164,178,216,.6)'; g.fillRect(cx - size * 1.12, base - size * .06, size * 2.24, size * .09);
}
function paintedCloud(i) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  let seed = 31 + i * 101; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  cumulus(g, 256, 220, 92, r);
  if (i % 2) cumulus(g, 150 + r() * 40, 228, 46, r);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// a hand-painted summer sky all around (equirectangular): deep blue up high, warm haze at the horizon,
// and big billowing clouds with lavender shadows and sunny tops
function paintedSky() {
  const W = 2048, H = 1024, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#2f6fc0'); gr.addColorStop(.25, '#4f93d8'); gr.addColorStop(.42, '#93c4ea'); gr.addColorStop(.49, '#e6f1ee'); gr.addColorStop(.5, '#fff1d6');
  gr.addColorStop(.53, '#d9e6e2'); gr.addColorStop(.7, '#a9c4c4'); gr.addColorStop(1, '#7f9ea6');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // thin high streaks
  g.globalAlpha = .22; g.fillStyle = '#ffffff';
  for (let i = 0; i < 26; i++) { const x = r() * W, y = H * (.12 + r() * .25), w = 120 + r() * 260; g.beginPath(); g.ellipse(x, y, w, 5 + r() * 7, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x - W, y, w, 6, 0, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  // cumulus all round, wrapping at the seam
  const cloud = (cx, base, size) => { const s0 = seed; for (const dx of [0, -W, W]) { seed = s0; cumulus(g, cx + dx, base, size, r); } };
  for (let i = 0; i < 18; i++) cloud(r() * W, H * (.5 + r() * .1), 70 + r() * 110);
  for (let i = 0; i < 9; i++) cloud(r() * W, H * (.36 + r() * .08), 20 + r() * 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping; return t;
}

export const world = { group: new THREE.Group(), clouds: [], solids: [], occluders: [], walls: [], lights: [], motes: [], beams: [], floorRects: [] };
const add = (m, parent = world.group) => { parent.add(m); return m; };
function shadowy(o, cast = true, recv = true) { o.traverse(c => { if (c.isMesh) { c.castShadow = cast; c.receiveShadow = recv; } }); return o; }

// a box from a plan rect, from height y0 to y1 (metres)
const BEVEL = HIFI ? .006 : 0;
function box(r, y0, y1, mat, { round = BEVEL, parent } = {}) {
  const w = L(r[2] - r[0]), d = L(r[3] - r[1]), h = y1 - y0;
  const rad = Math.min(round, w / 2 - .0005, h / 2 - .0005, d / 2 - .0005), geo = rad > .0015 ? new RoundedBoxGeometry(w, h, d, round > .02 ? 3 : 2, rad) : new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(X((r[0] + r[2]) / 2), (y0 + y1) / 2, Z((r[1] + r[3]) / 2));
  return shadowy(add(m, parent));
}
// a box centred at a plan point, sizes in metres
function boxAt(px, py, w, d, y0, y1, mat, round = BEVEL, parent) {
  const h = y1 - y0;
  const rad = Math.min(round, w / 2 - .0005, h / 2 - .0005, d / 2 - .0005), geo = rad > .0015 ? new RoundedBoxGeometry(w, h, d, round > .02 ? 3 : 2, rad) : new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(geo, mat); m.position.set(X(px), (y0 + y1) / 2, Z(py));
  return shadowy(add(m, parent));
}
function cyl(px, py, rTop, rBot, y0, y1, mat, seg = 16, parent) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, y1 - y0, HIFI ? Math.max(seg, 28) : seg), mat);
  m.position.set(X(px), (y0 + y1) / 2, Z(py)); return shadowy(add(m, parent));
}
// solids: a footprint (plan px) and a height range (m). top: the cats can stand on it.
// The cats walk under anything that starts above them, and crawl under things that start low.
const solid = (r, y0, y1, top = true) => world.solids.push({ r, y0, y1, top });
const block = r => solid(r, 0, 4, false);

// floor plane with UVs in metres
function floorRect(r, tex, scale = [2, 1], y = 0) {
  const w = L(r[2] - r[0]), d = L(r[3] - r[1]);
  const geo = new THREE.PlaneGeometry(w, d); geo.rotateX(-Math.PI / 2);
  const uv = geo.attributes.uv, pos = geo.attributes.position;
  const cx = X((r[0] + r[2]) / 2), cz = Z((r[1] + r[3]) / 2);
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + cx) / scale[0], -(pos.getZ(i) + cz) / scale[1]);
  const gloss = { [TEX.wood?.uuid]: .55, [TEX.tile?.uuid]: .25, [TEX.stone?.uuid]: .9 }[tex.uuid] ?? .85;
  const m = new THREE.Mesh(geo, std({ map: tex, roughness: gloss, bumpMap: tex.userData.bump || null, bumpScale: 1.5 }));
  m.position.set(cx, y, cz); m.receiveShadow = true; return add(m);
}
function rug(r, tex, y = .012, round = false) {
  const w = L(r[2] - r[0]), d = L(r[3] - r[1]);
  const geo = round ? new THREE.CircleGeometry(.5, 40) : new THREE.PlaneGeometry(w, d);
  geo.rotateX(-Math.PI / 2); if (round) geo.scale(w, 1, d);
  const m = new THREE.Mesh(geo, std({ map: tex, transparent: round, roughness: 1 }));
  m.position.set(X((r[0] + r[2]) / 2), y, Z((r[1] + r[3]) / 2)); m.receiveShadow = true; return add(m);
}

// wall pieces: UVs in metres so the wallpaper keeps its size
function wallBox(w, h, d, y0, mat, top) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const pos = geo.attributes.pos || geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const nx = Math.abs(nor.getX(i)), ny = Math.abs(nor.getY(i));
    const u = nx > .5 ? pos.getZ(i) : pos.getX(i);
    if (ny < .5) uv.setXY(i, u, (pos.getY(i) + h / 2 + y0) / WALL_H);
  }
  const m = new THREE.Mesh(geo, [mat, mat, top, top, mat, mat]);
  m.position.y = y0 + h / 2; m.castShadow = true; m.receiveShadow = true; return m;
}
function buildWall({ r, kind = 'solid' }, mat) {
  const g = new THREE.Group();
  const w = L(r[2] - r[0]), d = L(r[3] - r[1]);
  g.position.set(X((r[0] + r[2]) / 2), 0, Z((r[1] + r[3]) / 2));
  const along = w > d ? 'x' : 'z', len = Math.max(w, d), thin = Math.min(w, d);
  if (kind === 'solid') g.add(wallBox(w, WALL_H, d, 0, mat, M.wallTop));
  else {
    const sill = kind === 'glass' || kind === 'tall' ? 0 : .85, head = kind === 'glass' || kind === 'tall' ? 2.15 : 2.05;
    if (sill > 0) g.add(wallBox(w, sill, d, 0, mat, M.frame));
    g.add(wallBox(w, WALL_H - head, d, head, mat, M.wallTop));
    const glass = new THREE.Mesh(new THREE.BoxGeometry(along === 'x' ? len : .02, head - sill, along === 'x' ? .02 : len), M.glass);
    glass.position.y = (sill + head) / 2; glass.renderOrder = 2; g.add(glass);
    // window frame: a border and mullions
    const n = Math.max(1, Math.round(len / .9));
    for (let i = 0; i <= n; i++) {
      const t = -len / 2 + (len * i) / n;
      const mul = new THREE.Mesh(new THREE.BoxGeometry(along === 'x' ? .05 : thin * .6, head - sill, along === 'x' ? thin * .6 : .05), M.frame);
      mul.position.set(along === 'x' ? t : 0, (sill + head) / 2, along === 'x' ? 0 : t); mul.castShadow = true; g.add(mul);
    }
    const bar = new THREE.Mesh(new THREE.BoxGeometry(along === 'x' ? len : thin * .6, .05, along === 'x' ? thin * .6 : len), M.frame);
    bar.position.y = sill + .02; g.add(bar);
    if (kind === 'tall') { const tb = bar.clone(); tb.position.y = 1.58; g.add(tb); }   // the transom of the study's balcony window
  }
  add(g); world.walls.push({ g, r, h: 1 });
  if (kind !== 'glass') block(r); else block([r[0], r[1], r[2], r[1] + 2]); // the glass doors stand open
  return g;
}

// a door leaf: sinks out of the way like the walls do
function doorLeaf(r, h, mat, knobs = false) {
  const g = new THREE.Group(), w = L(r[2] - r[0]), d = L(r[3] - r[1]);
  g.position.set(X((r[0] + r[2]) / 2), 0, Z((r[1] + r[3]) / 2));
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, .01), mat); m.position.y = h / 2; g.add(m);
  if (knobs) for (const dx of [-.4, .4]) { const k = new THREE.Mesh(new THREE.SphereGeometry(.03, 8, 6), M.metal); k.position.set(dx, 1.0, -d / 2 - .02); g.add(k); }
  shadowy(g); add(g); world.walls.push({ g, r, h: 1 }); block(r);
}
// tall furniture fades out when it stands between the camera and the cat
function occluder(r, ...meshes) { fade(r, 2.2, meshes); }
function fade(r, top, meshes) {
  for (const m of meshes) m.traverse(c => { if (c.isMesh) { c.material = c.material.clone(); c.material.transparent = true; c.userData.glow = c.material.emissiveIntensity; } });
  world.occluders.push({ r, meshes, o: 1, top });
}
// everything a builder function adds fades out when a cat is hidden under or behind it
function fades(r, top, build) { const n = world.group.children.length; const out = build(); fade(r, top, world.group.children.slice(n)); return out; }

// ---------------------------------------------------------------- props
function plant(px, py, size = 1, { pot = M.terracotta, y0 = 0, leaves = 22 } = {}) {
  const g = new THREE.Group(); g.position.set(X(px), y0, Z(py)); add(g);
  const pr = .13 * size, ph = .28 * size;
  const p = new THREE.Mesh(new THREE.CylinderGeometry(pr, pr * .78, ph, 14), pot); p.position.y = ph / 2; g.add(p);
  const soil = new THREE.Mesh(new THREE.CircleGeometry(pr * .92, 14), M.soil); soil.rotation.x = -Math.PI / 2; soil.position.y = ph - .01; g.add(soil);
  const leafShape = new THREE.Shape(); leafShape.moveTo(0, 0); leafShape.quadraticCurveTo(.5, .35, 0, 1); leafShape.quadraticCurveTo(-.5, .35, 0, 0);
  const leafGeo = new THREE.ShapeGeometry(leafShape, 6);
  for (let i = 0; i < leaves * size; i++) {
    const a = rnd() * Math.PI * 2, up = .25 + rnd() * 1.0, len = (.22 + rnd() * .22) * size;
    const stem = new THREE.Group(); stem.position.y = ph + rnd() * .25 * size; stem.rotation.y = a; g.add(stem);
    const leaf = new THREE.Mesh(leafGeo, M.leaf[Math.floor(rnd() * M.leaf.length)]);
    leaf.scale.set(len * .7, len, 1); leaf.rotation.x = -up; leaf.position.y = rnd() * .35 * size; stem.add(leaf);
  }
  shadowy(g); solid([px - pr / S, py - pr / S, px + pr / S, py + pr / S], y0, y0 + ph + .3 * size, false);
  return g;
}
function flowers(px, py, y0, n = 9, cols = [0, 1, 2]) {
  cyl(px, py, .045, .035, y0, y0 + .14, M.glass);
  for (let i = 0; i < n; i++) {
    const a = rnd() * 6.28, r = rnd() * .07;
    const f = new THREE.Mesh(new THREE.IcosahedronGeometry(.028 + rnd() * .015, 0), M.flower[cols[i % cols.length]]);
    f.position.set(X(px) + Math.cos(a) * r, y0 + .17 + rnd() * .08, Z(py) + Math.sin(a) * r); f.castShadow = true; add(f);
  }
  for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.IcosahedronGeometry(.03, 0), M.leaf[i % 3]); const a = rnd() * 6.28; l.position.set(X(px) + Math.cos(a) * .06, y0 + .15, Z(py) + Math.sin(a) * .06); add(l); }
}
function lamp(px, py, y0, { r = .11, h = .16, light = 1.8, dist = 3.5, stand = .2, color = '#ffb866', shadow = false } = {}) {
  if (stand > 0) cyl(px, py, .015, .03, y0, y0 + stand, M.woodDark, 8);
  const s = cyl(px, py, r * .7, r, y0 + stand, y0 + stand + h, M.shade, 16); s.castShadow = false;
  const l = new THREE.PointLight(color, light, dist, 1.6); l.position.set(X(px), y0 + stand + h * .5, Z(py));
  l.castShadow = shadow; if (shadow) { l.shadow.mapSize.set(512, 512); l.shadow.bias = -.004; }
  add(l); world.lights.push(l);
  return l;
}
function lantern(px, py, y0, light = 2.6) {
  const g = new THREE.Group(); g.position.set(X(px), y0, Z(py)); add(g);
  const frame = M.woodDark;
  for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.015, .26, .015), frame); p.position.set(dx * .07, .13, dz * .07); g.add(p); }
  const top = new THREE.Mesh(new THREE.ConeGeometry(.11, .07, 4), frame); top.rotation.y = Math.PI / 4; top.position.y = .29; g.add(top);
  const base = new THREE.Mesh(new THREE.BoxGeometry(.16, .02, .16), frame); base.position.y = .01; g.add(base);
  const glow = new THREE.Mesh(new THREE.BoxGeometry(.12, .22, .12), M.bulb); glow.position.y = .13; g.add(glow);
  const l = new THREE.PointLight('#ffb35c', light, 3.2, 1.6); l.position.set(X(px), y0 + .16, Z(py)); add(l); world.lights.push(l);
}
function chair(px, py, face, mat = M.woodMid) { // face: direction the sitter looks, in radians (0 = south)
  const g = new THREE.Group(); g.position.set(X(px), 0, Z(py)); g.rotation.y = face; add(g);
  const seat = new THREE.Mesh(new RoundedBoxGeometry(.4, .05, .4, 2, .02), mat); seat.position.y = .44; g.add(seat);
  const back = new THREE.Mesh(new RoundedBoxGeometry(.4, .4, .04, 2, .02), mat); back.position.set(0, .68, -.18); g.add(back);
  for (const [dx, dz] of [[-.17, -.17], [.17, -.17], [.17, .17], [-.17, .17]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(.035, .44, .035), M.woodDark); l.position.set(dx, .22, dz); g.add(l); }
  shadowy(g);
  solid([px - 13, py - 13, px + 13, py + 13], .42, .47);
  const bx = px - .18 * Math.sin(face) / S, by = py - .18 * Math.cos(face) / S, side = Math.abs(Math.sin(face)) > .5;
  solid(side ? [bx - 2, py - 13, bx + 2, py + 13] : [px - 13, by - 2, px + 13, by + 2], .47, .88, false);
}
function table(r, h, top = M.woodLight, legs = M.woodDark, round = false) {
  const w = L(r[2] - r[0]), d = L(r[3] - r[1]), cx = (r[0] + r[2]) / 2, cy = (r[1] + r[3]) / 2;
  solid(r, h - .045, h);
  if (round) { const t = cyl(cx, cy, w / 2, w / 2, h - .04, h, top, 28); t.scale.z = d / w; cyl(cx, cy, .03, .05, 0, h - .04, legs, 10); cyl(cx, cy, .18, .2, 0, .03, legs, 20); }
  else {
    box(r, h - .045, h, top, { round: .015 });
    for (const [sx, sy] of [[0, 0], [1, 0], [1, 1], [0, 1]]) boxAt(r[0] + 5 + sx * (r[2] - r[0] - 10), r[1] + 5 + sy * (r[3] - r[1] - 10), .05, .05, 0, h - .045, legs);
  }
}
function books(x0, x1, py, y0, depth, alongZ = false) { // a row of books on a shelf
  let t = 0; const len = L(x1 - x0);
  while (t < len - .03) {
    const w = .025 + rnd() * .03, h = .16 + rnd() * .09, mat = M.book[Math.floor(rnd() * M.book.length)];
    const b = new THREE.Mesh(new THREE.BoxGeometry(alongZ ? depth : w, h, alongZ ? w : depth), mat);
    if (alongZ) b.position.set(X(py), y0 + h / 2, Z(x0) + t + w / 2); else b.position.set(X(x0) + t + w / 2, y0 + h / 2, Z(py));
    b.castShadow = true; add(b); t += w + .004;
  }
}
function bed(r, headSide, duvet, { pillow = M.white } = {}) { // headSide: 'e' | 's'
  box(r, .17, .3, M.woodMid, { round: .03 });
  for (const [x, y] of [[r[0] + 4, r[1] + 4], [r[2] - 4, r[1] + 4], [r[2] - 4, r[3] - 4], [r[0] + 4, r[3] - 4]]) boxAt(x, y, .05, .05, 0, .17, M.woodDark);
  const inset = [r[0] + 2, r[1] + 2, r[2] - 2, r[3] - 2];
  box(inset, .3, .5, M.white, { round: .05 });
  // duvet covering the foot two thirds
  const dv = headSide === 'e' ? [r[0] - 1, r[1] - 1, r[2] - (r[2] - r[0]) * .3, r[3] + 1] : [r[0] - 1, r[1] - 1, r[2] + 1, r[3] - (r[3] - r[1]) * .3];
  const duv = box(dv, .44, .58, std({ map: duvet, roughness: 1 }), { round: .05 });
  // pillows
  const hb = headSide === 'e' ? [r[2] - 4, r[1], r[2] + 2, r[3]] : [r[0], r[3] - 4, r[2], r[3] + 2];
  if (headSide === 'e') for (const f of [.27, .73]) boxAt(r[2] - 14, r[1] + (r[3] - r[1]) * f, .32, .5, .5, .64, pillow, .06);
  else for (const f of [.27, .73]) boxAt(r[0] + (r[2] - r[0]) * f, r[3] - 14, .55, .32, .5, .64, pillow, .06);
  box(hb, 0, 1.0, M.woodDark, { round: .02 });
  solid(r, .17, .58); solid(hb, 0, 1.0); return duv;
}
function sofa(r, face, mat = M.blue, cushions = [M.mustard, M.orange]) { // face: 'w' | 'n'
  const back = face === 'w' ? [r[2] - 12, r[1], r[2], r[3]] : [r[0], r[3] - 12, r[2], r[3]];
  const arms = face === 'w' ? [[r[0], r[1], r[2], r[1] + 10], [r[0], r[3] - 10, r[2], r[3]]] : [[r[0], r[1], r[0] + 10, r[3]], [r[2] - 10, r[1], r[2], r[3]]];
  box(r, .17, .42, mat, { round: .06 }); box(back, .17, .85, mat, { round: .06 }); for (const a of arms) box(a, .17, .62, mat, { round: .06 });
  solid(r, .17, .5); solid(back, .17, .85); for (const a of arms) solid(a, .17, .62);
  // seat cushions and throw pillows
  const n = face === 'w' ? 3 : 2;
  for (let i = 0; i < n; i++) {
    if (face === 'w') { const y0 = r[1] + 10 + i * (r[3] - r[1] - 20) / n; box([r[0] + 2, y0 + 1, r[2] - 12, y0 + (r[3] - r[1] - 20) / n - 1], .42, .5, M.blueLight, { round: .04 }); }
    else { const x0 = r[0] + 10 + i * (r[2] - r[0] - 20) / n; box([x0 + 1, r[1] + 2, x0 + (r[2] - r[0] - 20) / n - 1, r[3] - 12], .42, .5, M.blueLight, { round: .04 }); }
  }
  const pil = (px, py, rot, mat2) => { const m = boxAt(px, py, .36, .1, .5, .82, mat2, .05); m.rotation.y = rot; m.rotation.x = face === 'n' ? -.25 : 0; m.rotation.z = face === 'w' ? .25 : 0; };
  if (face === 'w') { pil(r[2] - 17, r[1] + 22, Math.PI / 2, cushions[0]); pil(r[2] - 17, r[1] + 46, Math.PI / 2 + .2, cushions[1]); pil(r[2] - 17, r[3] - 24, Math.PI / 2 - .2, cushions[0]); }
  else { pil(r[0] + 24, r[3] - 17, .15, cushions[1]); pil(r[2] - 26, r[3] - 17, -.1, cushions[0]); }
  for (const [x, y] of [[r[0] + 4, r[1] + 4], [r[2] - 4, r[1] + 4], [r[2] - 4, r[3] - 4], [r[0] + 4, r[3] - 4]]) boxAt(x, y, .05, .05, 0, .17, M.woodDark);
}
function cabinet(r, h, mat = M.woodMid, { top = M.woodLight } = {}) {
  const a = box(r, 0, h, mat, { round: .01 }), b = box([r[0] - .5, r[1] - .5, r[2] + .5, r[3] + .5], h, h + .03, top);
  solid(r, 0, h + .03); if (h > 1.4) occluder(r, a, b);
}

// the outline of the flat: the space south-east of the hall is a neighbour's, so it stays outside
export const FLAT = [[55, 216, 342, 757], [335, 15, 782, 565], [335, 565, 478, 757]];   // the building's outline: living side, bedroom side, hall
// ---------------------------------------------------------------- the forest around the home (as in the concept art)
function forest() {
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), std({ color: '#5b8c3d', roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -3.2; ground.receiveShadow = true; add(ground);
  const geo = new THREE.IcosahedronGeometry(1, 2), trees = M.canopy.map(() => []);
  // distance (metres) from a point to the flat's outline
  const away = (x, z) => Math.min(...FLAT.map(r => Math.hypot(Math.max(X(r[0]) - x, 0, x - X(r[2])), Math.max(Z(r[1]) - z, 0, z - Z(r[3])))));
  for (let i = 0; i < 320; i++) {
    const x = X(-300) + rnd() * L(1400), z = Z(-300) + rnd() * L(1400), s = .7 + rnd() * 1.4, d = away(x, z);
    if (d < s * .9 + .15) continue;
    // trees close to the flat stay below the floor, so they never get in front of the camera
    let y = -2.2 + rnd() * 2.6; if (d < s + 4) y = Math.min(y, -.45 - s * .8);
    trees[Math.floor(rnd() * M.canopy.length)].push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(s, s * .8, s)));
  }
  // one draw for each shade of green
  trees.forEach((list, k) => { const im = new THREE.InstancedMesh(geo, M.canopy[k], list.length); list.forEach((m, i) => im.setMatrixAt(i, m)); im.receiveShadow = true; im.userData.noShadowy = true; add(im); });
  // big painted clouds drifting around the building, at about eye level (it is the 27th floor, after all)
  const cloudTex = [0, 1, 2, 3].map(i => paintedCloud(i));
  for (let i = 0; i < 26; i++) {
    const a = i / 26 * Math.PI * 2 + rnd() * .3, d = 17 + rnd() * 12, w = 10 + rnd() * 7;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex[i % 4], transparent: true, depthWrite: false, fog: false, color: '#e4eaf2' }));   // just under the bloom threshold, so they keep their shape
    s.scale.set(w, w * .5, 1); s.position.set(X(410) + Math.cos(a) * d, -2.4 + rnd() * 2.2, Z(400) + Math.sin(a) * d); s.renderOrder = -1;
    add(s); world.clouds.push({ s, a, d, v: .004 + rnd() * .004 });
  }
  // and low wisps of mist drifting through the treetops, closer in
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2 + rnd() * .4, d = 15 + rnd() * 6, w = 4 + rnd() * 3;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex[i % 4], transparent: true, depthWrite: false, fog: false, opacity: .6, color: '#e4eaf2' }));
    s.scale.set(w, w * .45, 1); s.position.set(X(410) + Math.cos(a) * d, -1.6 + rnd() * 1.4, Z(400) + Math.sin(a) * d); s.renderOrder = -1;
    add(s); world.clouds.push({ s, a, d, v: .008 + rnd() * .006 });
  }
  // outer face of the building, a pale stone plinth below the floor
  const stone = std({ map: TEX.facade, roughness: 1 }), top = std({ color: '#cdbfa8' }); stone.userData.noRoomFx = top.userData.noRoomFx = true;   // outside: always in daylight
  for (const r of FLAT) {
    const w = L(r[2] - r[0]), d = L(r[3] - r[1]), geo = new THREE.BoxGeometry(w, 3.2, d), pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) if (Math.abs(nor.getY(i)) < .5) uv.setXY(i, (Math.abs(nor.getX(i)) > .5 ? pos.getZ(i) : pos.getX(i)) / 1.6, (pos.getY(i) + 1.6) / 1.6);
    const m = new THREE.Mesh(geo, [stone, stone, top, top, stone, stone]); m.position.set(X((r[0] + r[2]) / 2), -1.62, Z((r[1] + r[3]) / 2)); m.receiveShadow = true; add(m);
  }
}

// ---------------------------------------------------------------- build the whole home
export function buildWorld() {
  makeTextures(); if (HIFI) hiTextures(TEX); makeMaterials();
  forest();
  // floors
  const floorTex = { wood: [TEX.wood, [1, 2.4]], carpet: [TEX.carpet, [1, 1]], tile: [TEX.tile, [1, 1]], stone: [TEX.stone, [1, 1]] };
  for (const [id, room] of Object.entries(ROOMS)) for (const f of room.floor) { floorRect(f, ...floorTex[room.mat]); world.floorRects.push({ id, r: f }); }
  for (const d of DOORS) floorRect(d, TEX.wood, [1, 2.4], .001);
  for (const r of FLAT) box(r, -.02, -.005, M.wallTop); // under the walls
  // walls (bathrooms get tiles)
  const wallMat = std({ map: TEX.wall, roughness: .9, bumpMap: TEX.wall.userData.bump || null, bumpScale: 1 }), bathMat = std({ map: TEX.bathWall, roughness: .45, bumpMap: TEX.bathWall.userData.bump || null, bumpScale: 1 });
  const wet = r => (r[0] >= 598 && r[3] <= 165) || (r[0] >= 620 && r[1] >= 295 && r[3] <= 458);
  for (const w of WALLS) buildWall(w, wet(w.r) ? bathMat : wallMat);
  // the front door and inside door leaves
  doorLeaf([385, 738, 445, 744], 2.1, std({ color: '#8a5a34' }), true);  // front door
  doorLeaf([302, 609, 355, 614], 2.05, M.cream);    // living room door, open
  doorLeaf([540, 415, 544, 470], 2.05, M.cream);    // bedroom 2 door, open
  doorLeaf([609, 240, 613, 297], 2.05, M.cream);    // master door, open

  // ---------------- living room, dining area and kitchen (living.js, from the photos)
  buildLiving({ X, Z, L, S, add, box, boxAt, cyl, solid, block, fade, fades, occluder, rug, M, std, rnd, canvasTex, noise, shadowy, world });

  // ---------------- balcony
  { const rail = std({ color: '#3b3440', metalness: .4, roughness: .5 });
    box([87, 219, 335, 223], 1.05, 1.1, rail); for (let x = 90; x <= 332; x += 31) box([x, 219, x + 3, 223], 0, 1.05, rail);
    const gl = box([87, 220, 335, 222], .05, 1.02, M.glass); gl.castShadow = false; block([87, 212, 335, 226]); }
  table([215, 248, 255, 288], .72, M.white, M.black, true); chair(205, 295, Math.PI, M.white); chair(266, 268, Math.PI / 2, M.white);
  flowers(235, 268, .72, 7, [1, 4]);
  plant(110, 245, 1.4); plant(316, 248, 1.2, { pot: M.potCream }); plant(110, 305, .9, { pot: M.potCream }); plant(160, 240, .8);
  for (let x = 120; x < 330; x += 26) { const f = new THREE.Mesh(new THREE.IcosahedronGeometry(.07, 0), M.flower[(x / 26 | 0) % 5]); f.position.set(X(x), 1.16, Z(221)); add(f); }

  // ---------------- hall
  rug([385, 565, 437, 728], TEX.runner);
  cabinet([441, 612, 456, 702], .85, M.woodMid);
  lamp(449, 628, .88, { r: .08, h: .12, stand: .2, light: 1.6, dist: 3.5 });
  plant(372, 726, .9); plant(449, 690, .55, { y0: .88, pot: M.potCream });
  cyl(447, 724, .07, .07, 0, .45, M.terracotta, 12); solid([440, 717, 454, 731], 0, .95, false); for (const a of [0, 1.4, 3]) { const u = cyl(447 + Math.cos(a) * 2, 724 + Math.sin(a) * 2, .012, .012, .3, .95, M.book[(a * 2 | 0) % 7], 6); u.rotation.z = .08 * Math.cos(a); }
  { const l = new THREE.PointLight('#ffcf90', 1.21, 3.5, 1.6); l.position.set(X(590), 2.2, Z(420)); add(l); world.lights.push(l); }
  plant(612, 525, .8, { pot: M.potCream });

  // ---------------- the study (bedroom 2), from the photos (study.js)
  buildStudy({ X, Z, L, S, add, box, boxAt, cyl, solid, fade, fades, occluder, std, canvasTex, shadowy, world, plant, books, M });

  // ---------------- master bedroom
  rug([392, 62, 528, 214], TEX.rugLiving);
  fades([410, 87, 512, 222], .62, () => bed([410, 87, 512, 222], 's', TEX.navyFlower));
  cabinet([378, 198, 405, 224], .5); cabinet([515, 198, 542, 224], .5);
  lamp(391, 210, .53, { r: .09, h: .13, stand: .15 }); lamp(528, 210, .53, { r: .09, h: .13, stand: .15 });
  cabinet([708, 166, 755, 292], 2.1, M.woodMid, { top: M.woodMid });
  world.occluders.at(-1).meshes.push(...[172, 202, 232, 262].map(y => boxAt(707, y + 15, .02, .02, 1.0, 1.15, M.metal.clone())));
  cabinet([545, 48, 598, 72], .8, M.woodLight); boxAt(571, 52, .5, .03, .85, 1.45, std({ color: '#d7e7ef', metalness: .7, roughness: .1 })); solid([546, 49, 596, 54], .83, 1.45, false);
  cabinet([688, 200, 707, 242], 1.12, M.woodLight, { top: M.woodMid });
  for (const y of [.3, .65, .95]) boxAt(687, 221, .02, .12, y, y + .03, M.metal);
  cyl(673, 221, .13, .13, .4, .45, M.mustard, 18); cyl(673, 221, .1, .1, 0, .4, M.woodDark, 10); solid([665, 213, 681, 229], 0, .45);
  plant(374, 60, 1.1); plant(585, 140, .9, { pot: M.potCream });
  { const g = new THREE.Mesh(new THREE.TorusGeometry(.2, .08, 10, 24), std({ color: '#e8b8a0' })); g.rotation.x = -Math.PI / 2; g.position.set(X(660), .08, Z(255)); shadowy(add(g)); const c = cyl(660, 255, .2, .2, 0, .06, std({ color: '#f3d9c8' }), 20); }

  // ---------------- ensuite
  { const t = cyl(637, 84, .17, .14, 0, .4, M.porcelain, 18); t.scale.z = 1.3; boxAt(637, 62, .38, .15, .4, .75, M.porcelain, .03); solid([626, 70, 648, 106], 0, .4); solid([626, 55, 648, 68], 0, .75); }
  cabinet([658, 47, 698, 70], .82, M.white, { top: M.marble }); cyl(678, 58, .13, .1, .85, .9, M.porcelain, 18);
  box([710, 75, 755, 152], 0, .06, M.porcelain); { const gw = box([708, 75, 711, 152], .06, 2.0, M.glass); gw.castShadow = false; } solid([708, 75, 711, 152], 0, 2, false); solid([711, 75, 757, 152], 0, .06);
  cyl(740, 82, .06, .06, 1.9, 1.93, M.metal, 12);

  // ---------------- bathroom
  for (const r of [[631, 303, 738, 311], [631, 339, 738, 347], [631, 303, 638, 347], [731, 303, 738, 347]]) { const m = box(r, 0, .55, M.porcelain, { round: .015 }); solid(r, 0, .55); if (r[1] === 339) fade([631, 300, 738, 347], .55, [m]); }
  box([638, 311, 731, 339], 0, .12, std({ color: '#dceff4', roughness: .2 })); solid([638, 311, 731, 339], 0, .12);
  for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.03 + (i % 3) * .015, 10, 8), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .55, roughness: .1 })); b.position.set(X(650 + i * 9), .15 + (i % 2) * .03, Z(318 + (i * 7) % 18)); add(b); }
  cabinet([733, 360, 756, 398], .82, M.white, { top: M.marble }); cyl(744, 379, .1, .08, .85, .9, M.porcelain, 16);
  { const t = cyl(720, 425, .16, .13, 0, .4, M.porcelain, 18); t.scale.x = 1.3; boxAt(744, 425, .15, .38, .4, .75, M.porcelain, .03); solid([705, 410, 738, 440], 0, .4); solid([738, 410, 755, 440], 0, .75); }
  rug([655, 360, 705, 395], TEX.runner);
  plant(645, 432, .6, { pot: M.potCream });
  { const l = new THREE.PointLight('#fff0d8', 1.38, 3.2, 1.6); l.position.set(X(690), 2.2, Z(380)); add(l); world.lights.push(l); }

  // ---------------- cupboard
  boxAt(698, 509, .58, .58, 0, .86, M.porcelain, .03); { const d = cyl(698, 520, .17, .17, .3, .62, M.black, 20); d.rotation.x = Math.PI / 2; d.position.y = .45; d.position.z = Z(527); }
  occluder([676, 448, 720, 492], cyl(698, 470, .22, .22, 0, 1.7, std({ color: '#d8d2c6' }), 20)); solid([679, 490, 717, 528], 0, .86); solid([680, 456, 716, 488], 0, 1.7);

  // paintings: [x, y, facing, art, width m, height m]  facing: n e s w = the way the picture looks
  const pics = [[363, 660, 'e', 1, .45, .34], [363, 595, 'e', 3, .32, .26],
                [430, 46, 's', 2, .5, .36], [500, 46, 's', 0, .35, .28], [601, 100, 'w', 1, .3, .24]];
  for (const [px, py, f, k, w, h] of pics) {
    const g = new THREE.Group(); g.position.set(X(px), 1.45, Z(py)); g.rotation.y = { s: 0, w: -Math.PI / 2, n: Math.PI, e: Math.PI / 2 }[f]; add(g);
    const fr = new THREE.Mesh(new THREE.BoxGeometry(w + .06, h + .06, .03), M.woodDark); g.add(fr);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std({ map: TEX.art[k], roughness: .9 })); pic.position.z = .016; g.add(pic);
    g.position.x += { e: .03, w: -.03 }[f] || 0; g.position.z += { s: .03, n: -.03 }[f] || 0;
    { const hw = w / 2 / S + 3; occluder(f === 'e' || f === 'w' ? [px - 4, py - hw, px + 4, py + hw] : [px - hw, py - 4, px + hw, py + 4], g); }   // sinks with its wall
  }
  // ---------------- small things everywhere (details.js)
  buildDetails({ X, Z, L, S, add, box, boxAt, cyl, solid, fade, occluder, rug, M, std, canvasTex, shadowy, world, chair, DOORS, TEX });

  // sunbeams through the balcony glass into the living room
  const beamMat = new THREE.MeshBasicMaterial({ map: TEX.beam, color: '#ffe6b8', transparent: true, opacity: .2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  for (const x of [150, 205, 262]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.55, 3.4), beamMat); m.position.set(X(x), 1.3, Z(385)); m.rotation.x = -.72; m.rotation.y = .25; add(m); world.beams.push(m);
  }
  for (const y of [150, 275]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.55, 3.0), beamMat); m.position.set(X(395), 1.2, Z(y)); m.rotation.z = .8; m.rotation.y = Math.PI / 2; add(m); world.beams.push(m);
  }
  // floating dust motes
  const mg = new THREE.BufferGeometry(), N = 420, arr = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const f = world.floorRects[Math.floor(rnd() * world.floorRects.length)].r; arr[i * 3] = X(f[0] + rnd() * (f[2] - f[0])); arr[i * 3 + 1] = .1 + rnd() * 2.1; arr[i * 3 + 2] = Z(f[1] + rnd() * (f[3] - f[1])); }
  mg.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const motes = new THREE.Points(mg, new THREE.PointsMaterial({ map: TEX.glow, size: .05, transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false, color: '#ffe7b0' }));
  add(motes); world.motes.push(motes);
  // fireflies in the trees
  const fg = new THREE.BufferGeometry(), F = 160, fa = new Float32Array(F * 3);
  for (let i = 0; i < F; i++) { let x, z; do { x = X(-150) + rnd() * L(1100); z = Z(-150) + rnd() * L(1050); } while (FLAT.some(r => x > X(r[0]) && x < X(r[2]) && z > Z(r[1]) && z < Z(r[3]))); fa[i * 3] = x; fa[i * 3 + 1] = -1 + rnd() * 2.5; fa[i * 3 + 2] = z; }
  fg.setAttribute('position', new THREE.BufferAttribute(fa, 3));
  const ff = new THREE.Points(fg, new THREE.PointsMaterial({ map: TEX.glow, size: .22, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false, color: '#fff2a0' }));
  add(ff); world.motes.push(ff);
  // a little magic in the air: soft sparkles in gold, pink and mint that drift up slowly
  const sg = new THREE.BufferGeometry(), SN = 260, sa = new Float32Array(SN * 3), sc = new Float32Array(SN * 3), pal = [[1, .88, .55], [1, .7, .82], [.65, 1, .85], [.75, .85, 1]];
  for (let i = 0; i < SN; i++) { const f = world.floorRects[Math.floor(rnd() * world.floorRects.length)].r; sa[i * 3] = X(f[0] + rnd() * (f[2] - f[0])); sa[i * 3 + 1] = rnd() * 2.2; sa[i * 3 + 2] = Z(f[1] + rnd() * (f[3] - f[1])); sc.set(pal[i % 4], i * 3); }
  sg.setAttribute('position', new THREE.BufferAttribute(sa, 3)); sg.setAttribute('color', new THREE.BufferAttribute(sc, 3));
  const sp = new THREE.Points(sg, new THREE.PointsMaterial({ map: TEX.glow, size: .045, vertexColors: true, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false }));
  sp.frustumCulled = false; add(sp); world.motes.push(sp);
  if (!/[?&]noauto/.test(location.search)) autoSolids();
  if (HIFI) add(world.contact = contactShadows({ solids: world.solids, walls: WALLS, X, Z, L }));
  return world;
}

// Anything solid-looking that no hand-made solid covers gets one from its bounding box, so the cats can't walk
// through stool legs, kettles or vases. Leaves, flat pictures, glows, walls/doors and gameplay items are left out.
function autoSolids() {
  const skip = new Set(), add = [], box = new THREE.Box3();
  for (const it of world.items) it.g.traverse(k => skip.add(k));
  for (const w of world.walls) w.g.traverse(k => skip.add(k));
  world.group.updateMatrixWorld(true);
  const green = c => c && c.g > c.r * 1.08 && c.g > c.b * 1.08;
  world.group.traverse(m => {
    if (!m.isMesh || skip.has(m) || m.userData.ghost) return;
    const t = m.geometry.type, mt = m.material;
    if (t === 'PlaneGeometry' || t === 'CircleGeometry' || t === 'ShapeGeometry') return;
    if (mt.depthWrite === false || mt.blending === THREE.AdditiveBlending || mt.opacity < .3) return;
    if ((t === 'SphereGeometry' || t === 'IcosahedronGeometry') && green(mt.color)) return;   // foliage: the cats brush through
    box.setFromObject(m);
    const y0 = Math.max(0, box.min.y), y1 = box.max.y;
    if (y1 - y0 < .06 || y0 > 2.1 || y1 - y0 > 2.3) return;
    const r = [box.min.x / S + CX, box.min.z / S + CY, box.max.x / S + CX, box.max.z / S + CY], w = r[2] - r[0], d = r[3] - r[1];
    if (w > 140 || d > 140 || (w < 1.5 && d < 1.5) || !onFloor((r[0] + r[2]) / 2, (r[1] + r[3]) / 2)) return;
    let n = 0, hit = 0; const yb = Math.min(y1, y0 + .3);
    for (let i = 1; i < 4; i++) for (let j = 1; j < 4; j++) {
      const px = r[0] + w * i / 4, py = r[1] + d * j / 4; n++;
      if (world.solids.some(s => s.y0 < yb && s.y1 > y0 && px >= s.r[0] - 2 && px <= s.r[2] + 2 && py >= s.r[1] - 2 && py <= s.r[3] + 2)) hit++;
    }
    if (hit / n >= .5) return;
    add.push({ r, y0, y1, top: w >= 8 && d >= 8, auto: true });   // thin things (legs, handles) can't be stood on
  });
  world.solids.push(...add);
  world.autoCount = add.length;
}

// ---------------------------------------------------------------- walking
const inR = (r, x, y) => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3];
export function roomAt(px, py) { const f = world.floorRects.find(f => inR(f.r, px, py)); return f ? f.id : null; }
const onFloor = (px, py) => world.floorRects.some(f => inR(f.r, px, py)) || DOORS.some(d => inR(d, px, py));
const pts = (px, py, rad) => [[px, py], [px - rad, py], [px + rad, py], [px, py - rad * .6], [px, py + rad * .6]];
// the highest surface under a point that a cat at height y can stand on (it steps up small bumps)
// (the cat stands on something when any part of its footprint is on it, so it never ends up inside furniture)
export function groundAt(px, py, y, step = .06, rad = 9) {
  if (!onFloor(px, py)) return -1;
  let g = 0;
  for (const s of world.solids) if (s.top && s.y1 <= y + step && s.y1 > g && pts(px, py, rad).some(([x, z]) => inR(s.r, x, z))) g = s.y1;
  return g;
}
// is a body from height y to y + h (metres) in the way of anything at this spot?
export function blocked(px, py, y, h, rad = 9) {
  for (const [x, z] of pts(px, py, rad)) {
    if (!onFloor(x, z)) return true;
    for (const s of world.solids) if (s.y0 < y + h && s.y1 > y + .02 && inR(s.r, x, z)) return true;
  }
  return false;
}
export const free = (px, py, y = 0) => !blocked(px, py, y, .28);
// is a point (metres) inside something solid, or outside the home? (keeps the low camera out of furniture)
export function camHit(x, z, y) {
  const px = x / S + CX, py = z / S + CY;
  if (!onFloor(px, py)) return true;
  return world.solids.some(s => s.y0 < y + .06 && s.y1 > y - .06 && inR(s.r, px, py));
}
