/* Site study, stage 5: the podium and its car park. Pure: tested in
 * tests/park.test.mjs. Metres about the site's centre (x east, y north).
 *
 *   Stalls, aisles, ramps: PNAP APP-111 Appendix A, Tables 1-3 (rev. 7/2019).
 *   Accessible spaces: Design Manual: Barrier Free Access 2008, Division 2,
 *     para 8(2) (obligatory) - 1-50: 1, 51-150: 2, 151-250: 3, 251-350: 4,
 *     351-450: 5, above 450: 6; 3.5 m wide (2.5 m each beside a shared
 *     1.2 m loading area).
 *   Provision: HKPSG Chapter 8, Table 1 (private housing) - GPS 1 car space
 *     per 4-7 flats x R1 (flat size) x R2 (rail) x R3 (domestic plot ratio);
 *     1 L/UL bay per 800 flats or part, at least 1 a block; retail and office
 *     by their GFA (Tables 4, 5).
 *   GFA: PNAP APP-2 para 15-19 - car parks underground 100% disregarded;
 *     above ground not more than two floors 100%, other floors 50%; 100%
 *     where site constraints make underground infeasible or where required
 *     under lease; all only where the spaces are EV charging-enabling.
 *     Loading / unloading: ground 100%, above ground 50%.
 */
import { inset as insetPoly } from "./massingcore.js";
import * as AP from "./arcpath.js";
const n = (x, d = 0) => (x === "" || x == null || isNaN(Number(x)) ? d : Number(x));

export const STALLS = {
  car: { label: "Private car", l: 5, w: 2.5, head: 2.4, color: "#5b7fa6" },
  dis: { label: "Accessible (PwD)", l: 5, w: 3.5, head: 2.4, color: "#1f6feb" },
  mc: { label: "Motorcycle", l: 2.4, w: 1, head: 2.4, color: "#8a6bbd" },
  lgv: { label: "Light goods vehicle", l: 7, w: 3.5, head: 3.6, color: "#c27b20" },
  hgv: { label: "Medium / heavy goods", l: 11, w: 3.5, head: 4.7, color: "#b4520a" },
  coach: { label: "Coach / bus", l: 12, w: 3.5, head: 3.8, color: "#9c3f1c" },
  lb: { label: "Light bus", l: 8, w: 3, head: 3.3, color: "#a65d3f" },
};
// car park aisles (APP-111 Table 1): by the parking angle, desirable / minimum / absolute
export const AISLE = {
  car: { 0: [3], 30: [3], 45: [3.6], 60: [4.2], 70: [4.7], 80: [5.3], 90: [6, 5.5, 5.0], "90-2": [7.5, 6.0, 5.5] },
  lgv: { 45: [7], 90: [10] }, hgv: { 45: [8], 90: [12, 10], "90-2": [16, 10] },
};
export const RAMP = {
  grad: { car: { straight: [10, 7, 6], helical: [12.5, 8] }, goods: { straight: [10, 8], helical: [12.5, 10] } },
  width: { straight: { one: 3.0, two: 6.0, twoMin: 5.5 }, helical: { one: 3.65 } },
  clear: { straight: 0.3, helical: 0.6 }, radius: { straight: 5.5, helical: 9 },
  src: "PNAP APP-111 Appendix A, Tables 2 and 3",
};

/* ---------- provision */
export function accessibleFor(cars) {
  const c = Math.max(0, Math.round(n(cars)));
  if (!c) return 0;
  return c <= 50 ? 1 : c <= 150 ? 2 : c <= 250 ? 3 : c <= 350 ? 4 : c <= 450 ? 5 : 6;
}
export const R1 = (gfa) => (gfa <= 40 ? 0.5 : gfa <= 70 ? 1.2 : gfa <= 100 ? 2.4 : gfa <= 130 ? 4.1 : gfa <= 160 ? 5.5 : 7.0);
export const R3 = (dpr) => (dpr <= 1 ? 1.3 : dpr <= 2 ? 1.1 : dpr <= 5 ? 1.0 : dpr <= 8 ? 0.9 : 0.75);
/* the HKPSG provision for a private housing scheme:
   o = {flats: [{gfa, n}], gps (flats per space, 4-7), rail (within 500 m of a station), dpr, blocks,
        retail (GFA m²), office (GFA m²), mcPct (motorcycles: % of the cars), retailPer (150-300), officePer (150-200)} */
export function provision(o) {
  const gps = Math.max(4, Math.min(7, n(o.gps, 5.5))), R2 = o.rail ? 0.75 : 1, r3 = R3(n(o.dpr, 5));
  const bands = new Map();
  for (const f of o.flats || []) { const k = R1(n(f.gfa)); bands.set(k, (bands.get(k) || 0) + n(f.n)); }
  const rows = [...bands.entries()].sort((a, b) => a[0] - b[0]).map(([r1, nf]) => ({ r1, flats: nf, cars: nf / gps * r1 * R2 * r3 }));
  const flats = rows.reduce((s, r) => s + r.flats, 0);
  let cars = rows.reduce((s, r) => s + r.cars, 0);
  const retail = n(o.retail) > 0 ? n(o.retail) / n(o.retailPer, 200) : 0, office = n(o.office) > 0 ? officeCars(n(o.office), n(o.officePer, 175)) : 0;
  cars = Math.max(0, Math.ceil(cars - 1e-9)) + Math.max(0, Math.ceil(retail - 1e-9)) + Math.max(0, Math.ceil(office - 1e-9));
  const lulRes = flats ? Math.max(Math.ceil(flats / 800 - 1e-9), Math.max(1, n(o.blocks, 1))) : 0;
  const lul = lulRes + (n(o.retail) > 0 ? Math.ceil(n(o.retail) / n(o.retailLul, 1000) - 1e-9) : 0) + (n(o.office) > 0 ? Math.ceil(n(o.office) / n(o.officeLul, 2500) - 1e-9) : 0);
  const mc = Math.max(0, Math.ceil(cars * n(o.mcPct, 5) / 100 - 1e-9));
  cars = Math.max(0, cars);   // no flats: 0, not -0
  return { gps, R2, R3: r3, rows, flats, cars, dis: accessibleFor(cars), mc, lul, retailCars: Math.ceil(retail - 1e-9), officeCars: Math.ceil(office - 1e-9),
    src: "HKPSG Ch. 8 Table 1 (private housing); Tables 4, 5 (retail, office); BFA 2008 Div. 2 para 8(2)" };
}
function officeCars(g, per) { const first = Math.min(g, 15000), rest = Math.max(0, g - 15000); return first / per + rest / Math.max(per, 250); }

/* ---------- GFA (APP-2 para 18) - the share of a car park floor disregarded
   lv = {below: bool, above: k (its order among the car park floors above the ground, 1 = the lowest), ground: bool,
         kind: "car" | "load", constraint: bool (site constraints / under lease), ev: bool} */
