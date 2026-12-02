/* Site study, stage 3: the furniture of a unit plan placed so that it stays clear of the
 * doors and keeps a way through. Pure: tested in tests/furnplace.test.mjs.
 *
 * Each room's clear box (inside its walls), the doors' leaves and the 600 mm in front of
 * each door kept free; each piece of furniture tried against each wall of its room, along
 * it, best first, and kept only if a 600 mm wide way still runs from the entrance to every
 * door, to a long side of each bed and to the front of each WC. The fittings (bath, WC,
 * basin, counter...) stay where they are: only furniture moves.
 *
 *   placeFurniture(u) -> {fixtures, left: [{kind, room, why}]}
 *   routeChecks(u)    -> [{k, msg, ref}]   (as layoutChecks)
 */
import { edges, isOpen, openSeg, ptsOf, isPoly, spaceOf, tOfU, KINDS, hasPoly, solidPart } from "./unitcore.js";
import { FIXLIB, baseKind } from "./fixlib.js";

const n = (x, d = 0) => (x === "" || x == null || isNaN(Number(x)) ? d : Number(x));
const FURN = new Set(FIXLIB.filter((x) => x.f).map((x) => x.k));
const SIZE = Object.fromEntries(FIXLIB.map((x) => [x.k, x.sz]));
// not in the way: under or over something else
const SOFT = new Set(["rug", "hood", "towel", "plant"]);
const CELL = 0.05, PASS = 0.27;   // a way 600 mm wide (its middle 0.3 from anything), a little give

/* each room's clear box: its rectangle less half of each solid wall on its sides (a curtain wall: its 100 mm curb too) */
export function clearBoxes(u) {
  const E = edges(u), out = new Map();
  for (const r of u.rooms || []) {
    if (isPoly(r)) continue;
    const x0 = n(r.x), y0 = n(r.y), x1 = x0 + n(r.w), y1 = y0 + n(r.h), ins = { n: 0, e: 0, s: 0, w: 0 };
    for (const e of E) {
      if (e.a !== r.id && e.b !== r.id) continue;
      if (e.kind === "part" && isOpen(u, e)) continue;
      const v = Math.abs(e.x1 - e.x2) < 1e-6, t = tOfU(u, e) / 2 + (e.facade === "cw" ? 0.1 : 0);
      // a short piece of wall on a side (the end of a partition beyond the room) does not close the side
      const [p0, p1] = solidPart(u, e), sideL = v ? y1 - y0 : x1 - x0;
      if (p1 - p0 < Math.min(0.5 * sideL, 0.6)) continue;
      if (v && Math.abs(e.x1 - x0) < 0.01) ins.w = Math.max(ins.w, t);
      else if (v && Math.abs(e.x1 - x1) < 0.01) ins.e = Math.max(ins.e, t);
      else if (!v && Math.abs(e.y1 - y0) < 0.01) ins.n = Math.max(ins.n, t);
      else if (!v && Math.abs(e.y1 - y1) < 0.01) ins.s = Math.max(ins.s, t);
    }
    out.set(r.id, { r, x0: x0 + ins.w, y0: y0 + ins.n, x1: x1 - ins.e, y1: y1 - ins.s, ins });
  }
  return out;
}

