/* Reference unit plans: the office's DWG (Unit_Plans, 2026-11) traced to the
 * wall centrelines (m, x to the right, y down the page, the façade at the top),
 * each checked against its saleable-area outline (LWK-CAL-SFA). Their doors,
 * bathrooms and kitchens corrected so that each is usable; what was changed is
 * in `fixes`. The fittings and furniture written out (not generated). */
import { exactExtras } from "./unitcore.js";
const R = (id, kind, name, x, y, w, h, o) => Object.assign({ id, kind, name, x, y, w, h }, o || {});
const F = (kind, x, y, w, h, rot = 0) => ({ kind, x, y, w, h, rot });
const SRC = "Reference plans (DWG, 2026-11)";

const REF0 = {
  /* the studio (u11 in the drawing, 254 ft²): one room on the curtain wall, the bath and open kitchen behind */
  "REF-S1": {
    name: "Studio (254 ft²) · reference", type: "studio", ref: true, src: SRC + ", studio 254 ft²", xFace: 1,
    wall: 0.25, party: 0.25, part: 0.15, facade: "n", partySides: ["w", "e", "s"],
    rooms: [R("l", "LD", "Living / bed", 0, 0, 3.5, 1.375, { space: "l" }), R("l2", "LD", "Living / bed", 0, 1.375, 3.5, 2.05, { space: "l" }), R("b", "BATH", "Bath", 0, 3.425, 1.575, 2.2),
      R("h", "LOBBY", "", 1.575, 3.425, 1.925, 1.225, { space: "h" }), R("h2", "LOBBY", "", 1.575, 4.65, 1.775, 0.975, { space: "h" })],
    zones: [{ kind: "OKIT", x: 0, y: 1.9, w: 1.575, h: 1.525 }],
    walls: { "l:n": { f: "cw" }, "l:w": { kind: "ext" }, "b:s": { t: 0.1 }, "h2:s": { t: 0.1, kind: "ext" } },
    extras: [{ kind: "acp", x: 0.607, y: -1.475, w: 0.57, h: 1.4 }, { kind: "up", x: 1.177, y: -1.625, w: 0.97, h: 1.55 }, { kind: "bal", x: 2.147, y: -1.555, w: 1.353, h: 1.48 }],
    doors: [{ room: "h2", side: "s", at: 0.1, w: 0.95, hinge: "end", swing: "in", entry: true },
      { room: "l", side: "n", at: 2.05, w: 1.35, type: "sliding2" },
      { room: "b", side: "e", at: 0.1, w: 0.7, hinge: "start", swing: "in" }],
    windows: [],
    fixtures: [F("counter", 0.125, 2.75, 1.375, 0.6, 180), F("fridge", 2.8, 2.75, 0.6, 0.65, 90), F("shoe", 2.8, 4.0, 0.6, 0.6, 90),
      F("basin", 0.125, 3.55, 0.45, 0.5, 270), F("wc", 0.125, 4.15, 0.65, 0.4, 270), F("shower", 0.125, 4.7, 1.375, 0.875),
      F("bed", 0.125, 0.1, 1.9, 1.35, 270), F("wardrobe", 2.85, 1.45, 0.55, 1.2, 90), F("dining", 1.95, 2.05, 0.8, 0.6)],
    fixes: ["the bed off the balcony door (it stood across half of it)", "the bathroom door drawn (an opening only), swinging in clear of the WC",
      "the WC and basin side by side on one wall, the shower at the far end", "the wardrobe 550 deep (350)", "the utility platform 1.5 m² (1.494), so that it is exempted"],
  },
  /* the 1-bedroom (u14, 295 ft²; u04 is its mirror): living / dining and open kitchen on the west, the bedroom on the façade, the bath behind it */
  "REF-1A": {
    name: "1-bedroom (295 ft²) · reference", type: "1R", ref: true, src: SRC + ", 1-bedroom 295 ft² (u04 / u14)", xFace: 1,
    wall: 0.15, party: 0.25, part: 0.075, facade: "n", partySides: ["w", "e", "s"],
    rooms: [R("l", "LD", "Living / dining", 0, 0, 2.5125, 3.315, { space: "l" }), R("k", "LD", "Living / dining", 0, 3.315, 1.6375, 1.26, { space: "l" }),
      R("h", "LOBBY", "", 1.6375, 3.315, 1.1875, 1.835, { space: "h" }), R("n", "LOBBY", "", 2.5125, 2.6, 0.6875, 0.715, { space: "h" }),
      R("h3", "LOBBY", "", 1.2, 4.575, 0.4375, 0.575, { space: "h" }), R("m", "MBR", "Bedroom", 2.5125, 0, 2.2625, 2.6),
      R("b", "BATH", "Bath", 3.2, 2.6, 1.575, 1.515, { space: "b" }), R("b2", "BATH", "Bath", 2.825, 3.315, 0.375, 0.8, { space: "b" }), R("b3", "BATH", "Bath", 3.575, 4.115, 1.2, 0.985, { space: "b" })],
    zones: [{ kind: "OKIT", x: 0, y: 3.0, w: 1.6375, h: 1.575 }],
    walls: { "m:n": { f: "cw" }, "k:s": { kind: "ext", t: 0.25 }, "h:s": { kind: "ext", t: 0.1 }, "h3:s": { kind: "ext", t: 0.1 }, "b3:s": { kind: "ext", t: 0.2 }, "b:e": { t: 0.15 }, "b3:e": { t: 0.15 },
      "b3:w": { kind: "ext", t: 0.1 }, "b2:s": { kind: "ext", t: 0.1 }, "b:s": { kind: "ext", t: 0.1 }, "h:e": { kind: "ext", t: 0.1 } },
    extras: [{ kind: "bal", x: 0.063, y: -1.36, w: 1.557, h: 1.285 }, { kind: "up", x: 1.62, y: -1.625, w: 0.968, h: 1.55 }, { kind: "acp", x: 2.588, y: -1.475, w: 0.57, h: 1.4 }],
    doors: [{ room: "h", side: "s", at: 0.05, w: 1.0, hinge: "start", swing: "in", entry: true },
      { room: "l", side: "n", at: 1.0, w: 0.85, type: "sliding2" },
      { room: "m", side: "w", at: 1.55, w: 0.8, hinge: "end", swing: "in" },
      { room: "b2", side: "w", at: 0.05, w: 0.7, hinge: "start", swing: "in" }],
    windows: [{ room: "l", side: "n", at: 0.15, w: 0.7 }],
    fixtures: [F("sofa", 0.125, 0.15, 0.85, 1.5, 270), F("tv", 2.1, 0.25, 0.35, 1.2, 90), F("dining", 0.3, 2.15, 1.2, 0.65),
      F("counter", 0.125, 3.85, 1.475, 0.6, 180), F("fridge", 2.55, 2.65, 0.6, 0.6), F("shoe", 1.3, 4.65, 0.3, 0.45, 270),
      F("bed", 2.6, 0.075, 1.97, 1.35, 90), F("wardrobe", 3.45, 2.0, 1.2, 0.6, 180),
      F("basin", 4.25, 2.7, 0.45, 0.55, 90), F("wc", 4.05, 3.45, 0.65, 0.4, 90), F("shower", 3.625, 4.15, 1.075, 0.85)],
    fixes: ["the balcony door moved clear of the sofa and the TV unit (600 mm in front of it)", "the wardrobe moved clear of the bedroom door's swing (they overlapped)", "the bathroom door from the lobby swinging in clear of the WC and basin",
      "the WC and basin side by side on the party wall (one plumbing wall), the shower at the far end", "the utility platform 1.5 m² (1.494), so that it is exempted"],
  },
};