export function disregard(lv) {
  if (lv.kind === "load") return lv.below || lv.ground ? 1 : lv.constraint ? 1 : 0.5;
  if (lv.ev === false) return 0;
  if (lv.below || lv.constraint) return 1;
  return n(lv.above, 1) <= 2 ? 1 : 0.5;
}

/* ---------- geometry */
const inPoly = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
export const area = (P) => { let s = 0; for (let k = 0; k < P.length; k++) { const p = P[k], q = P[(k + 1) % P.length]; s += p[0] * q[1] - q[0] * p[1]; } return Math.abs(s) / 2; };
const rot = (a) => { const c = Math.cos(a), s = Math.sin(a); return { to: ([x, y]) => [x * c + y * s, -x * s + y * c], from: ([u, v]) => [u * c - v * s, u * s + v * c] }; };
const rect = (u0, v0, u1, v1, F) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(F.from);
/* a rectangle (in the aisle frame) inside the plate and clear of the obstacles: its corners, edges' middles and middle */
function fits(u0, v0, u1, v1, plate, obs, m = 0) {
  const P = [[u0 + m, v0 + m], [u1 - m, v0 + m], [u1 - m, v1 - m], [u0 + m, v1 - m], [(u0 + u1) / 2, v0 + m], [(u0 + u1) / 2, v1 - m], [u0 + m, (v0 + v1) / 2], [u1 - m, (v0 + v1) / 2], [(u0 + u1) / 2, (v0 + v1) / 2]];
  if (!P.every((p) => inPoly(plate, p[0], p[1]))) return false;
  for (const O of obs) { if (P.some((p) => inPoly(O, p[0], p[1]))) return false; if (O.some((q) => q[0] > u0 + m && q[0] < u1 - m && q[1] > v0 + m && q[1] < v1 - m)) return false; }
  return true;
}
/* the car park filled: rows of 90° stalls each side of aisles running along `angle` (degrees, from x),
   a cross aisle at one end joining them (`cross`: "start" | "end" | "none").
   o = {angle, stall ("car"), aisle (m: 6 one-way, 7.5 two-way), cross, obstacles: [poly], margin (to walls, 0.3)}
   -> {bays: [{pts, type, ev}], aisles: [{pts}], n, per (m² a bay of the plate)} */
export function autoFill(plate, o = {}) {
  if (!plate || plate.length < 3) return { bays: [], aisles: [], n: 0, per: 0 };
  const ang = n(o.angle, 0) * Math.PI / 180, F = rot(ang), S = STALLS[o.stall || "car"], L = S.l, W = S.w, A = n(o.aisle, 6), mg = n(o.margin, 0.3);
  const P = plate.map(F.to), OB = (o.obstacles || []).filter((q) => q && q.length >= 3).map((q) => q.map(F.to));
  const us = P.map((p) => p[0]), vs = P.map((p) => p[1]), U0 = Math.min(...us), U1 = Math.max(...us), V0 = Math.min(...vs), V1 = Math.max(...vs);
  const cross = o.cross || "start";
  let best = null;
  // the offsets across and along tried, the most bays kept
  for (let dv = 0; dv < 2 * L + A - 1e-9; dv += 0.5) for (let du = 0; du < W - 1e-9; du += 0.5) {
    const bays = [], aisles = [];
    const ca = cross === "none" ? null : cross === "end" ? [U1 - mg - A, U1 - mg] : [U0 + mg, U0 + mg + A];
    const uA = (ca && cross === "start" ? ca[1] : U0 + mg) + du, uB = ca && cross === "end" ? ca[0] : U1 - mg;
    // bay | aisle | bay, again and again; what is left at the far side (an aisle and a row deep): one row on its aisle
    const mods = [];
    let v = V0 + mg + dv - (2 * L + A);
    for (; v + 2 * L + A <= V1 - mg + 1e-9 || v < V0; v += 2 * L + A) mods.push({ rows: [[v, v + L], [v + L + A, v + 2 * L + A]], ai: [v + L, v + L + A] });
    if (v + L + A <= V1 - mg + 1e-9) mods.push({ rows: [[v, v + L]], ai: [v + L, v + L + A] });
    for (const { rows, ai } of mods) {
      let any = false, lo = Infinity, hi = -Infinity;
      for (const [r0, r1] of rows) for (let u = uA; u + W <= uB + 1e-9; u += W) {
        if (!fits(u, r0, u + W, r1, P, OB, 0.02)) continue;
        bays.push({ u, v0: r0, v1: r1 }); any = true; lo = Math.min(lo, u); hi = Math.max(hi, u + W);
      }
      if (any) aisles.push({ u0: ca && cross === "start" ? ca[0] : lo, u1: ca && cross === "end" ? ca[1] : hi, v0: ai[0], v1: ai[1] });
    }
    // bays whose aisle is not on the plate (the aisle runs through a wall) dropped with it
    const okA = aisles.filter((a) => fits(Math.max(a.u0, U0), a.v0, Math.min(a.u1, U1), a.v1, P, OB, 0.05) || segFree(a, P, OB));
    const keep = bays.filter((b) => okA.some((a) => Math.abs(a.v0 - b.v1) < 1e-6 || Math.abs(a.v1 - b.v0) < 1e-6));
    if (!best || keep.length > best.bays.length) best = { bays: keep, aisles: okA, ca };
  }
  const out = { bays: best.bays.map((b) => ({ pts: rect(b.u, b.v0, b.u + W, b.v1, F), type: o.stall || "car", ev: true })), aisles: best.aisles.map((a) => ({ pts: rect(a.u0, a.v0, a.u1, a.v1, F) })) };
  // the cross aisle: the whole depth of the rows it serves
  if (best.ca && best.aisles.length) { const vlo = Math.min(...best.aisles.map((a) => a.v0), ...best.bays.map((b) => b.v0)), vhi = Math.max(...best.aisles.map((a) => a.v1), ...best.bays.map((b) => b.v1)); out.aisles.push({ pts: rect(best.ca[0], vlo, best.ca[1], vhi, F), cross: true }); }
  out.n = out.bays.length; out.per = out.n ? area(plate) / out.n : 0;
  return out;
}
function segFree(a, P, OB) { for (let u = a.u0 + 0.5; u < a.u1; u += 1) if (!fits(u, a.v0, Math.min(u + 0.5, a.u1), a.v1, P, OB, 0.05)) return false; return true; }