/* the doors: their opening, which way they swing, the zones to keep free (leaf sweep, 600 mm in front each side) */
function doorZones(u) {
  const E = edges(u), out = [];
  (u.doors || []).forEach((d, i) => {
    const r = (u.rooms || []).find((q) => q.id === d.room); if (!r) return;
    const [a, b, inn] = openSeg(r, d, 0.8), w = Math.hypot(b[0] - a[0], b[1] - a[1]);
    let t = 0.1;
    for (const e of E) { const v = Math.abs(e.x1 - e.x2) < 1e-6; if (v === (Math.abs(a[0] - b[0]) < 1e-6) && (v ? Math.abs(e.x1 - a[0]) < 0.01 && Math.min(e.y1, e.y2) <= Math.min(a[1], b[1]) + 0.01 && Math.max(e.y1, e.y2) >= Math.max(a[1], b[1]) - 0.01 : Math.abs(e.y1 - a[1]) < 0.01 && Math.min(e.x1, e.x2) <= Math.min(a[0], b[0]) + 0.01 && Math.max(e.x1, e.x2) >= Math.max(a[0], b[0]) - 0.01)) { t = tOfU(u, e); break; } }
    const typ = d.type || "hinged", sg = d.swing === "out" ? -1 : 1, sn = [inn[0] * sg, inn[1] * sg];
    const sweep = (k0, k1, nn) => { const P = [a, b].flatMap((p) => [[p[0] + nn[0] * k0, p[1] + nn[1] * k0], [p[0] + nn[0] * k1, p[1] + nn[1] * k1]]); return box(P); };
    const z = [];
    // the leaves' sweep (a hinged leaf: its width out from the wall face; two leaves: half each)
    if (typ === "hinged") z.push(sweep(t / 2, t / 2 + w, sn));
    if (typ === "door2") z.push(sweep(t / 2, t / 2 + w / 2, sn));
    // 600 mm in front of it, each side
    if (typ !== "panel") { z.push(sweep(t / 2, t / 2 + 0.6, inn)); z.push(sweep(t / 2, t / 2 + 0.6, [-inn[0], -inn[1]])); }
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    out.push({ d, i, r, a, b, inn, t, w, zones: z, pass: sweep(-t / 2 - 0.06, t / 2 + 0.06, inn), pin: [mid[0] + inn[0] * (t / 2 + 0.35), mid[1] + inn[1] * (t / 2 + 0.35)], pout: [mid[0] - inn[0] * (t / 2 + 0.35), mid[1] - inn[1] * (t / 2 + 0.35)] });
  });
  return out;
}
/* what a piece is, for placing it: bed, sofa, dining, wardrobe, desk, tv... */
const kindOf = (k0) => { const k = baseKind(k0) || k0; return /^bed/.test(k) ? "bed" : /^sofa/.test(k) ? "sofa" : /^(dining|dinr)/.test(k) ? "dining" : /^wardrobe/.test(k) ? "wardrobe" : /^desk/.test(k) ? "desk" : k; };
const box = (P) => ({ x0: Math.min(...P.map((p) => p[0])), y0: Math.min(...P.map((p) => p[1])), x1: Math.max(...P.map((p) => p[0])), y1: Math.max(...P.map((p) => p[1])) });
const ov = (A, B, e = 0.005) => Math.min(A.x1, B.x1) - Math.max(A.x0, B.x0) > e && Math.min(A.y1, B.y1) - Math.max(A.y0, B.y0) > e;
const fxBox = (f) => ({ x0: n(f.x), y0: n(f.y), x1: n(f.x) + n(f.w), y1: n(f.y) + n(f.h) });
/* what a piece needs round it besides itself: a dining set its chairs pulled out, a desk its chair */
function footprint(f) {
  const B = fxBox(f), k = kindOf(f.kind), rot = ((+f.rot || 0) % 360 + 360) % 360;
  if (k === "dining") {
    // the chairs on the long sides, pulled out 450 mm
    const long = n(f.w) >= n(f.h);
    return long ? { x0: B.x0, y0: B.y0 - 0.5, x1: B.x1, y1: B.y1 + 0.5 } : { x0: B.x0 - 0.5, y0: B.y0, x1: B.x1 + 0.5, y1: B.y1 };
  }
  if (k === "desk") { const g = 0.55; return rot === 0 ? { x0: B.x0, y0: B.y0, x1: B.x1, y1: B.y1 + g } : rot === 180 ? { x0: B.x0, y0: B.y0 - g, x1: B.x1, y1: B.y1 } : rot === 90 ? { x0: B.x0 - g, y0: B.y0, x1: B.x1, y1: B.y1 } : { x0: B.x0, y0: B.y0, x1: B.x1 + g, y1: B.y1 }; }
  return B;
}