/* the larger plans written in the drawing's own millimetres (x to the right, y down from the top of the unit's box):
   rooms and fittings as corners [x0, y0, x1, y1], doors and windows by where they start and end along their side;
   `mm` is the point that becomes the plan's origin */
const Rm = (id, kind, name, x0, y0, x1, y1, o) => Object.assign({ id, kind, name, _mm: [x0, y0, x1, y1] }, o || {});
const Fm = (kind, x0, y0, x1, y1, rot = 0) => ({ kind, _mm: [x0, y0, x1, y1], rot });
const Xm = (kind, x0, y0, x1, y1, o) => Object.assign({ kind, _mm: [x0, y0, x1, y1] }, o || {});
const Pm = (id, kind, name, pts, o) => Object.assign({ id, kind, name, _pts: pts }, o || {});
const Dm = (room, side, s0, s1, o) => Object.assign({ room, side, _s: [s0, s1] }, o || {});
const r4 = (v) => Math.round(v * 1e4) / 1e4;
function fromMM(t) {
  const [ox, oy] = t.mm, c = JSON.parse(JSON.stringify(t)); delete c.mm;
  const box = (q) => { const [x0, y0, x1, y1] = q._mm; delete q._mm; return Object.assign(q, { x: r4((x0 - ox) / 1000), y: r4((y0 - oy) / 1000), w: r4((x1 - x0) / 1000), h: r4((y1 - y0) / 1000) }); };
  for (const k of ["rooms", "fixtures", "extras", "zones"]) for (const q of c[k] || []) if (q._mm) box(q);
  // a polygon room: its corners, turned to a positive area (the outward normal (dy, -dx)), its box kept beside them
  for (const q of c.rooms) if (q._pts) {
    let P = q._pts.map(([x, y]) => [r4((x - ox) / 1000), r4((y - oy) / 1000)]); delete q._pts;
    if (P.reduce((a, p, i) => { const n = P[(i + 1) % P.length]; return a + p[0] * n[1] - n[0] * p[1]; }, 0) < 0) P.reverse();
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    Object.assign(q, { pts: P, x: Math.min(...xs), y: Math.min(...ys), w: r4(Math.max(...xs) - Math.min(...xs)), h: r4(Math.max(...ys) - Math.min(...ys)) });
  }
  const NV = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] };
  const along = (o) => {
    if (!o._s) return o;
    const r = c.rooms.find((q) => q.id === o.room), [a, b] = o._s; delete o._s;
    if (r.pts) {
      // a side of a polygon room: its edge facing that way, the opening measured along it from its start
      const P = r.pts, N = NV[o.side], horiz = o.side === "n" || o.side === "s";
      const i = P.findIndex((p, k) => { const q = P[(k + 1) % P.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); return L > 1e-6 && Math.abs((q[1] - p[1]) / L - N[0]) < 1e-6 && Math.abs(-(q[0] - p[0]) / L - N[1]) < 1e-6; });
      const p = P[i], q = P[(i + 1) % P.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / L, (q[1] - p[1]) / L];
      const pr = (v) => horiz ? ((v - ox) / 1000 - p[0]) * d[0] : ((v - oy) / 1000 - p[1]) * d[1];
      delete o.side;
      return Object.assign(o, { edge: i, at: r4(Math.min(pr(a), pr(b))), w: r4(Math.abs(b - a) / 1000) });
    }
    const st = o.side === "n" || o.side === "s" ? r.x * 1000 + ox : r.y * 1000 + oy;
    return Object.assign(o, { at: r4((Math.min(a, b) - st) / 1000), w: r4(Math.abs(b - a) / 1000) });
  };
  c.doors = (c.doors || []).map(along); if (c.windows) c.windows = c.windows.map(along);
  return c;
}
const MM = {
  /* the 2-bedroom (u05, 399 ft²; u18 its handed variant): living / dining in the middle on the façade, a bedroom each side, the bath and the entry passage behind */
  "REF-2A": {
    name: "2-bedroom (399 ft²) · reference", type: "2R", ref: true, src: SRC + ", 2-bedroom 399 ft² (u05 / u18 / u21 / u22)", xFace: 1, mm: [1, 1625],
    wall: 0.15, party: 0.25, part: 0.075, facade: "n", partySides: ["w", "e", "s"],
    rooms: [Rm("r1", "BR", "Bedroom 1", 51, 2500, 2263, 4712), Rm("l", "LD", "Living / dining", 2263, 1625, 4688, 4712, { space: "l" }), Rm("l0", "LD", "Living / dining", 2076, 1625, 2263, 2500, { space: "l" }),
      Rm("m", "MBR", "Master bedroom", 4688, 1925, 7151, 4875), Rm("b", "BATH", "Bath", 1, 4712, 1613, 7100),
      Rm("l2", "LD", "Living / dining", 1613, 4712, 4688, 6775, { space: "l" }), Rm("l3", "LD", "Living / dining", 4688, 4875, 4888, 6775, { space: "l" }),
      Rm("h", "LOBBY", "", 1876, 6775, 3151, 7850, { space: "l" }), Rm("h2", "LOBBY", "", 1613, 6775, 1876, 7100, { space: "l" })],
    zones: [Xm("OKIT", 3138, 5275, 4688, 6775)],
    walls: { "r1:n": { f: "cw" }, "l0:w": { kind: "ext" }, "m:n": { f: "cw" }, "m:s": { kind: "ext", t: 0.3 }, "l3:e": { kind: "ext", t: 0.225 }, "l2:s": { kind: "ext", t: 0.1 }, "l3:s": { kind: "ext", t: 0.1 },
      "h:s": { kind: "ext", t: 0.1 }, "h:w": { kind: "ext", t: 0.25 }, "h:e": { kind: "ext", t: 0.1 }, "h2:s": { kind: "ext", t: 0.2 }, "b:s": { kind: "ext", t: 0.2 }, "b:w": { t: 0.15 } },
    extras: [Xm("acp", 2151, 150, 2721, 1550), Xm("up", 2721, 0, 3691, 1550), Xm("bal", 3691, 95, 5069, 1550)],
    doors: [Dm("h", "s", 2001, 3101, { hinge: "start", swing: "in", entry: true }), Dm("l", "n", 3700, 4400, { type: "sliding2" }),
      Dm("r1", "e", 3750, 4550, { hinge: "end", swing: "in" }), Dm("m", "w", 3800, 4550, { hinge: "end", swing: "in" }), Dm("b", "e", 5700, 6450, { hinge: "end", swing: "in" })],
    windows: [Dm("l", "n", 2750, 3500)],
    fixtures: [Fm("bed", 176, 2600, 2145, 3650, 270), Fm("wardrobe", 176, 4075, 1261, 4675, 180),
      Fm("bed", 5057, 2000, 7026, 3350, 90), Fm("wardrobe", 5826, 4000, 7026, 4600, 180),
      Fm("sofa", 3801, 2310, 4651, 3710, 90), Fm("tv", 2301, 1875, 2651, 3325, 270), Fm("dining", 2900, 4050, 4050, 4750),
      Fm("counter", 3176, 6125, 4651, 6725, 180), Fm("fridge", 1651, 4800, 2251, 5400), Fm("shoe", 1651, 6510, 2001, 7060, 270),
      Fm("shower", 106, 4800, 1546, 5650), Fm("wc", 250, 6350, 650, 7000, 180), Fm("basin", 900, 6550, 1450, 7000, 180)],
    fixes: ["the balcony door moved clear of the sofa and the TV unit (600 mm in front of it)", "the bathroom door swinging in clear of the WC: the WC and basin side by side on the far wall, the shower across the end",
      "the utility platform 1.5 m² (1.494), so that it is exempted"],
  },
  /* the 2-bedroom (u19, 416 ft²): living / dining on the façade with the kitchen and entry behind it, two bedrooms side by side on the façade, the bath between them and the kitchen */
  "REF-2B": {
    name: "2-bedroom (416 ft²) · reference", type: "2R", ref: true, src: SRC + ", 2-bedroom 416 ft² (u19)", xFace: 1, mm: [626, 1625],
    wall: 0.15, party: 0.25, part: 0.15, facade: "n", partySides: ["w", "e", "s"],
    rooms: [Rm("l", "LD", "Living / dining", 626, 1625, 3226, 4275, { space: "l" }), Rm("l1", "LD", "Living / dining", 626, 4275, 3351, 5000, { space: "l" }),
      Rm("l2", "LD", "Living / dining", 51, 5000, 3351, 6775, { space: "l" }), Rm("h", "LOBBY", "", 3351, 4275, 5351, 5250),
      Rm("r1", "BR", "Bedroom 1", 3226, 2025, 5351, 4275), Rm("m", "MBR", "Master bedroom", 5351, 2025, 7776, 5250), Rm("b", "BATH", "Bath", 3351, 5250, 5651, 6775)],
    zones: [Xm("OKIT", 1838, 5200, 3351, 6775)],
    walls: { "l:n": { f: "cw" }, "r1:n": { f: "cw" }, "m:n": { f: "cw" }, "m:e": { kind: "ext", t: 0.25 }, "m:s": { kind: "ext", t: 0.15 }, "b:e": { kind: "ext", t: 0.15 },
      "b:s": { kind: "ext", t: 0.25 }, "l2:s": { kind: "ext", t: 0.25 }, "l2:w": { kind: "ext", t: 0.1 } },
    extras: [Xm("bal", 751, 0, 2042, 1550), Xm("up", 2042, 0, 3012, 1550), Xm("acp", 3048, 150, 3618, 1550)],
    doors: [Dm("l2", "w", 5350, 6350, { hinge: "start", swing: "in", entry: true }), Dm("l", "n", 1650, 2400, { type: "sliding2" }),
      Dm("r1", "s", 3326, 4126, { hinge: "start", swing: "in" }), Dm("m", "w", 4350, 5150, { hinge: "end", swing: "in" }), Dm("b", "n", 3426, 4126, { hinge: "start", swing: "in" })],
    windows: [Dm("b", "e", 5600, 6400)],
    fixtures: [Fm("sofa", 751, 1750, 1601, 3500, 270), Fm("tv", 2801, 1875, 3151, 3325, 90), Fm("dining", 900, 4000, 2100, 4750),
      Fm("counter", 1876, 6050, 3351, 6650, 180), Fm("fridge", 2751, 5300, 3351, 5950, 270), Fm("shoe", 101, 6300, 1151, 6650, 180),
      Fm("bed", 3306, 2100, 5276, 3150, 90), Fm("wardrobe", 4226, 3600, 5276, 4200, 180),
      Fm("bed", 5611, 2100, 7651, 3660, 90), Fm("wardrobe", 6400, 4575, 7651, 5175, 180),
      Fm("basin", 3500, 6200, 4000, 6650, 180), Fm("wc", 4150, 6000, 4550, 6650, 180), Fm("shower", 4700, 5325, 5576, 6650)],
    fixes: ["the balcony door moved clear of the sofa and the TV unit (600 mm in front of it)", "the master bedroom door swinging in (it swung out across the hall and the other doors), the wardrobe moved clear of it",
      "bedroom 1's wardrobe moved clear of its door's swing", "the bathroom: the door swung over the WC - now the basin and WC side by side on the far wall, the shower at the end",
      "the utility platform 1.5 m², the balcony 2 m², so that each is exempted"],
  },
  /* the 2-bedroom (u20, 457 ft²): living / dining in the middle on the façade, the master bedroom on the west, bedroom 1 and the bath off a short hall, a closed kitchen with a splayed corner behind */
  "REF-2C": {
    name: "2-bedroom (457 ft²) · reference", type: "2R", ref: true, src: SRC + ", 2-bedroom 457 ft² with a closed kitchen (u20)", xFace: 1, mm: [126, 1625],
    wall: 0.15, party: 0.25, part: 0.15, facade: "n", partySides: [],
    rooms: [Rm("m", "MBR", "Master bedroom", 126, 2250, 2576, 5500), Rm("r1", "BR", "Bedroom 1", 2576, 1650, 4751, 3850), Rm("h", "LOBBY", "", 2576, 3850, 4751, 4825),
      Rm("b", "BATH", "Bath", 2576, 4825, 4751, 6350), Rm("l", "LD", "Living / dining", 4751, 1625, 7264, 6350),
      Rm("e", "LOBBY", "", 7264, 5100, 8086, 6350, { space: "e" }), Rm("e2", "LOBBY", "", 7386, 6350, 8086, 6850, { space: "e" }),
      Pm("k", "KIT", "Kitchen", [[4361, 6350], [7386, 6350], [7386, 8075], [5369, 8075], [4361, 7067]])],
    walls: { "l:n": { f: "cw" }, "m:n": { kind: "ext", t: 0.3 }, "r1:n": { kind: "ext", t: 0.3 }, "m:w": { kind: "ext", t: 0.25 }, "m:s": { kind: "ext", t: 0.15 },
      "b:w": { kind: "ext", t: 0.15 }, "b:s": { kind: "ext", t: 0.2 }, "l:e": { kind: "party", t: 0.25 }, "e:n": { kind: "party", t: 0.2 }, "e:e": { kind: "ext", t: 0.1 }, "e2:e": { kind: "ext", t: 0.1 },
      "e2:s": { kind: "ext", t: 0.1 }, "k:e": { kind: "ext", t: 0.1 }, "k:s": { kind: "ext", t: 0.25 }, "k:w": { kind: "ext", t: 0.25 }, "k:e3": { kind: "ext", t: 0.25 }, "k|l": { t: 0.1 } },
    extras: [Xm("acp", 4284, 150, 4854, 1550), Xm("up", 4890, 0, 5860, 1550), Xm("bal", 5860, 0, 7151, 1550)],
    doors: [Dm("e", "e", 5250, 6250, { hinge: "start", swing: "in", entry: true }), Dm("l", "n", 5450, 6200, { type: "sliding2" }),
      Dm("m", "e", 3925, 4725, { hinge: "end", swing: "in" }), Dm("r1", "s", 3826, 4626, { hinge: "end", swing: "in" }), Dm("b", "n", 3876, 4676, { type: "sliding" }),
      Dm("k", "n", 6400, 7200, { hinge: "end", swing: "in" })],
    windows: [Dm("m", "n", 600, 1800), Dm("r1", "n", 3000, 3900)],
    fixtures: [Fm("bed", 251, 2400, 2220, 3800, 270), Fm("wardrobe", 251, 4825, 2451, 5425, 180), Fm("desk", 251, 3900, 701, 4800, 270),
      Fm("bed", 2626, 1800, 4595, 2849, 270), Fm("wardrobe", 2626, 3250, 3711, 3850, 180),
      Fm("sofa", 6301, 1750, 7151, 3500, 90), Fm("tv", 4826, 1875, 5176, 3325, 270), Fm("dining", 5250, 4850, 6050, 6050, 90), Fm("shoe", 7436, 6400, 8036, 6800),
      Fm("counter", 5528, 7350, 6686, 7950, 180), Fm("fridge", 6736, 7300, 7336, 7950), Fm("counter", 4486, 6400, 5086, 6907, 270),
      Fm("shower", 2651, 4900, 3551, 6300), Fm("basin", 3650, 5850, 4100, 6300, 180), Fm("wc", 4200, 5650, 4600, 6300, 180)],
    fixes: ["the balcony door moved clear of the sofa and the TV unit (600 mm in front of it)", "the master bedroom door swinging in (it swung out across the hall)", "the bathroom door sliding: a door swinging in hit the basin and the WC's clear space - the basin and WC side by side on the far wall, the shower at the end",
      "the kitchen door narrowed and hinged so that it clears the fridge", "the utility platform 1.5 m², the balcony 2 m², so that each is exempted"],
  },
  /* the 3-bedroom (u10, 543 ft²): the master bedroom and bedroom 1 on the façade, living / dining on the corner, a hall to bedroom 2 and the bath, the open kitchen and entry behind */
  "REF-3A": {
    name: "3-bedroom (543 ft²) · reference", type: "3R", ref: true, src: SRC + ", 3-bedroom 543 ft² (u10)", xFace: 1, mm: [126, 1626],
    wall: 0.15, party: 0.25, part: 0.15, facade: "n", partySides: [],
    rooms: [Rm("m", "MBR", "Master bedroom", 126, 1701, 3414, 3939, { space: "m" }), Rm("m2", "MBR", "Master bedroom", 126, 3939, 2414, 4226, { space: "m" }),
      Rm("r1", "BR", "Bedroom 1", 3414, 1701, 5539, 3939), Rm("l", "LD", "Living / dining", 5539, 1626, 8238, 4914, { space: "l" }),
      Rm("h", "LOBBY", "", 2414, 3939, 5539, 4914), Rm("r2b", "BR", "Bedroom 2", 1176, 4226, 2414, 4914, { space: "r2" }), Rm("r2", "BR", "Bedroom 2", 1076, 4914, 3389, 7226, { space: "r2" }),
      Rm("b", "BATH", "Bath", 3389, 4914, 4876, 7226), Rm("l2", "LD", "Living / dining", 4876, 4914, 8238, 7226, { space: "l" }), Rm("e", "LOBBY", "", 6851, 7226, 8238, 8551)],
    zones: [Xm("OKIT", 4926, 4951, 6939, 7226)],
    walls: { "m:n": { kind: "ext", t: 0.3 }, "r1:n": { kind: "ext", t: 0.3 }, "l:n": { kind: "ext", t: 0.15 }, "m:w": { kind: "ext", t: 0.25 }, "m2:w": { kind: "ext", t: 0.25 }, "m2:s": { kind: "ext", t: 0.15 },
      "r2b:w": { kind: "ext", t: 0.25 }, "r2:w": { kind: "ext", f: "cw" }, "r2:s": { kind: "ext", t: 0.25 }, "b:s": { kind: "ext", t: 0.25 }, "l2:s": { kind: "ext", t: 0.25 },
      "l:e": { kind: "party", t: 0.325 }, "l2:e": { kind: "party", t: 0.325 }, "e:w": { kind: "ext", t: 0.25 }, "e:s": { kind: "ext", t: 0.1 }, "e:e": { kind: "ext", t: 0.225 }, "b|l2": { t: 0.1 } },
    extras: [Xm("acp", 5430, 151, 6000, 1551), Xm("bal", 6000, 0, 8276, 1551), Xm("acp", 301, 4301, 1051, 5551)],
    doors: [Dm("e", "e", 7101, 8101, { hinge: "end", swing: "in", entry: true }), Dm("l", "n", 6500, 7650, { type: "sliding2" }),
      Dm("m", "s", 2500, 3300, { hinge: "end", swing: "in" }), Dm("r1", "s", 3526, 4326, { hinge: "start", swing: "in" }), Dm("r2", "n", 2476, 3276, { hinge: "end", swing: "in" }),
      Dm("b", "n", 4026, 4776, { hinge: "end", swing: "in" })],
    windows: [Dm("m", "n", 500, 1750), Dm("r1", "n", 3700, 5100), Dm("l", "n", 5620, 6100), Dm("r2b", "w", 4400, 4900)],
    fixtures: [Fm("bed", 300, 1851, 1860, 3890), Fm("desk", 1950, 1851, 2700, 2251), Fm("wardrobe", 2776, 1851, 3376, 2936, 270),
      Fm("bed", 3531, 1851, 5501, 2900, 90), Fm("wardrobe", 4416, 3286, 5501, 3886, 180),
      Fm("bed", 1301, 6050, 3269, 7100, 270), Fm("wardrobe", 1301, 4351, 2376, 4951), Fm("desk", 1301, 5000, 1701, 6000, 270),
      Fm("sofa", 5576, 1851, 6426, 3851, 270), Fm("tv", 7726, 1851, 8076, 3751, 90), Fm("dining", 6876, 4900, 8076, 5600),
      Fm("counter", 4926, 4951, 5526, 6501), Fm("counter", 5526, 6501, 6301, 7101, 180), Fm("fridge", 6301, 6501, 6901, 7101), Fm("shoe", 6976, 8151, 8188, 8501),
      Fm("basin", 3426, 5000, 3876, 5500, 270), Fm("wc", 3426, 5750, 4076, 6150, 270), Fm("shower", 3426, 6250, 4826, 7101)],
    fixes: ["the balcony door moved clear of the sofa and the TV unit (600 mm in front of it)", "bedroom 1's door narrowed to 800 so that it clears the wardrobe (they overlapped)", "the bathroom door swung over the WC's clear space: the basin and WC side by side on the far side wall, the shower across the end",
      "the A/C platforms 570 and 750 deep (not counted), the balcony as drawn (3.5 m², its exemption capped)"],
  },
  /* the 3-bedroom with two baths (u13, 587 ft²): three bedrooms on the façade off one hall, living / dining on the corner, the open kitchen and the entry passage behind */
  "REF-3B": {
    name: "3-bedroom, 2 baths (587 ft²) · reference", type: "3R", ref: true, src: SRC + ", 3-bedroom 587 ft² (u13)", xFace: 1, mm: [125, 1626],
    wall: 0.15, party: 0.25, part: 0.15, facade: "n", partySides: [],
    rooms: [Rm("m", "MBR", "Master bedroom", 125, 1701, 2588, 5001), Rm("r1", "BR", "Bedroom 1", 2588, 1701, 4800, 3939), Rm("r2", "BR", "Bedroom 2", 4800, 1701, 7013, 3939),
      Rm("l", "LD", "Living / dining", 7013, 1626, 9675, 3501, { space: "l" }), Rm("l1", "LD", "Living / dining", 7013, 3501, 9675, 4914, { space: "l" }),
      Rm("h", "LOBBY", "", 2588, 3939, 7013, 4914), Rm("b1", "BATH", "Bath 1", 2588, 4914, 4800, 6401), Rm("b2", "BATH", "Bath 2", 4800, 4914, 6363, 7213),
      Rm("l2", "LD", "Living / dining", 6363, 4914, 9675, 7213, { space: "l" }), Rm("e", "LOBBY", "", 8338, 7213, 9625, 8926, { space: "e" }), Rm("e2", "LOBBY", "", 9625, 8326, 9950, 8926, { space: "e" })],
    zones: [Xm("OKIT", 6400, 4951, 8375, 7213)],
    walls: { "m:n": { kind: "ext", t: 0.3 }, "r1:n": { kind: "ext", t: 0.3 }, "r2:n": { kind: "ext", t: 0.3 }, "l:n": { kind: "ext", t: 0.15 }, "m:w": { kind: "ext", t: 0.25 }, "m:s": { kind: "ext", t: 0.25 },
      "l:e": { kind: "ext", t: 0.25 }, "l1:e": { kind: "party", t: 0.25 }, "l2:e": { kind: "party", t: 0.25 }, "b1:w": { kind: "ext", t: 0.1 }, "b1:s": { kind: "ext", t: 0.1 },
      "b2:w": { kind: "ext", t: 0.25 }, "b2:s": { kind: "ext", t: 0.225 }, "l2:s": { kind: "ext", t: 0.225 }, "e:w": { kind: "ext", t: 0.225 }, "e:s": { kind: "ext", t: 0.1 }, "e:e": { kind: "party", t: 0.15 },
      "e2:n": { kind: "ext", t: 0.1 }, "e2:e": { kind: "ext", t: 0.1 }, "e2:s": { kind: "ext", t: 0.1 }, "b2|l2": { t: 0.075 } },
    extras: [Xm("acp", 6899, 151, 7469, 1551), Xm("bal", 7469, 0, 9678, 1551), Xm("acp", -750, 3726, 0, 4976)],
    doors: [Dm("e", "s", 8500, 9500, { hinge: "start", swing: "in", entry: true }), Dm("l", "n", 7950, 9150, { type: "sliding2" }),
      Dm("m", "e", 4026, 4826, { hinge: "end", swing: "in" }), Dm("r1", "s", 3775, 4575, { hinge: "end", swing: "in" }), Dm("r2", "s", 4925, 5725, { hinge: "start", swing: "in" }),
      Dm("b1", "n", 4000, 4750, { type: "sliding" }), Dm("b2", "n", 5525, 6275, { hinge: "end", swing: "in" })],
    windows: [Dm("m", "n", 500, 2400), Dm("r1", "n", 2800, 4500), Dm("r2", "n", 5000, 6700), Dm("l", "n", 7100, 7550), Dm("m", "w", 4000, 4700)],
    fixtures: [Fm("bed", 250, 1866, 2289, 3426, 270), Fm("wardrobe", 250, 3426, 850, 4876, 270), Fm("desk", 850, 4476, 1550, 4876, 180),
      Fm("bed", 2625, 1851, 4594, 2900, 270), Fm("wardrobe", 2625, 3301, 3625, 3901, 180),
      Fm("bed", 5006, 1851, 6975, 2900, 90), Fm("wardrobe", 5975, 3301, 6975, 3901, 180),
      Fm("sofa", 7050, 1851, 7900, 3901, 270), Fm("tv", 9200, 1851, 9550, 3751, 90), Fm("dining", 8350, 4600, 9550, 5300),
      Fm("counter", 6400, 4951, 7000, 6501), Fm("counter", 7000, 6501, 7775, 7101, 180), Fm("fridge", 7775, 6501, 8375, 7101), Fm("shoe", 9625, 8376, 9900, 8876, 270),
      Fm("shower", 2700, 4951, 3600, 6351), Fm("basin", 3700, 5901, 4150, 6351, 180), Fm("wc", 4300, 5701, 4700, 6351, 180),
      Fm("basin", 4925, 5000, 5375, 5500, 270), Fm("wc", 4925, 5750, 5575, 6150, 270), Fm("shower", 4925, 6250, 6325, 7101)],
    fixes: ["the balcony door moved clear of the sofa and the TV unit (600 mm in front of it)", "the master bedroom door swinging in (it swung out across the hall in front of bath 1), the dressing table moved clear of it",
      "bath 1: a sliding door (a door swinging in hit the WC) - the basin and WC side by side on the far wall, the shower at the end",
      "bath 2: the door swung over the WC's clear space - the basin and WC side by side on the side wall, the shower across the end"],
  },
  /* the 3-bedroom with two baths (u16, 620 ft²): living / dining down the west side, three bedrooms on the façade off one hall, two baths and a closed kitchen behind */
  "REF-3C": {
    name: "3-bedroom, 2 baths (620 ft²) · reference", type: "3R", ref: true, src: SRC + ", 3-bedroom 620 ft² with a closed kitchen (u16)", xFace: 1, mm: [126, 1626],
    wall: 0.15, party: 0.25, part: 0.15, facade: "n", partySides: [],
    rooms: [Rm("l", "LD", "Living / dining", 126, 1626, 2788, 7526, { space: "l" }), Rm("r1", "BR", "Bedroom 1", 2788, 1926, 5001, 4164), Rm("r2", "BR", "Bedroom 2", 5001, 1926, 7214, 4164),
      Rm("m", "MBR", "Master bedroom", 7214, 1926, 9676, 5176), Rm("h", "LOBBY", "", 2788, 4164, 7214, 5176),
      Rm("b1", "BATH", "Bath 1", 2788, 5176, 5014, 6626), Rm("b2", "BATH", "Bath 2", 5014, 5176, 7326, 6626),
      Rm("k", "KIT", "Kitchen", 2788, 6626, 6101, 8276), Rm("e", "LOBBY", "", 1526, 7526, 2788, 8276, { space: "l" })],
    walls: { "l:n": { kind: "ext", t: 0.15 }, "r1:n": { kind: "ext", t: 0.3 }, "r2:n": { kind: "ext", t: 0.3 }, "m:n": { kind: "ext", t: 0.3 }, "l:w": { kind: "party", t: 0.25 }, "l:s": { kind: "ext", t: 0.2 },
      "m:e": { kind: "ext", t: 0.25 }, "m:s": { kind: "ext", t: 0.15 }, "b2:e": { kind: "ext", t: 0.25 }, "b2:s": { kind: "ext", t: 0.1 }, "k:e": { kind: "ext", t: 0.25 }, "k:s": { kind: "ext", t: 0.1 },
      "e:w": { kind: "ext", t: 0.25 }, "e:s": { kind: "ext", t: 0.1 }, "b1|l": { t: 0.075 }, "b1|k": { t: 0.1 }, "b2|k": { t: 0.1 } },
    extras: [Xm("bal", 122, 0, 2331, 1551), Xm("acp", 2331, 151, 2901, 1551), Xm("acp", 7726, 5251, 8976, 6001)],
    doors: [Dm("e", "s", 1701, 2701, { hinge: "end", swing: "in", entry: true }), Dm("l", "n", 650, 1820, { type: "sliding2" }),
      Dm("r1", "s", 3976, 4776, { hinge: "end", swing: "in" }), Dm("r2", "s", 5126, 5926, { hinge: "start", swing: "in" }), Dm("m", "w", 4251, 5051, { hinge: "start", swing: "in" }),
      Dm("b1", "n", 2826, 3626, { type: "sliding" }), Dm("b2", "n", 6376, 7176, { type: "sliding" }), Dm("k", "w", 6726, 7526, { hinge: "end", swing: "in" })],
    windows: [Dm("l", "n", 2200, 2700), Dm("r1", "n", 3300, 4800), Dm("r2", "n", 5200, 7000), Dm("m", "n", 7400, 9400), Dm("m", "s", 8000, 8900), Dm("b2", "e", 5850, 6350), Dm("k", "e", 7000, 7550)],
    fixtures: [Fm("tv", 251, 2006, 601, 3906, 270), Fm("sofa", 1871, 1856, 2721, 4056, 90), Fm("dining", 251, 5950, 1451, 6650),
      Fm("bed", 2826, 2076, 4795, 3125, 270), Fm("wardrobe", 2826, 3526, 3836, 4126, 180),
      Fm("bed", 5206, 2076, 7176, 3125, 90), Fm("wardrobe", 6166, 3526, 7176, 4126, 180),
      Fm("bed", 7511, 2076, 9551, 3636, 90), Fm("wardrobe", 8951, 3636, 9551, 5101, 270), Fm("desk", 8100, 4701, 8900, 5101, 180),
      Fm("counter", 5376, 6676, 5976, 8226, 180), Fm("counter", 3851, 7626, 5376, 8226, 180), Fm("fridge", 3201, 7576, 3851, 8226), Fm("shoe", 2826, 7676, 3101, 8226, 270),
      Fm("shower", 4076, 5176, 4976, 6576), Fm("basin", 2900, 6126, 3350, 6576, 180), Fm("wc", 3500, 5926, 3900, 6576, 180),
      Fm("shower", 5051, 5176, 5951, 6576), Fm("wc", 6050, 5926, 6450, 6576, 180), Fm("basin", 6600, 6126, 7050, 6576, 180)],
    fixes: ["the balcony door moved clear of the sofa and the TV unit (600 mm in front of it)", "the master bedroom door swinging in (it swung out across the hall), the desk moved clear of it",
      "both baths: sliding doors (doors swinging in hit the WC and the basin) - the basin and WC side by side on the far wall, the shower at one end",
      "the kitchen door 800 and hinged so that it clears the fridge (they overlapped)"],
  },
};
export const REFS = Object.fromEntries(Object.entries(Object.assign(REF0, Object.fromEntries(Object.entries(MM).map(([k, t]) => [k, fromMM(t)])))).map(([k, t]) => [k, exactExtras(t)]));