/* ---------- ramps: r = {kind: "straight" | "helical", veh: "car" | "goods", dz, len, w, twoWay} -> checks */
export function rampChecks(r) {
  const out = [], k = r.kind === "helical" ? "helical" : "straight", g = RAMP.grad[r.veh === "goods" ? "goods" : "car"][k], L = n(r.len), dz = Math.abs(n(r.dz));
  const one = L > 0 && dz > 0 ? L / dz + 1e-9 : null;
  if (one != null) {
    const absMax = g[2] || g[1];
    if (one < absMax - 1e-9) out.push({ lvl: "bad", msg: `1:${one.toFixed(1)} is steeper than 1:${absMax}${g[2] ? " (absolute)" : " (the maximum)"}` });
    else if (one < g[1] - 1e-9) out.push({ lvl: "warn", msg: `1:${one.toFixed(1)} is steeper than 1:${g[1]} (the maximum; ${g[2] ? `1:${g[2]} absolute` : ""})` });
    else if (one < g[0] - 1e-9) out.push({ lvl: "note", msg: `1:${one.toFixed(1)}: within the maximum, steeper than the desirable 1:${g[0]}` });
  }
  const w = n(r.w), W = RAMP.width[k];
  if (r.twoWay && k === "straight") { if (w < W.twoMin - 1e-9) out.push({ lvl: "bad", msg: `${w} m: under ${W.twoMin} m for a two-way ramp (${W.two} m desirable; two-way ramps are not recommended)` }); else out.push({ lvl: "note", msg: "Two-way ramps are not recommended in a multi-storey car park" }); }
  else if (w < W.one - 1e-9) out.push({ lvl: "bad", msg: `${w} m: under ${W.one} m between kerbs (${k}, one-way)` });
  return { grad: one, checks: out };
}
/* the length a ramp needs to rise dz at its desirable / maximum gradient */
export function rampLength(dz, kind = "straight", veh = "car") { const g = RAMP.grad[veh === "goods" ? "goods" : "car"][kind === "helical" ? "helical" : "straight"]; return { want: Math.abs(dz) * g[0], min: Math.abs(dz) * (g[2] || g[1]), max: Math.abs(dz) * g[1] }; }

/* ---------- reach: every bay on an aisle joined to an entry (a ramp, a road crossing the plate) */
const bbox = (P) => [Math.min(...P.map((p) => p[0])), Math.min(...P.map((p) => p[1])), Math.max(...P.map((p) => p[0])), Math.max(...P.map((p) => p[1]))];
const touch = (A, B, e = 0.6) => { const a = bbox(A), b = bbox(B); return a[0] <= b[2] + e && b[0] <= a[2] + e && a[1] <= b[3] + e && b[1] <= a[3] + e && polysNear(A, B, e); };
function polysNear(A, B, e) {
  if (A.some((p) => inPoly(B, p[0], p[1])) || B.some((p) => inPoly(A, p[0], p[1]))) return true;
  const sd = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1e-12, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2)); return Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]); };
  for (let i = 0; i < A.length; i++) for (let j = 0; j < B.length; j++) { if (sd(A[i], B[j], B[(j + 1) % B.length]) <= e || sd(B[j], A[i], A[(i + 1) % A.length]) <= e) return true; }
  // crossing with no corner inside (two aisles across each other)
  for (let i = 0; i < A.length; i++) for (let j = 0; j < B.length; j++) if (segX(A[i], A[(i + 1) % A.length], B[j], B[(j + 1) % B.length])) return true;
  return false;
}
/* lv = {bays, aisles, entries: [poly]} -> {reached: Set of bay indices, lost: [indices]} */
export function reach(lv) {
  const A = (lv.aisles || []).map((a) => a.pts), E = (lv.entries || []).filter((q) => q && q.length >= 3);
  const on = new Array(A.length).fill(false), Q = [];
  A.forEach((a, i) => { if (E.some((e) => touch(a, e, 0.6))) { on[i] = true; Q.push(i); } });
  while (Q.length) { const i = Q.pop(); A.forEach((b, j) => { if (!on[j] && touch(A[i], b, 0.05)) { on[j] = true; Q.push(j); } }); }
  const reached = new Set(), lost = [];
  (lv.bays || []).forEach((b, k) => { const ok = A.some((a, i) => on[i] && touch(b.pts, a, 0.05)) || E.some((e) => touch(b.pts, e, 0.05)); if (ok) reached.add(k); else lost.push(k); });
  return { reached, lost, aislesOn: on };
}
/* the counts by type: {car, dis, mc, lgv, ..., ev, total} */
export function counts(bays) {
  const c = { total: 0, ev: 0 };
  for (const b of bays || []) { c[b.type] = (c[b.type] || 0) + 1; c.total++; if (b.ev !== false) c.ev++; }
  return c;
}
/* a level's checks: lv = {h (storey height), slab (structure allowance), bays, aisles, ramps: [{...ramp, dz}], entries, loading: [{pts, front}]} */
export function levelChecks(lv) {
  const out = [], head = n(lv.h) - n(lv.slab, 0.6);
  const need = Math.max(0, ...(lv.bays || []).map((b) => (STALLS[b.type] || STALLS.car).head));
  if ((lv.bays || []).length && head < need - 1e-9) out.push({ lvl: "bad", msg: `Headroom ${head.toFixed(2)} m (storey ${n(lv.h)} m less ${n(lv.slab, 0.6)} m of structure): under ${need} m for its largest vehicle (APP-111 Table 1)` });
  for (const [i, r] of (lv.ramps || []).entries()) for (const c of rampChecks(r).checks) if (c.lvl !== "note") out.push({ lvl: c.lvl, msg: `Ramp ${i + 1}: ${c.msg}`, ramp: i });
  if ((lv.bays || []).length && (lv.aisles || []).length) {
    const R = reach(lv);
    if (!(lv.entries || []).length) out.push({ lvl: "warn", msg: "No way in: draw a ramp (or a road on the ground) reaching an aisle" });
    else if (R.lost.length) out.push({ lvl: "bad", msg: `${R.lost.length} space${R.lost.length > 1 ? "s" : ""} not reached from a ramp or road through the aisles`, bays: R.lost });
  }
  // a loading bay needs about a vehicle's length clear in front of it to reverse in (APP-111 guideline (iv))
  for (const b of (lv.bays || []).filter((q) => q.type === "lgv" || q.type === "hgv")) {
    const L = STALLS[b.type].l, front = (lv.aisles || []).some((a) => touch(b.pts, a.pts, 0.05) && Math.min(bbox(a.pts)[2] - bbox(a.pts)[0], bbox(a.pts)[3] - bbox(a.pts)[1]) >= L - 1e-6);
    if (!front) out.push({ lvl: "warn", msg: `A ${STALLS[b.type].label.toLowerCase()} bay without about ${L} m clear in front to reverse in (APP-111 guideline (iv); a turntable where severely constrained)` });
  }
  return out;
}

/* ---------- the levels of the massing that can hold parking: the blocks on the ground (podium, basement),
   floor by floor, and the open site at ground level. md: the model (XY), st: M.stacks(md) */
