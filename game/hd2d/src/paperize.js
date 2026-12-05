// Things the cats can move, push, swipe or carry are drawn as flat paper cut-outs with a thick white
// border, like stickers standing in the 3D home, so they stand apart from the furniture at a glance.
// Each one is made at start-up from its own 3D model: rendered once from the front, outlined on a
// 2D canvas, then shown on a card that always turns to face the camera (like the cats and dolls).
import * as THREE from 'three';

const lin2srgb = v => v <= .0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - .055;
const LUT = new Uint8ClampedArray(256);
for (let i = 0; i < 256; i++) LUT[i] = Math.round(255 * lin2srgb(Math.min(1, i / 255 * 1.08)));

export function makePaperItems({ renderer, scene, TEX }) {
  const cap = new THREE.Scene();
  cap.environment = scene.environment; cap.environmentIntensity = .55;
  cap.add(new THREE.HemisphereLight('#ffffff', '#d8c8b4', 1.7));
  const key = new THREE.DirectionalLight('#fff6e8', 2.4); key.position.set(-1.2, 2.4, 2); cap.add(key);
  const rim = new THREE.DirectionalLight('#ffffff', .7); rim.position.set(1.5, 1, -1); cap.add(rim);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, .01, 20);
  const bb = new THREE.Box3(), v = new THREE.Vector3(), cards = [];

  function paperize(it) {
    const g = it.g, src = g.clone(true);
    src.position.set(0, 0, 0); src.updateMatrixWorld(true);
    src.traverse(k => { if (k.isMesh) k.visible = true; });
    bb.setFromObject(src);
    if (bb.isEmpty()) return null;
    const size = bb.getSize(new THREE.Vector3()), ctr = bb.getCenter(new THREE.Vector3());
    // flat things (a wrapper, a remote) are seen more from above so they still read
    const flat = size.y / Math.max(size.x, size.z, .01), el = flat < .25 ? .95 : flat < .45 ? .6 : .3;
    const dir = new THREE.Vector3(0, Math.sin(el), Math.cos(el));
    cam.position.copy(ctr).addScaledVector(dir, 5); cam.lookAt(ctr); cam.updateMatrixWorld(true);
    // extent of the box as the camera sees it
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < 8; i++) {
      v.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).applyMatrix4(cam.matrixWorldInverse);
      x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y);
    }
    const W = x1 - x0, H = y1 - y0, ppm = Math.min(1100, 220 / Math.max(W, H));   // pixels per metre
    const border = Math.max(3, Math.round(.011 * ppm)), line = Math.max(1.5, border * .28), pad = Math.ceil(border + line + 2);
    const w = Math.ceil(W * ppm), h = Math.ceil(H * ppm), SS = 2;
    Object.assign(cam, { left: x0, right: x1, top: y1, bottom: y0 }); cam.updateProjectionMatrix();
    // render the model alone, twice the size, into a texture and read it back
    const rt = new THREE.WebGLRenderTarget(w * SS, h * SS, { type: THREE.UnsignedByteType });
    cap.add(src);
    const prevRT = renderer.getRenderTarget(), prevC = renderer.getClearColor(new THREE.Color()), prevA = renderer.getClearAlpha(), prevSh = renderer.shadowMap.enabled;
    renderer.shadowMap.enabled = false; renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(cap, cam);
    const px = new Uint8Array(w * SS * h * SS * 4); renderer.readRenderTargetPixels(rt, 0, 0, w * SS, h * SS, px);
    renderer.setRenderTarget(prevRT); renderer.setClearColor(prevC, prevA); renderer.shadowMap.enabled = prevSh;
    cap.remove(src); rt.dispose();
    // flip, un-premultiply and convert to sRGB
    const big = document.createElement('canvas'); big.width = w * SS; big.height = h * SS;
    const bc = big.getContext('2d'), id = bc.createImageData(w * SS, h * SS);
    for (let y = 0; y < h * SS; y++) for (let x = 0; x < w * SS; x++) {
      const s = ((h * SS - 1 - y) * w * SS + x) * 4, d = (y * w * SS + x) * 4, a = px[s + 3];
      if (!a) continue;
      const k = 255 / a;
      id.data[d] = LUT[Math.min(255, px[s] * k) | 0]; id.data[d + 1] = LUT[Math.min(255, px[s + 1] * k) | 0]; id.data[d + 2] = LUT[Math.min(255, px[s + 2] * k) | 0];
      id.data[d + 3] = a > 40 ? 255 : a * 6;
    }
    bc.putImageData(id, 0, 0);
    // the sticker: a soft brown edge, a thick white border, then the picture
    const CW = w + pad * 2, CH = h + pad * 2;
    const sil = (col) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d'); k.drawImage(big, 0, 0, w, h); k.globalCompositeOperation = 'source-in'; k.fillStyle = col; k.fillRect(0, 0, w, h); return c; };
    const white = sil('#fffdf6'), edge = sil('rgba(78,52,32,.9)');
    const out = document.createElement('canvas'); out.width = CW; out.height = CH; const o = out.getContext('2d');
    const ring = (img, r) => { for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; o.drawImage(img, pad + Math.cos(a) * r, pad + Math.sin(a) * r); } };
    ring(edge, border + line); ring(white, border); ring(white, border * .5);
    o.drawImage(big, pad, pad, w, h);
    const tex = new THREE.CanvasTexture(out); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    // the card
    const mW = CW / ppm, mH = CH / ppm, mPad = pad / ppm;
    const geo = new THREE.PlaneGeometry(mW, mH); geo.translate(0, mH / 2 - mPad, 0);
    const mat = new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: .22, roughness: 1, alphaTest: .45, transparent: true, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = true; mesh.userData.paper = true;
    mesh.rotation.x = -Math.max(0, el - .35) * 1.1;   // flat things lean back and lie on what they're on, like a sticker
    mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: .45 });
    const pivot = new THREE.Group(); pivot.add(mesh); pivot.userData.paper = true;
    // stand it at the front of the model's footprint so it doesn't sink into what's behind
    pivot.position.set(ctr.x, bb.min.y, ctr.z);
    // a soft shadow on whatever it stands on
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: TEX.blob, transparent: true, depthWrite: false, opacity: .7 }));
    sh.rotation.x = -Math.PI / 2; sh.position.set(ctr.x, bb.min.y + .006, ctr.z); sh.scale.set(Math.max(.1, size.x * 1.5), Math.max(.07, size.z * 1.5 + .04), 1); sh.userData.paper = true;
    for (const k of g.children) k.visible = false;
    g.add(pivot, sh);
    it.card = { pivot, mesh, sh, h: mH - mPad * 2 };
    cards.push(it);
    return it.card;
  }
  return {
    paperize, cards,
    // turn every card to the camera; hide the shadow while a thing is in the air or in a cat's mouth
    update(yaw, pitch) {
      for (const it of cards) {
        const c = it.card, g = it.g;
        if (!g.visible) continue;
        c.pivot.rotation.set(-pitch * .25, yaw - g.rotation.y, 0, 'YXZ');
        c.sh.visible = !it.fly && !it.held && !it.glide;
      }
    },
  };
}