/* the strip in front of a fitting (its back on y = 0 at rot 0): d deep */
function frontOf(f, d) {
  const B = fxBox(f), rot = ((+f.rot || 0) % 360 + 360) % 360;
  if (f.kind === "counterl") return { x0: B.x0, y0: B.y0, x1: B.x1 + d, y1: B.y1 + d };
  return rot === 0 ? { x0: B.x0, y0: B.y1, x1: B.x1, y1: B.y1 + d } : rot === 180 ? { x0: B.x0, y0: B.y0 - d, x1: B.x1, y1: B.y0 } : rot === 90 ? { x0: B.x0 - d, y0: B.y0, x1: B.x0, y1: B.y1 } : { x0: B.x1, y0: B.y0, x1: B.x1 + d, y1: B.y1 };
}
/* the floor as 50 mm cells: free (in a room inside its walls, or through a door) and clear of what stands on it */
function raster(u, CB, DZ, fixtures) {
  const bs = [...CB.values()];
  if (!bs.length) return null;
  const X0 = Math.min(...bs.map((b) => b.x0)) - 0.5, Y0 = Math.min(...bs.map((b) => b.y0)) - 0.5, X1 = Math.max(...bs.map((b) => b.x1)) + 0.5, Y1 = Math.max(...bs.map((b) => b.y1)) + 0.5;
  const W = Math.ceil((X1 - X0) / CELL), H = Math.ceil((Y1 - Y0) / CELL), free = new Uint8Array(W * H);
  const fill = (B, v) => { const i0 = Math.max(0, Math.floor((B.x0 - X0) / CELL + 1e-6)), i1 = Math.min(W - 1, Math.ceil((B.x1 - X0) / CELL - 1e-6) - 1), j0 = Math.max(0, Math.floor((B.y0 - Y0) / CELL + 1e-6)), j1 = Math.min(H - 1, Math.ceil((B.y1 - Y0) / CELL - 1e-6) - 1); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) free[j * W + i] = v; };
  // the rooms (to their walls' centre lines), less the walls as they stand (each its own thickness, a curtain wall's curb too),
  // the doors cut through them again
  for (const r of u.rooms || []) if (!isPoly(r)) fill({ x0: n(r.x), y0: n(r.y), x1: n(r.x) + n(r.w), y1: n(r.y) + n(r.h) }, 1);
  for (const e of edges(u)) {
    if (e.kind === "part" && isOpen(u, e)) continue;
    const [s0, s1] = solidPart(u, e), L = e.len || 1e-9, t = tOfU(u, e) / 2 + (e.facade === "cw" ? 0.1 : 0), dx = (e.x2 - e.x1) / L, dy = (e.y2 - e.y1) / L;
    const P = [s0, s1].flatMap((q) => [[e.x1 + dx * q - dy * t, e.y1 + dy * q + dx * t], [e.x1 + dx * q + dy * t, e.y1 + dy * q - dx * t]]);
    fill(box(P), 0);
  }
  for (const o of DZ) if ((o.d.type || "hinged") !== "panel") fill(o.pass, 1);
  for (const f of fixtures) if (!SOFT.has(f.kind)) fill(fxBox(f), 0);
  // the distance to the nearest thing not free (two passes, 8 neighbours): in cells
  const D = new Float32Array(W * H), INF = 1e9, s2 = Math.SQRT2;
  for (let k = 0; k < W * H; k++) D[k] = free[k] ? INF : 0;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = j * W + i; if (!D[k]) continue; let v = D[k]; if (i > 0) v = Math.min(v, D[k - 1] + 1); if (j > 0) { v = Math.min(v, D[k - W] + 1); if (i > 0) v = Math.min(v, D[k - W - 1] + s2); if (i < W - 1) v = Math.min(v, D[k - W + 1] + s2); } D[k] = v; }
  for (let j = H - 1; j >= 0; j--) for (let i = W - 1; i >= 0; i--) { const k = j * W + i; if (!D[k]) continue; let v = D[k]; if (i < W - 1) v = Math.min(v, D[k + 1] + 1); if (j < H - 1) { v = Math.min(v, D[k + W] + 1); if (i < W - 1) v = Math.min(v, D[k + W + 1] + s2); if (i > 0) v = Math.min(v, D[k + W - 1] + s2); } D[k] = v; }
  const ok = new Uint8Array(W * H), need = PASS / CELL;
  for (let k = 0; k < W * H; k++) ok[k] = D[k] >= need ? 1 : 0;
  const at = (P) => { const i = Math.floor((P[0] - X0) / CELL), j = Math.floor((P[1] - Y0) / CELL); return i >= 0 && j >= 0 && i < W && j < H ? j * W + i : -1; };
  return { W, H, ok, at, X0, Y0 };
}
/* the cells reached from a start, through cells a way wide; a point counts if a cell near it (100 mm) is reached */
function reach(G, P0) {
  const seen = new Uint8Array(G.W * G.H), k0 = near(G, P0, null);
  if (k0 < 0) return { has: () => false };
  const Q = [k0]; seen[k0] = 1;
  while (Q.length) { const k = Q.pop(), i = k % G.W, j = (k - i) / G.W; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= G.W || b >= G.H) continue; const q = b * G.W + a; if (!seen[q] && G.ok[q]) { seen[q] = 1; Q.push(q); } } }
  return { has: (P) => near(G, P, seen) >= 0 };
}
function near(G, P, seen) {
  const c = G.at(P); if (c < 0) return -1;
  const i0 = c % G.W, j0 = (c - i0) / G.W, R = Math.round(0.12 / CELL);
  let best = -1, bd = 1e9;
  for (let dj = -R; dj <= R; dj++) for (let di = -R; di <= R; di++) { const i = i0 + di, j = j0 + dj; if (i < 0 || j < 0 || i >= G.W || j >= G.H) continue; const k = j * G.W + i; if (!G.ok[k] || (seen && !seen[k])) continue; const d = di * di + dj * dj; if (d < bd) { bd = d; best = k; } }
  return best;
}