export function levelsOf(md, st) {
  const out = [];
  const blocks = (md.blocks || []).filter((b) => !b.on && b.fp && b.fp.length >= 3);
  for (const b of blocks) {
    const x = (st || []).find((q) => q.block.id === b.id); if (!x) continue;
    const seen = new Map();
    for (const s of x.storeys) {
      const k = s.gi + ":" + (seen.get(s.gi) || 0); seen.set(s.gi, (seen.get(s.gi) || 0) + 1);
      out.push({ key: b.id + "|" + k, bid: b.id, gi: s.gi, block: b.name || "Podium", no: s.no, below: !!s.below, ground: Math.abs(s.z0) < 1e-6, z0: s.z0, h: s.h, use: s.use, fp: s.fp, part: s.part });
    }
  }
  // above-ground car park floors: their order (APP-2 para 18(b): not more than two floors 100%)
  let k = 0; for (const l of out.filter((q) => !q.below && (q.use === "car")).sort((a, b) => a.z0 - b.z0)) l.carAbove = ++k;
  return out.sort((a, b) => a.z0 - b.z0);
}
export const label = (l) => (l.below ? l.no : l.ground ? "G/F" : `${Math.round(l.z0 / Math.max(l.h, 1)) || ""}/F`.replace(/^\/F/, "1/F"));

/* ======================================================================
 * The car park driven by its aisles (release 2027-04-26): the areas any
 * polygon, the entries, cores, columns on a grid, and the aisles - each
 * side a row of stalls laid along it, so an edit to an aisle or a stall
 * re-lays the row (a motorcycle in place of a car: the next ones move up).
 * ==================================================================== */

/* a stall at angle th (degrees from the aisle; 90 square, 0 parallel): its pitch along the aisle and its depth from it */
export function stallSize(type, th = 90) {
  const S = STALLS[type] || STALLS.car, a = n(th, 90) * Math.PI / 180;
  if (n(th, 90) < 1) return { pitch: type === "car" || type === "dis" ? 6.0 : S.l, depth: S.w, along: true };   // parallel: 6.0 m a car (the office's figure; not in APP-111)
  return { pitch: S.w / Math.sin(a), depth: S.l * Math.sin(a) + S.w * Math.cos(a) };
}
/* APP-111 Table 1: the aisle for an angle, one- or two-way (90°): desirable, minimum */
export function aisleFor(th = 90, way = 1, veh = "car") {
  const T = AISLE[veh] || AISLE.car, k = Math.round(n(th, 90));
  if (k >= 89 && way === 2 && T["90-2"]) return { want: T["90-2"][0], min: T["90-2"][1] || T["90-2"][0], abs: T["90-2"][2] || T["90-2"][1] || T["90-2"][0] };
  const ks = Object.keys(T).filter((q) => !/-/.test(q)).map(Number).sort((a, b) => a - b), kk = ks.reduce((m, q) => (Math.abs(q - k) < Math.abs(m - k) ? q : m), ks[0]);
  const v = T[kk]; return { want: v[0], min: v[1] || v[0], abs: v[2] || v[1] || v[0] };
}

/* ---------- the grid: columns at its lines' crossings, the setting-out point o, along ang (degrees) */
export function parseSpacings(s) {
  // "8.1, 8.1, 7.5" or "8.1x5" (five of 8.1) or both
  const out = [];
  for (const part of String(s || "").split(/[,;\s]+/).filter(Boolean)) { const m = part.match(/^([\d.]+)\s*[x×*]\s*(\d+)$/i); if (m) { for (let k = 0; k < +m[2]; k++) out.push(+m[1]); } else if (+part > 0) out.push(+part); }
  return out;
}
export function gridLines(g) {
  if (!g || !g.on) return { u: [], v: [], lines: [] };
  const a = n(g.ang) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), o = g.o || [0, 0];
  const cum = (L) => { const out = [0]; for (const d of L || []) out.push(out[out.length - 1] + n(d)); return out; };
  const U = cum(Array.isArray(g.xs) ? g.xs : parseSpacings(g.xs)), V = cum(Array.isArray(g.ys) ? g.ys : parseSpacings(g.ys));
  const P = (u, v) => [o[0] + u * c - v * s, o[1] + u * s + v * c], ext = 1.5;
  const lines = [...U.map((u, i) => ({ k: "u", i, a: P(u, V[0] - ext), b: P(u, V[V.length - 1] + ext), lab: String(i + 1) })), ...V.map((v, j) => ({ k: "v", j, a: P(U[0] - ext, v), b: P(U[U.length - 1] + ext, v), lab: String.fromCharCode(65 + (j % 26)) }))];
  return { u: U, v: V, lines, P };
}
export function columns(g, extra = []) {
  const out = [];
  if (g && g.on) {
    const G = gridLines(g), w = n((g.col || [])[0], 0.6), h = n((g.col || [])[1], w), off = new Set(g.colsOff || []);
    const cs = g.colSize || {};
    G.u.forEach((u, i) => G.v.forEach((v, j) => { const k = i + "," + j, z = cs[k]; if (!off.has(k)) out.push({ at: G.P(u, v), w: z ? n(z[0], w) : w, h: z ? n(z[1], h) : h, ang: n(g.ang), key: k, own: !!z }); }));
  }
  for (const c of extra || []) out.push({ at: c.at, w: n(c.w, 0.6), h: n(c.h, n(c.w, 0.6)), ang: n(c.ang), extra: true });
  return out.map((c) => Object.assign(c, { pts: boxAt(c.at, c.w, c.h, c.ang) }));
}
const boxAt = (at, w, h, angDeg) => { const a = n(angDeg) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([x, y]) => [at[0] + x * c - y * s, at[1] + x * s + y * c]); };

/* ---------- the grid edited (as Revit's grids): its lines moved, added, deleted, its spacings typed, turned, fitted.
   Each returns a new grid with its spacings as arrays; the omitted columns and the columns' own sizes keep to their
   crossings ("i,j": i along u - the lines 1, 2, 3 -, j along v - A, B, C). axis: "u" (the lines 1, 2, 3 ... their
   spacings xs) or "v" (A, B, C ... ys). */
