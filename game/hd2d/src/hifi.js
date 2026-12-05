// Higher fidelity: smooth high-resolution surface textures with bump maps, soft contact
// shadows under furniture and along the walls, and image-based lighting.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

let seed = 99;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export const hex = (c, a = 1) => { const k = new THREE.Color(c); return `rgba(${k.r * 255 | 0},${k.g * 255 | 0},${k.b * 255 | 0},${a})`; };
const vary = (c, k) => { const x = new THREE.Color(c); x.offsetHSL((rnd() - .5) * .01, (rnd() - .5) * .04, (rnd() - .5) * k); return '#' + x.getHexString(); };

// fine per-pixel grain, so nothing looks flat
export function grain(c, amt = 5, mono = true) {
  const g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height), a = d.data;
  for (let i = 0; i < a.length; i += 4) {
    const n = (Math.random() - .5) * 2 * amt;
    a[i] += n; a[i + 1] += mono ? n : (Math.random() - .5) * 2 * amt; a[i + 2] += mono ? n : (Math.random() - .5) * 2 * amt;
  }
  g.putImageData(d, 0, 0); return c;
}
// small pixel textures drawn elsewhere: enlarge smoothly, then add grain
export function upscale(src, max = 256, amt = 4) {
  const w = src.width, h = src.height, k = Math.max(1, Math.min(8, Math.floor(max / Math.max(w, h))));
  if (k === 1) return grain(src, amt);
  const c = mk(w * k, h * k), g = c.getContext('2d');
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  // two steps look softer than one big bilinear jump
  const m = mk(w * 2, h * 2), mg = m.getContext('2d'); mg.imageSmoothingEnabled = false; mg.drawImage(src, 0, 0, w * 2, h * 2);
  g.drawImage(m, 0, 0, w * k, h * k);
  return grain(c, amt);
}
function texOf(c, srgb = true) {
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
// a colour canvas and a matching height canvas drawn together
function pair(w, h, draw) {
  const c = mk(w, h), b = mk(w, h), g = c.getContext('2d'), gb = b.getContext('2d');
  gb.fillStyle = '#fff'; gb.fillRect(0, 0, w, h);
  draw(g, gb, w, h);
  const map = texOf(c), bump = texOf(b, false);
  map.userData.bump = bump; return map;
}
function wavyGrain(g, x0, x1, y0, y1, col, n, amp = 3) {
  for (let i = 0; i < n; i++) {
    const x = x0 + rnd() * (x1 - x0), ph = rnd() * 6, f = .01 + rnd() * .03;
    g.strokeStyle = col(rnd()); g.lineWidth = .6 + rnd() * 1.4; g.beginPath();
    for (let y = y0; y <= y1; y += 6) { const xx = x + Math.sin(y * f + ph) * amp; y === y0 ? g.moveTo(xx, y) : g.lineTo(xx, y); }
    g.stroke();
  }
}

export function hiTextures(TEX) {
  // pale oak planks running north-south: 1 m x 2.4 m, five planks across
  TEX.wood = pair(320, 768, (g, b, w, h) => {
    const base = ['#e0bc8c', '#d8b081', '#e6c597', '#d4a874', '#ddb686', '#e3c091'];
    for (let col = 0; col < 5; col++) {
      let y = -rnd() * 300 | 0; const x0 = col * 64;
      while (y < h) {
        const len = 260 + rnd() * 260 | 0, c = vary(base[rnd() * base.length | 0], .03);
        g.save(); g.beginPath(); g.rect(x0, y, 64, len); g.clip();
        const gr = g.createLinearGradient(x0, 0, x0 + 64, 0); gr.addColorStop(0, vary(c, .02)); gr.addColorStop(1, vary(c, .02));
        g.fillStyle = gr; g.fillRect(x0, y, 64, len);
        wavyGrain(g, x0 - 4, x0 + 68, y, y + len, r => r < .5 ? 'rgba(150,100,55,.13)' : 'rgba(255,240,215,.12)', 34, 2.5);
        if (rnd() < .35) { // a knot
          const kx = x0 + 12 + rnd() * 40, ky = y + 30 + rnd() * (len - 60);
          for (let r = 9; r > 1; r -= 2) { g.strokeStyle = `rgba(130,80,40,${.1 + (9 - r) * .03})`; g.lineWidth = 1.2; g.beginPath(); g.ellipse(kx, ky, r * .7, r * 1.6, 0, 0, 7); g.stroke(); }
        }
        g.restore();
        g.fillStyle = 'rgba(110,75,45,.55)'; g.fillRect(x0, y + len - 2, 64, 2); b.fillStyle = '#000'; b.fillRect(x0, y + len - 2, 64, 2);
        y += len;
      }
      g.fillStyle = 'rgba(110,75,45,.6)'; g.fillRect(x0 + 62, 0, 2, h); g.fillStyle = 'rgba(255,245,225,.25)'; g.fillRect(x0, 0, 1, h);
      b.fillStyle = '#000'; b.fillRect(x0 + 62, 0, 2, h);
    }
    grain(g.canvas, 4);
  });
  TEX.carpet = pair(256, 256, (g, b, w, h) => {
    g.fillStyle = '#d9c8b0'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { g.fillStyle = rnd() < .5 ? 'rgba(160,135,105,.10)' : 'rgba(255,250,235,.10)'; const x = rnd() * w, y = rnd() * h; g.fillRect(x, y, 1 + rnd() * 3, 1 + rnd() * 3); }
    grain(g.canvas, 12);
    for (let i = 0; i < 3000; i++) { b.fillStyle = `rgba(0,0,0,${rnd() * .25})`; b.fillRect(rnd() * w, rnd() * h, 2, 2); }
  });
  // glossy blue bathroom tiles, 4 x 4 a metre
  TEX.tile = pair(512, 512, (g, b, w, h) => {
    g.fillStyle = '#e3e8ea'; g.fillRect(0, 0, w, h); grain(g.canvas, 5);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const c = ['#8fc1d4', '#9ccbdc', '#86b8cc', '#a6d2e0'][rnd() * 4 | 0], X0 = x * 128 + 4, Y0 = y * 128 + 4, S = 120;
      const gr = g.createLinearGradient(X0, Y0, X0 + S, Y0 + S); gr.addColorStop(0, vary(c, .05)); gr.addColorStop(.5, c); gr.addColorStop(1, vary(c, -.04));
      g.fillStyle = gr; g.beginPath(); g.roundRect(X0, Y0, S, S, 6); g.fill();
      g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(X0 + 4, Y0 + 3, S - 8, 3);
      g.fillStyle = 'rgba(0,30,50,.12)'; g.fillRect(X0 + 4, Y0 + S - 4, S - 8, 3);
      for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${rnd() * .08})`; g.beginPath(); g.arc(X0 + rnd() * S, Y0 + rnd() * S, 2 + rnd() * 8, 0, 7); g.fill(); }
      b.fillStyle = '#000'; b.fillRect(x * 128, y * 128, 128, 4); b.fillRect(x * 128, y * 128, 4, 128);
    }
    grain(g.canvas, 3);
  });
  TEX.stone = pair(512, 512, (g, b, w, h) => {
    g.fillStyle = '#a99d8c'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) {
      const c = ['#cbbfac', '#c3b7a3', '#d2c7b5'][rnd() * 3 | 0], X0 = x * 256 + 3, Y0 = y * 256 + 3;
      g.fillStyle = c; g.fillRect(X0, Y0, 250, 250);
      for (let i = 0; i < 160; i++) { g.fillStyle = rnd() < .5 ? 'rgba(120,105,85,.07)' : 'rgba(255,250,240,.08)'; g.beginPath(); g.arc(X0 + rnd() * 250, Y0 + rnd() * 250, 3 + rnd() * 20, 0, 7); g.fill(); }
      b.fillStyle = '#000'; b.fillRect(x * 256, y * 256, 256, 3); b.fillRect(x * 256, y * 256, 3, 256);
    }
    grain(g.canvas, 10);
  });
  // warm white paint over a white skirting board: 1 m x 2.4 m
  TEX.wall = pair(128, 308, (g, b, w, h) => {
    g.fillStyle = '#f1ede6'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); const x = rnd() * w, y = rnd() * 288, r = 10 + rnd() * 40;
      g.fillStyle = rnd() < .5 ? 'rgba(220,210,195,.12)' : 'rgba(255,255,250,.14)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    grain(g.canvas, 3);
    const sk = g.createLinearGradient(0, 286, 0, 308); sk.addColorStop(0, '#c9c3b8'); sk.addColorStop(.12, '#fdfcf9'); sk.addColorStop(.5, '#f6f3ee'); sk.addColorStop(.92, '#e9e5de'); sk.addColorStop(1, '#d8d2c8');
    g.fillStyle = sk; g.fillRect(0, 286, w, 22);
    b.fillStyle = '#888'; b.fillRect(0, 286, w, 2);
  });
  TEX.bathWall = pair(128, 308, (g, b, w, h) => {
    g.fillStyle = '#f4efe4'; g.fillRect(0, 0, w, 160); grain(g.canvas, 3);
    g.fillStyle = '#e6eef0'; g.fillRect(0, 160, w, h - 160);
    for (let row = 0, y = 160; y < h; y += 24, row++) for (let x = -32; x < w; x += 32) {
      const X0 = x + (row % 2) * 16 + 1, c = (x / 32 + row) % 2 ? '#dfeef2' : '#cfe5ec';
      const gr = g.createLinearGradient(0, y, 0, y + 22); gr.addColorStop(0, vary(c, .04)); gr.addColorStop(1, vary(c, -.03));
      g.fillStyle = gr; g.beginPath(); g.roundRect(X0, y + 1, 30, 22, 2); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(X0 + 2, y + 2, 26, 1);
      b.fillStyle = '#000'; b.fillRect(X0 - 1, y, 32, 1); b.fillRect(X0 - 1, y, 1, 24);
    }
  });
  const flowers = (g, w, h, n, petal, centre, R) => {
    for (let i = 0; i < n; i++) {
      const x = rnd() * w, y = rnd() * h, r = R * (.8 + rnd() * .4), rot = rnd() * 3;
      for (const [ox, oy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) {
        g.save(); g.translate(x + ox, y + oy); g.rotate(rot);
        for (let k = 0; k < 8; k++) { g.rotate(Math.PI / 4); g.fillStyle = 'rgba(0,0,0,.08)'; g.beginPath(); g.ellipse(r * .55 + 1, 1.5, r * .5, r * .2, 0, 0, 7); g.fill(); g.fillStyle = petal; g.beginPath(); g.ellipse(r * .55, 0, r * .5, r * .2, 0, 0, 7); g.fill(); }
        g.fillStyle = centre; g.beginPath(); g.arc(0, 0, r * .28, 0, 7); g.fill(); g.restore();
      }
    }
  };
  TEX.daisy = texOf((() => { const c = mk(256, 256), g = c.getContext('2d'); g.fillStyle = '#9fb59a'; g.fillRect(0, 0, 256, 256); grain(c, 6);
    flowers(g, 256, 256, 14, '#fbf8ef', '#e8b93a', 15); return grain(c, 3); })());
  TEX.navyFlower = texOf((() => { const c = mk(256, 256), g = c.getContext('2d'); g.fillStyle = '#2d3f73'; g.fillRect(0, 0, 256, 256); grain(c, 6);
    flowers(g, 256, 256, 12, '#e9cf8a', '#f6eed2', 17); return grain(c, 3); })());
  // the cream Berber rug with navy diamonds: woolly lines
  TEX.rugLiving = texOf((() => { const c = mk(512, 512), g = c.getContext('2d'); g.fillStyle = '#efe6d3'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9000; i++) { g.fillStyle = rnd() < .5 ? 'rgba(190,175,150,.12)' : 'rgba(255,252,242,.15)'; g.beginPath(); g.arc(rnd() * 512, rnd() * 512, 1 + rnd() * 2.5, 0, 7); g.fill(); }
    g.lineCap = 'round';
    for (let i = -512; i < 1024; i += 128) for (const dir of [1, -1]) for (let t = 0; t < 1; t += .004) {
      const x0 = dir > 0 ? i : i + 512, x = x0 + dir * t * 512 + (rnd() - .5) * 5, y = t * 512 + (rnd() - .5) * 5;
      g.strokeStyle = `rgba(${40 + rnd() * 20},${55 + rnd() * 20},${95 + rnd() * 25},${.5 + rnd() * .4})`; g.lineWidth = 2 + rnd() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - .5) * 8, y + (rnd() - .5) * 8); g.stroke();
    }
    g.fillStyle = '#33476b'; for (const [x, y, w, h] of [[0, 0, 512, 18], [0, 494, 512, 18], [0, 0, 18, 512], [494, 0, 18, 512]]) g.fillRect(x, y, w, h);
    return grain(c, 10); })());
  return TEX;
}

// soft dark halos on the floor around everything that stands on it, and along the foot of
// every wall: the shading real rooms have in their corners (cheap ambient occlusion)
export function contactShadows({ solids, walls, X, Z, L, skip = () => false }) {
  const pos = [], col = [], idx = [];
  function quad(r, m, a, y) {
    const xs = [r[0] - m, r[0] - m * .45, r[0], r[2], r[2] + m * .45, r[2] + m], zs = [r[1] - m, r[1] - m * .45, r[1], r[3], r[3] + m * .45, r[3] + m];
    const k = [0, .28, 1, 1, .28, 0], base = pos.length / 3;
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { pos.push(X(xs[i]), y, Z(zs[j])); col.push(1, 1, 1, a * k[i] * k[j]); }
    for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const q = base + j * 6 + i; idx.push(q, q + 6, q + 1, q + 1, q + 6, q + 7); }
  }
  for (const s of solids) {
    const w = s.r[2] - s.r[0], d = s.r[3] - s.r[1];
    if (s.y0 > .03 || s.y1 < .08 || w * d < 90 || w > 400 || d > 400 || skip(s)) continue;
    quad(s.r, Math.max(6, Math.min(16, Math.min(w, d) * .4)), s.y1 > 1.2 ? .55 : .45, .015);
  }
  for (const wl of walls) quad(wl.r, 20, .4, .006);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  geo.setIndex(idx);
  const mat = new THREE.MeshBasicMaterial({ color: '#1c120a', vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const m = new THREE.Mesh(geo, mat); m.renderOrder = 1; m.frustumCulled = false; return m;
}

// gentle image-based lighting, so glossy and metal things catch reflections
export function environment(renderer, scene) {
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .2;
}