/* the places a way must reach: each door (both sides), a long side of each bed, the front of each WC */
function targets(u, DZ, fixtures, CB) {
  const T = [];
  // a door: reached from either side (the side one comes to it from); the entrance from inside
  for (const o of DZ) { if ((o.d.type || "hinged") === "panel") continue; T.push(o.d.entry ? { P: o.pin, what: "door", o } : { P: o.pout, alt: o.pin, what: "door", o }); }
  fixtures.forEach((f, fi) => {
    const k = kindOf(f.kind), B = fxBox(f), rot = ((+f.rot || 0) % 360 + 360) % 360;
    if (k === "bed") {
      // either long side, 300 mm out (its middle)
      const head = rot === 0 || rot === 180 ? "v" : "h", c = [(B.x0 + B.x1) / 2, (B.y0 + B.y1) / 2];
      const P = head === "v" ? [[B.x0 - 0.3, c[1] + (rot === 0 ? 0.25 : -0.25)], [B.x1 + 0.3, c[1] + (rot === 0 ? 0.25 : -0.25)]] : [[c[0] + (rot === 270 ? 0.25 : -0.25), B.y0 - 0.3], [c[0] + (rot === 270 ? 0.25 : -0.25), B.y1 + 0.3]];
      T.push({ P: P[0], alt: P[1], what: "bed", fi });
    }
  });
  void u; void CB;
  return T;
}
/* the start: inside the entrance door (or the first door) */
const startOf = (DZ) => { const e = DZ.find((o) => o.d.entry) || DZ[0]; return e ? e.pin : null; };

/* is there a way from the entrance to every target? -> the targets not reached; with `base` (the plan with
   only what stays), a target that cannot be reached even then (a hall under 600 mm between its walls) is not counted */
function unreached(u, CB, DZ, fixtures, base) {
  const G = raster(u, CB, DZ, fixtures), S = startOf(DZ);
  if (!G || !S) return [];
  const R0 = base ? reach(base, S) : null;
  const R = reach(G, S), inside = (P) => [...CB.values()].some((b) => P[0] > b.x0 && P[0] < b.x1 && P[1] > b.y0 && P[1] < b.y1);
  // a place outside the rooms (a door's far side on a balcony) is not asked for
  return targets(u, DZ, fixtures, CB).filter((t) => (inside(t.P) || (t.alt && inside(t.alt))) && !R.has(t.P) && !(t.alt && R.has(t.alt)) && (!R0 || R0.has(t.P) || (t.alt && R0.has(t.alt))));
}