const SP = (x) => (Array.isArray(x) ? x.map(Number) : parseSpacings(x));
export function gridArr(g) { return Object.assign({}, g, { xs: SP(g.xs), ys: SP(g.ys), colsOff: (g.colsOff || []).slice(), colSize: Object.assign({}, g.colSize || {}) }); }
const RM = (v) => Math.round(v * 1000) / 1000;
const axisOf = (g, axis) => { const a = n(g.ang) * Math.PI / 180; return axis === "u" ? [Math.cos(a), Math.sin(a)] : [-Math.sin(a), Math.cos(a)]; };
/* the crossings' keys re-numbered along one axis: f(i) -> the new index, or null (gone) */
function rekey(g, axis, f) {
  const map = (k) => { const [i, j] = k.split(",").map(Number), x = f(axis === "u" ? i : j); if (x == null) return null; return axis === "u" ? x + "," + j : i + "," + x; };
  g.colsOff = g.colsOff.map(map).filter(Boolean);
  const cs = {}; for (const [k, v] of Object.entries(g.colSize)) { const m = map(k); if (m) cs[m] = v; } g.colSize = cs;
  return g;
}
const MIN = 0.5;
/* line i moved by d across (along its axis): only it moves - the spacings either side change */
export function gridMoveLine(g0, axis, i, d) {
  const g = gridArr(g0), S = axis === "u" ? g.xs : g.ys, u = axisOf(g, axis);
  if (i === 0) { const k = S.length ? Math.min(d, S[0] - MIN) : d; g.o = [RM(g.o[0] + u[0] * k), RM(g.o[1] + u[1] * k)]; if (S.length) S[0] = RM(S[0] - k); return g; }
  const lo = S[i - 1] + d < MIN ? MIN - S[i - 1] : d, k = i < S.length && S[i] - lo < MIN ? S[i] - MIN : lo;
  S[i - 1] = RM(S[i - 1] + k); if (i < S.length) S[i] = RM(S[i] - k);
  return g;
}
/* spacing k (between line k and line k + 1) typed: the lines after it move */
export function gridSpacing(g0, axis, k, v) { const g = gridArr(g0), S = axis === "u" ? g.xs : g.ys; if (k >= 0 && k < S.length) S[k] = RM(Math.max(MIN, n(v, S[k]))); return g; }
/* a line added: at the end or the start (a bay of the spacing there), or half-way between line k and k + 1 */
export function gridAddLine(g0, axis, where) {
  const g = gridArr(g0), S = axis === "u" ? g.xs : g.ys, u = axisOf(g, axis), last = S.length ? S[S.length - 1] : 8.1;
  if (where === "end") { S.push(last); return g; }
  if (where === "start") { const f = S.length ? S[0] : 8.1; S.unshift(f); g.o = [RM(g.o[0] - u[0] * f), RM(g.o[1] - u[1] * f)]; return rekey(g, axis, (i) => i + 1); }
  const k = Number(where); if (!(k >= 0 && k < S.length)) return g;
  const h = RM(S[k] / 2); S.splice(k, 1, h, RM(S[k] - h));
  return rekey(g, axis, (i) => (i > k ? i + 1 : i));
}
/* line i deleted: its two spacings one */
export function gridDelLine(g0, axis, i) {
  const g = gridArr(g0), S = axis === "u" ? g.xs : g.ys, u = axisOf(g, axis);
  if (!S.length) return g;
  if (i === 0) { const f = S.shift(); g.o = [RM(g.o[0] + u[0] * f), RM(g.o[1] + u[1] * f)]; }
  else if (i >= S.length) S.pop();
  else S.splice(i - 1, 2, RM(S[i - 1] + S[i]));
  return rekey(g, axis, (j) => (j === i ? null : j > i ? j - 1 : j));
}
/* turned by deg about a point (its setting-out point by default) */
const turn = (p, c, a) => { const C = Math.cos(a), S2 = Math.sin(a), x = p[0] - c[0], y = p[1] - c[1]; return [RM(c[0] + x * C - y * S2), RM(c[1] + x * S2 + y * C)]; };
export function gridRotate(g0, deg, about) { const g = gridArr(g0), c = about || g.o; g.o = turn(g.o, c, n(deg) * Math.PI / 180); g.ang = RM(n(g.ang) + n(deg)); return g; }
/* the grid over polygons: its setting-out point at their corner in its frame, bays of `step` to cover them */
export function gridFit(g0, polys, step = 8.1) {
  const g = gridArr(Object.assign({ ang: 0, col: [0.6, 0.6] }, g0)), a = n(g.ang) * Math.PI / 180, c = Math.cos(a), s2 = Math.sin(a);
  const all = (polys || []).flat().filter(Boolean); if (!all.length) return g;
  const us = all.map((p) => p[0] * c + p[1] * s2), vs = all.map((p) => -p[0] * s2 + p[1] * c);
  const u0 = Math.min(...us), u1 = Math.max(...us), v0 = Math.min(...vs), v1 = Math.max(...vs);
  g.o = [RM(u0 * c - v0 * s2), RM(u0 * s2 + v0 * c)];
  g.xs = Array(Math.max(1, Math.ceil((u1 - u0) / step - 1e-6))).fill(step);
  g.ys = Array(Math.max(1, Math.ceil((v1 - v0) / step - 1e-6))).fill(step);
  g.colsOff = []; g.colSize = {}; g.on = true;
  return g;
}
/* a level's car park turned by deg about a point: the grid, every aisle (their rows follow), the free stalls, the extra
   columns and the fill's direction (the cores, the entries, the areas and the ramps stay) */
export function rotateLevel(d, deg, about) {
  const a = n(deg) * Math.PI / 180, c = about;
  const out = Object.assign({}, d);
  if (d.grid && d.grid.on) out.grid = gridRotate(d.grid, deg, c);
  out.aisles = (d.aisles || []).map((x) => Object.assign({}, x, { path: x.path.map((p) => turn(p, c, a)) }));
  out.free = (d.free || []).map((x) => Object.assign({}, x, { pts: x.pts.map((p) => turn(p, c, a)) }));
  out.cols = (d.cols || []).map((x) => Object.assign({}, x, { at: turn(x.at, c, a), ang: RM(n(x.ang) + n(deg)) }));
  out.fill = Object.assign({}, d.fill || {}, { angle: RM(n((d.fill || {}).angle) + n(deg)) });
  return out;
}

/* ---------- the areas from the plate: the plate offset inward, one figure or one an edge */
export function extentFromPlate(plate, off) { return insetPoly(plate, off); }

