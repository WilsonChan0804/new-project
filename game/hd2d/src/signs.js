// Way-finding: at every doorway of the room the cat is in, glowing arrows on the floor point the way
// out, with a little sign naming the room on the other side.
import * as THREE from 'three';

const SHORT = { living: 'Living Room', master: 'Bedroom' };

export function makeDoorSigns({ scene, ROOMS, DOORS, X, Z, S }) {
  const near = (a, b, m) => a[0] - m <= b[2] && b[0] - m <= a[2] && a[1] - m <= b[3] && b[1] - m <= a[3];
  const chevTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const path = () => { g.beginPath(); g.moveTo(14, 98); g.lineTo(64, 40); g.lineTo(114, 98); g.lineTo(90, 112); g.lineTo(64, 80); g.lineTo(38, 112); g.closePath(); };
    g.shadowColor = 'rgba(255,214,120,.9)'; g.shadowBlur = 16; g.fillStyle = '#fff3c4'; path(); g.fill();
    g.shadowBlur = 0; g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = '#a8662a'; path(); g.stroke();
    g.fillStyle = '#ffd25e'; path(); g.fill();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  function label(text) {
    const c = document.createElement('canvas'), g = c.getContext('2d'), F = 'bold 44px Fredoka, "Trebuchet MS", sans-serif';
    g.font = F; const w = Math.ceil(g.measureText(text).width) + 104; c.width = w; c.height = 84;
    g.font = F; g.fillStyle = 'rgba(70,44,24,.35)'; g.beginPath(); g.roundRect(4, 8, w - 8, 72, 36); g.fill();
    g.fillStyle = '#fff8e6'; g.strokeStyle = '#8a5a2e'; g.lineWidth = 6; g.beginPath(); g.roundRect(4, 4, w - 8, 70, 35); g.fill(); g.stroke();
    g.fillStyle = '#e8a33a'; g.beginPath(); g.moveTo(w - 50, 22); g.lineTo(w - 26, 39); g.lineTo(w - 50, 56); g.closePath(); g.fill();
    g.fillStyle = '#5a3a20'; g.textBaseline = 'middle'; g.fillText(text, 26, 41);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, opacity: 0 }));
    sp.renderOrder = 29; sp.userData.aspect = w / 84; sp.center.set(.5, 0); return sp;
  }
  const signs = [];
  DOORS.forEach(d => {
    const rooms = Object.entries(ROOMS).filter(([, r]) => r.floor.some(f => near(f, d, 8)));
    const cx = (d[0] + d[2]) / 2, cy = (d[1] + d[3]) / 2, alongX = d[2] - d[0] < d[3] - d[1];   // the way through
    for (const [from, rf] of rooms) for (const [to, rt] of rooms) {
      if (from === to) continue;
      const f = rt.floor.find(f => near(f, d, 8)), tx = (f[0] + f[2]) / 2, ty = (f[1] + f[3]) / 2;
      const dx = alongX ? Math.sign(tx - cx) : 0, dy = alongX ? 0 : Math.sign(ty - cy);
      const g = new THREE.Group(); g.position.set(X(cx - dx * 16), .018, Z(cy - dy * 16)); g.rotation.y = Math.atan2(-dx, -dy); scene.add(g);
      const chev = [0, 1, 2].map(() => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(.3, .3), new THREE.MeshBasicMaterial({ map: chevTex, transparent: true, depthWrite: false, opacity: 0 }));
        m.rotation.x = -Math.PI / 2; m.renderOrder = 4; m.material.userData.noRoomFx = true; g.add(m); return m;
      });
      const sp = label(SHORT[to] || ROOMS[to].name); sp.position.set(X(cx + dx * 4), .42, Z(cy + dy * 4)); scene.add(sp);
      signs.push({ from, to, g, chev, sp, cx, cy, o: 0 });
    }
  });
  let t = 0;
  return {
    signs,
    // room: where the cat is; on: show them at all (not during the party or a talk); cat: plan px; camPos: for the sign size
    update(dt, room, on, cat, camPos) {
      t += dt;
      for (const s of signs) {
        const want = on && s.from === room ? 1 : 0;
        s.o += (want - s.o) * Math.min(1, dt * 4);
        const vis = s.o > .02; s.g.visible = vis; s.sp.visible = vis;
        if (!vis) continue;
        const dist = Math.hypot(cat[0] - s.cx, cat[1] - s.cy) * S, close = Math.min(1, Math.max(.35, 1.6 - dist * .25));
        s.chev.forEach((m, i) => {
          const k = (t * .7 + i / 3) % 1;               // each chevron slides out through the door and fades
          m.position.z = .15 - k * .6; m.material.opacity = s.o * close * Math.min(1, Math.sin(k * Math.PI) * 1.6);
        });
        s.sp.material.opacity = s.o * Math.min(1, close + .25);
        const h = camPos ? Math.min(.17, s.sp.position.distanceTo(camPos) * .038) : .14;
        s.sp.scale.set(h * s.sp.userData.aspect, h, 1);
      }
    },
  };
}