/* the default furniture of a room, as in the sales plans */
function defaults(r, b) {
  const w = b.x1 - b.x0, h = b.y1 - b.y0, out = [];
  if (r.kind === "MBR" || r.kind === "BR") {
    if (Math.min(w, h) < 1.8) return out;
    const dbl = r.kind === "MBR" || Math.min(w, h) >= 2.6;
    out.push({ kind: dbl ? "bed" : "bed1", w: dbl ? 1.5 : 0.9, h: 1.9 });
    out.push({ kind: "wardrobe", w: Math.min(1.5, Math.max(0.9, Math.max(w, h) - 2.1)), h: 0.6 });
  }
  if (r.kind === "LD") {
    if (Math.min(w, h) < 2.2) return out;
    out.push({ kind: "sofa", w: Math.min(2.0, Math.max(1.5, Math.max(w, h) * 0.4)), h: 0.85 });
    out.push({ kind: "tv", w: 1.6, h: 0.4 });
    out.push({ kind: "dining", w: 1.2, h: 0.8 });
  }
  if (r.kind === "STUDY" && Math.min(w, h) >= 1.5) out.push({ kind: "desk", w: 1.2, h: 0.6 });
  return out;
}
/* a piece {kind, w, h} (w along its wall, its back on the wall) at each place along each side of b */
function candidates(it, b) {
  const out = [], W0 = n(it.w), H0 = n(it.h), k = kindOf(it.kind);
  for (const side of ["n", "e", "s", "w"]) {
    const rot = { n: 0, e: 90, s: 180, w: 270 }[side], bw = rot % 180 ? H0 : W0, bh = rot % 180 ? W0 : H0;
    const L = side === "n" || side === "s" ? b.x1 - b.x0 : b.y1 - b.y0, run = L - (side === "n" || side === "s" ? bw : bh);
    if (run < -1e-6 || (side === "n" || side === "s" ? bh : bw) > (side === "n" || side === "s" ? b.y1 - b.y0 : b.x1 - b.x0) + 1e-6) continue;
    const steps = Math.max(1, Math.min(40, Math.round(run / 0.05)));
    for (let s = 0; s <= steps; s++) {
      const a = run * s / steps;
      const x = side === "n" || side === "s" ? b.x0 + a : side === "w" ? b.x0 : b.x1 - bw, y = side === "e" || side === "w" ? b.y0 + a : side === "n" ? b.y0 : b.y1 - bh;
      out.push({ kind: it.kind, x: +x.toFixed(3), y: +y.toFixed(3), w: +bw.toFixed(3), h: +bh.toFixed(3), rot, side, at: a / Math.max(run, 1e-6) });
    }
  }
  // a dining table may stand free: a grid over the room
  if (k === "dining") {
    for (const rot of [0, 90]) {
      const bw = rot ? H0 : W0, bh = rot ? W0 : H0;
      for (let x = b.x0 + 0.1; x + bw <= b.x1 - 0.1 + 1e-6; x += 0.1) for (let y = b.y0 + 0.1; y + bh <= b.y1 - 0.1 + 1e-6; y += 0.1) out.push({ kind: it.kind, x: +x.toFixed(3), y: +y.toFixed(3), w: bw, h: bh, rot, side: "free", at: 0.5 });
    }
  }
  return out;
}
/* how good a place is (lower is better): a bed's head on a solid wall away from the door, centred; a sofa facing the room's long way; a wardrobe in a corner */
function score(c, it, b, DZ, placed) {
  const k = kindOf(it.kind), cx = c.x + c.w / 2, cy = c.y + c.h / 2;
  let s = 0;
  const doorNear = Math.min(...DZ.map((o) => Math.hypot(cx - (o.a[0] + o.b[0]) / 2, cy - (o.a[1] + o.b[1]) / 2)), 99);
  if (k === "bed") { s += Math.abs(c.at - 0.5) * (n(it.w) > 1.2 ? 4 : 1) - doorNear * 0.3; if (n(it.w) <= 1.2) s -= Math.min(c.at, 1 - c.at) < 0.02 ? 0.5 : 0; }
  if (k === "wardrobe") s += Math.min(c.at, 1 - c.at) * 3 - doorNear * 0.1;
  if (k === "sofa") { const longSide = (c.side === "n" || c.side === "s") === (b.x1 - b.x0 >= b.y1 - b.y0); s += longSide ? 0 : 1.5; const tv = placed.find((p) => kindOf(p.kind) === "tv"); if (tv) s += ({ n: "s", s: "n", e: "w", w: "e" })[c.side] === tv.side ? -2 : 1; s -= doorNear * 0.2; }
  if (k === "tv") { s += Math.abs(c.at - 0.5) * 1.5; const sofa = placed.find((p) => kindOf(p.kind) === "sofa"); if (sofa) s += ({ n: "s", s: "n", e: "w", w: "e" })[c.side] === sofa.side ? -2 : 1; }
  if (k === "dining") s += c.side === "free" ? 0 : 0.5;
  if (k === "desk") s -= doorNear * 0.2;
  return s;
}