/* ---------- geometry helpers: convex polygons overlapping (separating axes), points in any of polygons */
export function convexOverlap(A, B, e = 0.01) {
  for (const P of [A, B]) for (let i = 0; i < P.length; i++) {
    const p = P[i], q = P[(i + 1) % P.length], ax = [-(q[1] - p[1]), q[0] - p[0]], L = Math.hypot(ax[0], ax[1]) || 1; ax[0] /= L; ax[1] /= L;
    let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
    for (const r of A) { const d = r[0] * ax[0] + r[1] * ax[1]; a0 = Math.min(a0, d); a1 = Math.max(a1, d); }
    for (const r of B) { const d = r[0] * ax[0] + r[1] * ax[1]; b0 = Math.min(b0, d); b1 = Math.max(b1, d); }
    if (a1 <= b0 + e || b1 <= a0 + e) return false;
  }
  return true;
}
const bb = (P) => { let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; for (const p of P) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; } return [x0, y0, x1, y1]; };
const bbHit = (a, b, e = 0) => a[0] < b[2] + e && b[0] < a[2] + e && a[1] < b[3] + e && b[1] < a[3] + e;
/* a polygon (not convex, may be) and a convex one overlapping: an edge crossing, or one inside the other */
function polyHit(Pc, Q) {
  if (Q.some((q) => inPoly(Pc, q[0], q[1]))) return true;
  if (Pc.some((p) => inPoly(Q, p[0], p[1]))) return true;
  for (let i = 0; i < Pc.length; i++) for (let j = 0; j < Q.length; j++) if (segX(Pc[i], Pc[(i + 1) % Pc.length], Q[j], Q[(j + 1) % Q.length])) return true;
  return false;
}
function segX(a, b, c, d) { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); const d1 = o(c, d, a), d2 = o(c, d, b), d3 = o(a, b, c), d4 = o(a, b, d); return ((d1 > 1e-9 && d2 < -1e-9) || (d1 < -1e-9 && d2 > 1e-9)) && ((d3 > 1e-9 && d4 < -1e-9) || (d3 < -1e-9 && d4 > 1e-9)); }
/* a convex shape wholly inside one of the areas: its corners and a few points along its edges */
function insideAny(Q, areas) {
  const S = []; for (let i = 0; i < Q.length; i++) { const p = Q[i], q = Q[(i + 1) % Q.length]; S.push(p, [(p[0] * 2 + q[0]) / 3, (p[1] * 2 + q[1]) / 3], [(p[0] + q[0] * 2) / 3, (p[1] + q[1] * 2) / 3]); }
  const shrink = (p) => { const c = [Q.reduce((s, r) => s + r[0], 0) / Q.length, Q.reduce((s, r) => s + r[1], 0) / Q.length]; return [p[0] + (c[0] - p[0]) * 0.004, p[1] + (c[1] - p[1]) * 0.004]; };
  return areas.some((A) => S.every((p) => { const q = shrink(p); return inPoly(A, q[0], q[1]); }) && !A.some((v) => inPoly(Q, v[0], v[1]) && !onEdge(Q, v)));
}
const onEdge = (Q, v) => Q.some((p, i) => { const q = Q[(i + 1) % Q.length], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1; const t = ((v[0] - p[0]) * dx + (v[1] - p[1]) * dy) / (L * L), d = Math.abs((v[0] - p[0]) * dy - (v[1] - p[1]) * dx) / L; return t >= -1e-6 && t <= 1 + 1e-6 && d < 0.02; });

/* an aisle's band: the rectangle along its centre line, w wide */
export function aisleBand(a) {
  const [p, q] = a.path, L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, d = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], nl = [-d[1], d[0]], h = n(a.w, 6) / 2;
  return [[p[0] + nl[0] * h, p[1] + nl[1] * h], [q[0] + nl[0] * h, q[1] + nl[1] * h], [q[0] - nl[0] * h, q[1] - nl[1] * h], [p[0] - nl[0] * h, p[1] - nl[1] * h]];
}
/* a stall on a side of an aisle at s along it: its outline (a parallelogram for an angled stall) */
function stallAt(a, side, s, type, th) {
  const [p, q] = a.path, L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, d = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], sg = side === "l" ? 1 : -1, nn = [-d[1] * sg, d[0] * sg], h = n(a.w, 6) / 2;
  const z = stallSize(type, th), A = Math.max(1, n(th, 90)) * Math.PI / 180;
  const o = [p[0] + d[0] * s + nn[0] * h, p[1] + d[1] * s + nn[1] * h];
  if (z.along) return [o, [o[0] + d[0] * z.pitch, o[1] + d[1] * z.pitch], [o[0] + d[0] * z.pitch + nn[0] * z.depth, o[1] + d[1] * z.pitch + nn[1] * z.depth], [o[0] + nn[0] * z.depth, o[1] + nn[1] * z.depth]];
  // the stall's long side leans along the aisle by its angle: e = cos d + sin n, as far as the depth
  const e = [Math.cos(A) * d[0] + Math.sin(A) * nn[0], Math.cos(A) * d[1] + Math.sin(A) * nn[1]], le = z.depth / Math.sin(A);
  return [o, [o[0] + d[0] * z.pitch, o[1] + d[1] * z.pitch], [o[0] + d[0] * z.pitch + e[0] * le, o[1] + d[1] * z.pitch + e[1] * le], [o[0] + e[0] * le, o[1] + e[1] * le]];
}

/* the rows laid: lv = {extents: [poly], obstacles: [poly] (columns, cores, obstacles, ramps), aisles, free: [{pts, type, ev}]}
   -> {stalls: [{pts, type, ev, aisle, side, item (index | null), k}], bands: [poly]} */
export function layoutRows(lv, step = 0.05) {
  const areas = (lv.extents || []).filter((q) => q && q.length >= 3), aisles = lv.aisles || [];
  const bands = aisles.map(aisleBand);
  // the obstacles 20 mm smaller: three 2.5 m stalls fit the 7.5 m between 0.6 m columns on an 8.1 m grid, as they are meant to
  const shrunk = (q) => { const c = [q.reduce((s2, p) => s2 + p[0], 0) / q.length, q.reduce((s2, p) => s2 + p[1], 0) / q.length]; return q.map((p) => { const dx = c[0] - p[0], dy = c[1] - p[1], L2 = Math.hypot(dx, dy) || 1, k = Math.min(0.02, L2 / 2) / L2; return [p[0] + dx * k, p[1] + dy * k]; }); };
  const obs = (lv.obstacles || []).filter((q) => q && q.length >= 3).map((q0) => { const q = q0.length <= 8 ? shrunk(q0) : q0; return { q, b: bb(q) }; });
  const placed = (lv.free || []).map((f) => ({ q: f.pts, b: bb(f.pts) }));
  const out = [];
  // a stall's place: true, or what is in its way (an obstacle or a stall placed: the stall can jump past it), or false
  const ok = (Q) => {
    const b = bb(Q);
    if (areas.length && !insideAny(Q, areas)) return false;
    for (const o of obs) if (bbHit(o.b, b) && polyHit(o.q, Q)) return o.q;
    for (let i = 0; i < bands.length; i++) if (bbHit(bb(bands[i]), b, -0.02) && convexOverlap(bands[i], Q, 0.02)) return bands[i];
    for (const o of placed) if (bbHit(o.b, b, -0.01) && convexOverlap(o.q, Q, 0.01)) return o.q;
    return true;
  };
  aisles.forEach((a, ai) => {
    const [p, q] = a.path, L = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / (L || 1), (q[1] - p[1]) / (L || 1)];
    for (const side of ["l", "r"]) {
      const S = (a.sides || {})[side]; if (!S || S.off) continue;
      const th = n(S.angle, 90), items = Array.isArray(S.items) ? S.items : [];
      let s = Math.max(0, n(S.start)), k = 0;
      const put = (type, ev, idx) => {
        const z = stallSize(type, th);
        // slide on to the next free place (a column, a core, the area's edge in the way)
        for (; s + z.pitch <= L + 1e-6;) {
          const Q = stallAt(a, side, s, type, th), r = ok(Q);
          // in the way: on past it (its far side along the aisle), else a step on
          if (r !== true) { if (r) { const pr = (q) => q[0] * d[0] + q[1] * d[1], jump = Math.max(...r.map(pr)) - Math.min(...Q.map(pr)); s += Math.max(step, Math.min(jump + 0.005, 60)); } else s += step; continue; }
          { placed.push({ q: Q, b: bb(Q) }); out.push({ pts: Q.map((r) => [Math.round(r[0] * 1000) / 1000, Math.round(r[1] * 1000) / 1000]), type, ev: ev !== false, aisle: ai, side, item: idx, k: k++ }); s += z.pitch; return true; }
        }
        return false;
      };
      items.forEach((it, idx) => { if (it.gap) { s += n(it.gap, 2.5); return; } put(it.type || S.stall || "car", it.ev, idx); });
      if (S.fill !== false) while (put(S.stall || "car", S.ev, null)) { /* to the end of the aisle */ }
    }
  });
  for (const f of lv.free || []) out.push(Object.assign({ free: true }, f, { ev: f.ev !== false }));
  return { stalls: out, bands };
}