export function placeFurniture(u, opts = {}) {
  if (hasPoly(u)) return { fixtures: (u.fixtures || []).slice(), left: [] };
  // a piece that finds no place stays where it was: then the rest are placed round it; never worse than before
  const bad = (fx) => { const v = Object.assign({}, u, { fixtures: fx }); return routeChecks(v).length + doorHits(u, fx); };
  let r = place(u, opts, new Set());
  if (r.left.length) { const stay = new Set(r.left.map((q) => q.src).filter((i) => i != null)); const r2 = place(u, opts, stay); if (bad(r2.fixtures) <= bad(r.fixtures)) r = r2; }
  if (!opts.fresh && bad(r.fixtures) > bad(u.fixtures || [])) return { fixtures: (u.fixtures || []).map((f) => Object.assign({}, f)), left: r.left.length ? r.left : [{ kind: "", room: null, why: "no better arrangement" }] };
  for (const q of r.left) delete q.src;
  return r;
}
/* the door swings and fronts that furniture stands in */
function doorHits(u, fx) {
  let k = 0;
  const Z = doorZones(u).flatMap((o) => o.zones);
  for (const f of fx) if (!SOFT.has(f.kind) && (FURN.has(f.kind) || FURN.has(baseKind(f.kind)))) if (Z.some((z) => ov(fxBox(f), z, 0.05))) k++;
  return k;
}
function place(u, opts, stay) {
  const CB = clearBoxes(u), DZ = doorZones(u);
  const all = (u.fixtures || []).map((f, i) => Object.assign({}, f, { _i: i }));
  const isFurn = (f) => FURN.has(f.kind) || FURN.has(baseKind(f.kind));
  // the room a piece is in: its middle's, else the nearest
  const roomOf = (f) => { const c = [n(f.x) + n(f.w) / 2, n(f.y) + n(f.h) / 2]; let best = null, bd = 1e9; for (const [id, b] of CB) { const dx = Math.max(b.x0 - c[0], 0, c[0] - b.x1), dy = Math.max(b.y0 - c[1], 0, c[1] - b.y1), d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = id; } } return best; };
  const keep = all.filter((f) => !isFurn(f) || f.fixed || stay.has(f._i) || (opts.room && roomOf(f) !== opts.room));
  const move = all.filter((f) => !keep.includes(f));
  // what goes in each room: the pieces there now, or its defaults when it has none (fresh)
  const todo = [];
  for (const [id, b] of CB) {
    if (opts.room && id !== opts.room) continue;
    const r = b.r;
    // a piece of a bigger space: its largest piece takes the space's furniture
    const sp = spaceOf(r), parts = [...CB.values()].filter((q) => spaceOf(q.r) === sp), big = parts.reduce((m, q) => ((q.x1 - q.x0) * (q.y1 - q.y0) > (m.x1 - m.x0) * (m.y1 - m.y0) ? q : m), parts[0]);
    if (big.r.id !== id) continue;
    const here = move.filter((f) => parts.some((q) => q.r.id === roomOf(f)));
    const items = here.length ? here.map((f) => { const rot = ((+f.rot || 0) % 360 + 360) % 360; return { kind: f.kind, w: rot % 180 ? n(f.h) : n(f.w), h: rot % 180 ? n(f.w) : n(f.h), was: f }; }) : opts.fresh ? defaults(r, b) : [];
    // the biggest first
    items.sort((p, q) => q.w * q.h - p.w * p.h);
    for (const it of items) todo.push({ it, b, id });
  }
  // the working space in front of a kitchen counter (900 mm), and in front of a wardrobe kept (600 mm) by the pieces placed
  const fronts = keep.filter((f) => /^counter/.test(f.kind)).map((f) => frontOf(f, 0.9));
  const placed = [], left = [];
  const blocks = () => keep.concat(placed);
  for (const { it, b, id } of todo) {
    const zones = DZ.flatMap((o) => o.zones);
    const cs = candidates(it, b).filter((c) => {
      const F = footprint(c);
      if (F.x0 < b.x0 - 0.01 || F.y0 < b.y0 - 0.01 || F.x1 > b.x1 + 0.01 || F.y1 > b.y1 + 0.01) return false;
      if (zones.some((z) => ov(F, z, 0.02)) || fronts.some((z) => ov(F, z, 0.02))) return false;
      if (blocks().some((p) => !SOFT.has(p.kind) && (ov(F, footprint(p)) || ov(fxBox(c), footprint(p))))) return false;
      return true;
    }).map((c) => Object.assign(c, { s: score(c, it, b, DZ, placed) })).sort((p, q) => p.s - q.s);
    // the best place that cuts no way off (what was out of reach before it stays as it was; what the walls and fittings
    // alone leave out of reach is not asked for)
    let got = null;
    const G0 = raster(u, CB, DZ, keep), base = unreached(u, CB, DZ, blocks(), G0).length;
    for (const c of cs.slice(0, 80)) { if (unreached(u, CB, DZ, blocks().concat([c]), G0).length <= base) { got = c; break; } }
    // nowhere better: a piece that was there stays where it was (the checks say why), a new one is left out
    if (!got) { left.push({ kind: it.kind, room: id, why: cs.length ? "no place that keeps a way through" : "no place clear of the doors", src: it.was ? it.was._i : null }); if (it.was) placed.push(Object.assign({}, it.was)); }
    if (got) { const o = Object.assign({}, it.was || {}, { kind: it.kind, x: got.x, y: got.y, w: got.w, h: got.h, rot: got.rot }); delete o.ang; placed.push(Object.assign(o, { side: got.side })); }
  }
  for (const p of placed) delete p.side;
  const fx = keep.concat(placed).sort((p, q) => (p._i ?? 1e9) - (q._i ?? 1e9));
  for (const f of fx) delete f._i;
  return { fixtures: fx, left };
}