/* the longest spans of a line (a to b) whose band of half-width h stays inside the areas and off the obstacles: [[a', b'], ...] */
function spans(a, b, h, areas, obs, min = 6, step = 0.25) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], nl = [-d[1], d[0]], out = [];
  const OB = (obs || []).map((q) => (q.q ? q : { q, b: bb(q) }));
  let s0 = null;
  // a slice of the band from t to t + step: its corners inside an area, and clear of every obstacle (a column in the aisle's middle too)
  const free = (t) => {
    const c = [a[0] + d[0] * t, a[1] + d[1] * t], e = [c[0] + d[0] * step, c[1] + d[1] * step];
    const Q = [[c[0] + nl[0] * h, c[1] + nl[1] * h], [e[0] + nl[0] * h, e[1] + nl[1] * h], [e[0] - nl[0] * h, e[1] - nl[1] * h], [c[0] - nl[0] * h, c[1] - nl[1] * h]];
    const C2 = [c, [c[0] + nl[0] * h, c[1] + nl[1] * h], [c[0] - nl[0] * h, c[1] - nl[1] * h]];
    if (!C2.every((p) => areas.some((A) => inPoly(A, p[0], p[1])))) return false;
    const qb = bb(Q);
    for (const o of OB) if (bbHit(o.b, qb, -0.01) && polyHit(o.q, Q)) return false;
    return true;
  };
  for (let t = 0; t <= L + 1e-9; t += step) { const f = free(t); if (f && s0 == null) s0 = t; if ((!f || t + step > L + 1e-9) && s0 != null) { const e = f ? t : t - step; if (e - s0 >= min) out.push([[a[0] + d[0] * s0, a[1] + d[1] * s0], [a[0] + d[0] * e, a[1] + d[1] * e]]); s0 = null; } }
  return out;
}
/* the aisles laid out in the areas: parallel aisles along `angle` with a row each side (90° by default), a cross aisle at the
   end nearest the entries, a short aisle in from each entry that meets none; the offsets across tried, the most stalls kept.
   o = {angle, aisle (width), way, th (stall angle), stall, obstacles, entries: [{at}], grid} -> {aisles, n} */
export function autoAisles(areas0, o = {}) {
  const areas = (areas0 || []).filter((q) => q && q.length >= 3); if (!areas.length) return { aisles: [], n: 0 };
  const ang = n(o.angle) * Math.PI / 180, d = [Math.cos(ang), Math.sin(ang)], nv = [-d[1], d[0]], th = n(o.th, 90), way = o.way === 2 ? 2 : 1;
  const A = n(o.aisle, aisleFor(th, way).want), D = stallSize(o.stall || "car", th).depth, M = 2 * D + A;
  const obs = (o.obstacles || []).filter((q) => q && q.length >= 3);
  const all = areas.flat(), us = all.map((p) => p[0] * d[0] + p[1] * d[1]), vs = all.map((p) => p[0] * nv[0] + p[1] * nv[1]);
  const U0 = Math.min(...us) - 1, U1 = Math.max(...us) + 1, V0 = Math.min(...vs), V1 = Math.max(...vs);
  const P = (u, v) => [d[0] * u + nv[0] * v, d[1] * u + nv[1] * v];
  const side = () => ({ angle: th, stall: o.stall || "car", items: [], fill: true, start: 0 });
  const mk = (seg) => ({ path: seg.map((q) => [Math.round(q[0] * 1000) / 1000, Math.round(q[1] * 1000) / 1000]), w: A, way, sides: { l: side(), r: side() } });
  const build = (dv) => {
    const out = [];
    let broken = 0;
    // from the first that fits: an aisle along the edge with a row on one side too
    let v0 = V0 + dv + D + A / 2; while (v0 - M >= V0 + A / 2 - 1e-9) v0 -= M;
    for (let v = v0; v <= V1 - A / 2 + 1e-9; v += M) { const S2 = spans(P(U0, v), P(U1, v), A / 2, areas, obs); broken += Math.max(0, S2.length - 1); for (const sg of S2) out.push(mk(sg)); }
    out.broken = broken;
    // a cross aisle at the end nearest the entries (or the start), across the aisles
    if (out.length > 1 && o.cross !== "none") {
      const E = (o.entries || []).map((e) => e.at), uOf = (p) => p[0] * d[0] + p[1] * d[1];
      const ends = out.map((a) => [uOf(a.path[0]), uOf(a.path[1])]);
      const atStart = E.length ? E.reduce((s2, e) => s2 + uOf(e), 0) / E.length < (Math.min(...ends.map((q) => q[0])) + Math.max(...ends.map((q) => q[1]))) / 2 : o.cross !== "end";
      const u0 = atStart ? Math.max(...ends.map((q) => q[0])) + A / 2 : Math.min(...ends.map((q) => q[1])) - A / 2, dir = atStart ? 1 : -1;
      const vlo = Math.min(...out.map((a) => a.path[0][0] * nv[0] + a.path[0][1] * nv[1])), vhi = Math.max(...out.map((a) => a.path[0][0] * nv[0] + a.path[0][1] * nv[1]));
      // the cross aisle where it runs on unbroken across the aisles (a column or a core in the way: a little further in)
      let pick = null;
      for (let k = 0; k <= 2 * M; k++) {
        const u = u0 + dir * k * 0.5, S2 = spans(P(u, vlo - A / 2), P(u, vhi + A / 2), A / 2, areas, obs, 3);
        const run = S2.reduce((m2, sg) => Math.max(m2, Math.hypot(sg[1][0] - sg[0][0], sg[1][1] - sg[0][1])), 0);
        if (!pick || run > pick.run + 0.5) pick = { S2, run };
        if (run >= vhi - vlo - 0.5) break;
      }
      for (const sg of pick.S2) { const x = mk(sg); x.cross = true; x.sides.l.fill = false; x.sides.r.fill = false; out.push(x); }
    }
    return out;
  };
  let best = null;
  // the offsets across: every 0.5 m, and those that put a grid line on the rows' backs or the aisles' edges
  const dvs = []; for (let dv = 0; dv < M - 1e-9; dv += 0.5) dvs.push(dv);
  if (o.grid && o.grid.on) {
    const G = gridLines(o.grid);
    for (const ln of G.lines) {
      const ld = [ln.b[0] - ln.a[0], ln.b[1] - ln.a[1]], LL = Math.hypot(ld[0], ld[1]) || 1;
      if (Math.abs((ld[0] * d[0] + ld[1] * d[1]) / LL) < 0.99) continue;   // only the grid lines along the aisles
      const gv = ln.a[0] * nv[0] + ln.a[1] * nv[1];
      for (const k of [0, D, D + A, 2 * D + A]) dvs.push((((gv - k - V0) % M) + M) % M);
    }
    // an aisle's middle half-way between two grid lines (the columns out of it, at the rows' backs or between stalls)
    const gv = G.lines.filter((ln) => { const ld = [ln.b[0] - ln.a[0], ln.b[1] - ln.a[1]], LL = Math.hypot(ld[0], ld[1]) || 1; return Math.abs((ld[0] * d[0] + ld[1] * d[1]) / LL) >= 0.99; }).map((ln) => ln.a[0] * nv[0] + ln.a[1] * nv[1]).sort((x, y) => x - y);
    for (let i = 0; i < gv.length - 1; i++) { const mid = (gv[i] + gv[i + 1]) / 2; dvs.push((((mid - D - A / 2 - V0) % M) + M) % M); }
  }
  for (const dv of dvs) {
    const as = build(dv); if (!as.length) continue;
    // the stalls, less for an aisle broken (a column or a core across it: its rows cut off from each other)
    const nS = layoutRows({ extents: areas, obstacles: obs, aisles: as }, 0.25).stalls.length, sc = nS - 4 * (as.broken || 0);
    if (!best || sc > best.sc) best = { aisles: as, n: nS, sc };
  }
  if (!best) return { aisles: [], n: 0 };
  // an entry that meets no aisle: a short aisle from it, square to the area's edge, to the nearest aisle
  for (const e of o.entries || []) {
    const bands = best.aisles.map(aisleBand); if (bands.some((B) => polysNear(B, [e.at, e.at, e.at], 1.0))) continue;
    let bt = null;
    for (const a of best.aisles) { const q = AP.nearest(a.path, e.at); if (!bt || q.d < bt.d) bt = q; }
    if (bt && bt.d < 40) best.aisles.push(Object.assign(mk([e.at, bt.p]), { link: true, sides: { l: Object.assign(side(), { fill: false }), r: Object.assign(side(), { fill: false }) } }));
  }
  best.n = layoutRows({ extents: areas, obstacles: obs, aisles: best.aisles }).stalls.length;
  return { aisles: best.aisles, n: best.n };
}

/* ---------- ramps: a centre line with arcs */
export function rampGeom(r) {
  const S = AP.sample(r.path || [], 0.4), w = n(r.w, r.twoWay ? 6 : r.kind === "helical" ? 3.65 : 3.5);
  const len = AP.length(r.path || []), arcs = AP.arcs(r.path || []);
  const rin = arcs.length ? Math.min(...arcs.map((a) => a.r - w / 2)) : null, rout = arcs.length ? Math.min(...arcs.map((a) => a.r + w / 2)) : null;
  return { S, band: AP.band(S, w), len, w, arcs, rin, rout };
}
export function rampChecks2(r) {
  const G = rampGeom(r), base = rampChecks({ kind: r.kind, veh: r.veh, dz: r.dz, len: G.len, w: G.w, twoWay: r.twoWay }), out = base.checks.slice();
  if (G.arcs.length && r.kind !== "helical" && G.rin < RAMP.radius.straight - 1e-9) out.push({ lvl: "bad", msg: `inner radius ${G.rin.toFixed(1)} m at its bend: under ${RAMP.radius.straight} m (APP-111 Table 3)` });
  if (r.kind === "helical" && G.arcs.length && G.rout < RAMP.radius.helical - 1e-9) out.push({ lvl: "bad", msg: `outer radius ${G.rout.toFixed(1)} m: under ${RAMP.radius.helical} m for a helical ramp (APP-111 Table 3)` });
  return { grad: base.grad, checks: out, geom: G };
}
/* the ramp made as long as its rise needs at a gradient (1:target): its last segment longer or shorter (a straight tail after an arc) */
export function fitToGradient(r, target) {
  const want = Math.abs(n(r.dz)) * n(target, 10), P = (r.path || []).map((v) => ({ p: v.p.slice(), b: n(v.b) }));
  if (P.length < 2 || !(want > 0)) return r;
  const now = AP.length(P), dl = want - now, last = P[P.length - 2];
  if (Math.abs(last.b) < 1e-9) {
    const a = last.p, b = P[P.length - 1].p, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nl = Math.max(1, L + dl);
    P[P.length - 1].p = [a[0] + (b[0] - a[0]) / L * nl, a[1] + (b[1] - a[1]) / L * nl];
  } else if (dl > 0) {
    // after an arc: a straight tail along its end, as long as is wanting
    const A = AP.arcOf(last.p, P[P.length - 1].p, last.b), e = P[P.length - 1].p, t = Math.atan2(e[1] - A.c[1], e[0] - A.c[0]) + Math.sign(A.sweep) * Math.PI / 2;
    P.push({ p: [e[0] + Math.cos(t) * dl, e[1] + Math.sin(t) * dl], b: 0 });
  } else {
    // too long, ending on an arc: the arc made shorter (the same radius, less of a turn)
    const A = AP.arcOf(last.p, P[P.length - 1].p, last.b), f = Math.max(0.1, (A.len + dl) / A.len), t = A.a0 + A.sweep * f;
    P[P.length - 1].p = [A.c[0] + A.r * Math.cos(t), A.c[1] + A.r * Math.sin(t)]; last.b = Math.tan(A.sweep * f / 4);
  }
  return Object.assign({}, r, { path: P.map((v) => ({ p: [Math.round(v.p[0] * 1000) / 1000, Math.round(v.p[1] * 1000) / 1000], b: v.b })), target: n(target, 10) });
}

/* ---------- the dashboard: stalls by type per level and in all; m² a stall; stalls a 1,000 m² */
export function dashboard(levels) {
  const tot = { total: 0, ev: 0 }, rows = [];
  for (const l of levels) {
    const c = counts(l.stalls || []), a = n(l.area);
    rows.push({ key: l.key, name: l.name, c, area: a, per: c.total ? a / c.total : null, k: a ? c.total / a * 1000 : null });
    for (const [k, v] of Object.entries(c)) tot[k] = (tot[k] || 0) + v;
  }
  const A = rows.reduce((s, r) => s + r.area, 0);
  return { rows, tot, area: A, per: tot.total ? A / tot.total : null };
}