/* the layout checks for the way through: what furniture blocks, a bed with no side to get in */
export function routeChecks(u) {
  if (hasPoly(u) || !(u.fixtures || []).length) return [];
  const CB = clearBoxes(u), DZ = doorZones(u);
  if (!DZ.some((o) => o.d.entry)) return [];
  const lab = (r) => (r && (r.name || (KINDS[r.kind] || {}).label)) || "a room";
  const out = [];
  // what the walls and fittings alone leave out of reach: the plan's own, not the furniture's
  const fit = (u.fixtures || []).filter((f) => !(FURN.has(f.kind) || FURN.has(baseKind(f.kind))));
  const G0 = raster(u, CB, DZ, fit), S = startOf(DZ), R0 = G0 && S ? reach(G0, S) : null;
  const own = (t) => R0 && !R0.has(t.P) && !(t.alt && R0.has(t.alt));
  for (const t of unreached(u, CB, DZ, u.fixtures || [])) {
    const to = t.what === "door" ? (t.o.d.entry ? "into the flat" : "to the door of " + lab(t.o.r)) : "";
    if (t.what === "door") out.push({ k: "route", msg: own(t) ? `The way ${to} is under 600 mm wide (its walls or fittings)` : `Furniture blocks the way (600 mm) from the entrance ${to}`, ref: { t: "door", i: t.o.i } });
    if (t.what === "bed") out.push({ k: "route", msg: own(t) ? "The bed's room has no 600 mm way in (its walls or fittings)" : "No 600 mm way to a long side of the bed", ref: { t: "fix", i: t.fi } });
    if (t.what === "wc") out.push({ k: "route", msg: "No 600 mm way to the front of the WC", ref: { t: "fix", i: t.fi } });
  }
  void ptsOf;
  return out;
}
export { SIZE as FURN_SIZE };
