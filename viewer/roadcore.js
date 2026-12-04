/* Site study, stage 2: the roads inside the site - the internal vehicular
 * road (driveway), the emergency vehicular access (EVA) and the footpaths -
 * as centrelines with a width, in metres about the site's centre (x east,
 * y north). Pure: tested in tests/roads.test.mjs.
 *
 *   Driveways (PNAP APP-111 Appendix A, Table 2, residential):
 *     one-way 5.5 m desirable, 4.0 minimum, 3.0 absolute (private cars only)
 *     two-way 7.3 m desirable, 5.5 minimum, 5.0 absolute (private cars only)
 *     gradient 1:10 desirable, 1:7 maximum, 1:6 absolute (private cars)
 *     vertical clearance over a driveway 5.1 m
 *     widening on bends (by the radius of the centreline)
 *   EVA (Code of Practice for Fire Safety in Buildings 2011, Section 6, D22 / D23):
 *     a carriageway at least 7.3 m wide; not a carriageway, hard-paved at least 6 m
 *     clear headroom 4.5 m under anything over it; gradient not steeper than 1:10
 *     (1:6 where it serves no major facade); a 30 t appliance, 12 m long, turning
 *     circle 26 m - turning space at a dead end; it serves at least one major
 *     facade, at least a quarter of the building's perimeter, within 10 m of the
 *     facade; the part serving a facade not covered.
 *   Bends: a radius at each inner point (r.rad[i], as AutoCAD's FILLET); the road
 *   runs on the arcs. Its cross-section (r.profile): layers each side of the
 *   carriageway - footpaths, verges, cycle tracks - drawn and counted with it.
 */
import * as AP from "./arcpath.js";
const n = (x, d = 0) => (x === "" || x == null || isNaN(Number(x)) ? d : Number(x));

export const KINDS = {
  veh: { label: "Internal road", short: "Road", color: "#7d8590", fill: "#9aa1a9", w: 7.3, src: "PNAP APP-111 Appendix A, Table 2" },
  eva: { label: "EVA", short: "EVA", color: "#c62828", fill: "#e57373", w: 7.3, src: "FS Code 2011 Section 6 (D22, D23)" },
  ped: { label: "Footpath", short: "Footpath", color: "#b08a3e", fill: "#e3cf9b", w: 2.0, src: "HKPSG Ch. 8" },
};
export const DRIVE = { oneWay: { want: 5.5, min: 4.0, abs: 3.0 }, twoWay: { want: 7.3, min: 5.5, abs: 5.0 }, grad: { want: 10, max: 7, abs: 6 }, clear: 5.1 };
export const EVA = { carriageway: 7.3, paved: 6.0, headroom: 4.5, grad: 10, gradAside: 6, reach: 10, share: 0.25, turning: 26, length: 12, weight: 30 };
// APP-111 Table 2: the widening of a road on a bend by its width and the radius of its centre line
export function widening(w, radius) {
  const r = n(radius);
  if (!(r > 0)) return 0;
  if (n(w) <= 6) return r < 18 ? 1.2 : r <= 24 ? 1.0 : 0.6;
  return r < 18 ? 1.0 : r <= 24 ? 0.6 : 0.3;
}

const len = (P) => P.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0);
/* the radius at each inner point: rad[i], or the road's one radius (the first form) */
export const radii = (r) => (r.path || []).map((_, i) => (i === 0 || i === (r.path || []).length - 1 ? 0 : Math.max(0, n((r.rad || [])[i], n(r.radius) && !(r.rad || []).length ? n(r.radius) : 0))));
/* the centre line as it runs: the corners filleted to their radii, sampled every 0.5 m on the arcs */
export function centre(r) {
  const P = r.path || [], R = radii(r);
  if (P.length < 3 || !R.some((x) => x > 0)) return P;
  return AP.sample(AP.fillet(P, R).path, 0.5);
}
/* the radii as made at each bend (less where the legs are too short for the one asked) */
export const madeRadii = (r) => ((r.path || []).length < 3 ? [] : AP.fillet(r.path, radii(r)).radii);
export const lengthOf = (r) => len(centre(r));
/* the nearest point on a polyline -> {d, p, t (along it), seg} */
export function nearest(P, q) {
  let best = { d: Infinity, p: null, t: 0, seg: -1 }, acc = 0;
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i], b = P[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1e-12;
    const u = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L2)), p = [a[0] + dx * u, a[1] + dy * u], d = Math.hypot(p[0] - q[0], p[1] - q[1]);
    if (d < best.d) best = { d, p, t: acc + Math.sqrt(L2) * u, seg: i };
    acc += Math.sqrt(L2);
  }
  return best;
}
/* a centreline as a band of its width: one quad a leg, mitred where legs meet (short of a spike at a sharp turn) */
export function band(r) {
  const P = centre(r).filter((p, i, a) => !i || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 1e-6), h = n(r.w, KINDS[r.kind] ? KINDS[r.kind].w : 6) / 2;
  if (P.length < 2) return [];
  const nrm = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; };
  const off = (s) => P.map((p, i) => {
    const n0 = i > 0 ? nrm(P[i - 1], p) : null, n1 = i < P.length - 1 ? nrm(p, P[i + 1]) : null;
    if (!n0 || !n1) { const m = n0 || n1; return [p[0] + m[0] * h * s, p[1] + m[1] * h * s]; }
    const mx = n0[0] + n1[0], my = n0[1] + n1[1], ml = Math.hypot(mx, my) || 1, c = (mx * n0[0] + my * n0[1]) / ml, k = Math.min(3, 1 / Math.max(c, 1e-3));
    return [p[0] + mx / ml * h * k * s, p[1] + my / ml * h * k * s];
  });
  const L = off(1), R = off(-1), out = [];
  for (let i = 0; i < P.length - 1; i++) out.push([L[i], L[i + 1], R[i + 1], R[i]]);
  return out;
}
export const outlineOf = (r) => { const Q = band(r); if (!Q.length) return []; return [...Q.map((q) => q[0]), Q[Q.length - 1][1], Q[Q.length - 1][2], ...Q.slice().reverse().map((q) => q[3])]; };
const inPoly = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const inBand = (r, x, y) => band(r).some((q) => inPoly(q, x, y));
/* the area of a road's band (its legs' quads, a mitred joint counted once) */
export function areaOf(r) {
  const Q = band(r); let a = 0;
  for (const q of Q) { let s = 0; for (let k = 0; k < 4; k++) { const p = q[k], o = q[(k + 1) % 4]; s += p[0] * o[1] - o[0] * p[1]; } a += Math.abs(s) / 2; }
  return a;
}
/* the turns along a centreline: at each inner point, the angle turned (degrees) */
export function turns(r) {
  const P = r.path || [], out = [];
  for (let i = 1; i < P.length - 1; i++) {
    const a = Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]), b = Math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0]);
    let d = (b - a) * 180 / Math.PI; while (d > 180) d -= 360; while (d < -180) d += 360;
    out.push({ at: P[i], deg: Math.abs(d), i, r: (madeRadii(r)[i] || 0) });
  }
  return out;
}
/* what each end of a road meets: a street edge of the site (a run-in), another road, or nothing (a dead end) */
export function ends(r, all, site, streets) {
  const P = r.path || []; if (P.length < 2) return [];
  const w = n(r.w, 6);
  return [P[0], P[P.length - 1]].map((q, k) => {
    for (const i of streets || []) { const a = site[i], b = site[(i + 1) % site.length]; if (a && b && nearest([a, b], q).d <= Math.max(1.5, w / 2)) return { k, to: "street", edge: i }; }
    for (const o of all) { if (o === r || !(o.path || []).length) continue; if (nearest(centre(o), q).d <= n(o.w, 6) / 2 + 0.5) return { k, to: "road", road: o.id }; }
    return { k, to: null };
  });
}

/* how much of a building's perimeter the EVA serves: within 10 m of an uncovered EVA's band, sampled every 0.5 m */
export function evaServes(roads, fp) {
  const ev = roads.filter((r) => r.kind === "eva" && !r.covered && (r.path || []).length >= 2);
  let per = 0, served = 0, best = 0;
  for (let i = 0; i < fp.length; i++) {
    const a = fp[i], b = fp[(i + 1) % fp.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); per += L;
    const k = Math.max(1, Math.ceil(L / 0.5)); let s = 0;
    for (let j = 0; j < k; j++) { const t = (j + 0.5) / k, q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; if (ev.some((r) => nearest(centre(r), q).d - n(r.w, 6) / 2 <= EVA.reach + 1e-9)) s += L / k; }
    served += s; best = Math.max(best, s);
  }
  return { perim: per, served, need: per * EVA.share, longest: best, ok: per > 0 && served >= per * EVA.share - 1e-6 };
}

/* the checks: [{lvl: "bad" | "warn", road (index), msg, src}]
   ctx: {site: [[x, y]], streets: [edge index], blocks: [{name, fp, ground: bool, h0 (its ground storey's height), top: bool}]} */
export function checks(roads, ctx = {}) {
  const out = [], site = ctx.site || [], blocks = ctx.blocks || [];
  const name = (r, i) => `${(KINDS[r.kind] || KINDS.veh).short} ${i + 1}`;
  roads.forEach((r, i) => {
    const P = r.path || []; if (P.length < 2) return;
    const w = n(r.w, KINDS[r.kind] ? KINDS[r.kind].w : 6), L = len(centre(r)), nm = name(r, i), T0 = turns(r);
    if (r.kind === "veh") {
      const T = r.oneWay ? DRIVE.oneWay : DRIVE.twoWay, way = r.oneWay ? "one-way" : "two-way";
      if (w < T.abs - 1e-9) out.push({ lvl: "bad", road: i, msg: `${nm}: ${w.toFixed(2)} m is under the absolute minimum for a ${way} driveway (${T.abs} m, private cars only)`, src: KINDS.veh.src });
      else if (w < T.min - 1e-9) out.push({ lvl: "warn", road: i, msg: `${nm}: ${w.toFixed(2)} m is under the ${way} minimum (${T.min} m; ${T.abs} m for private cars only)`, src: KINDS.veh.src });
      const g = n(r.rise) > 0 ? L / n(r.rise) : null;
      if (g != null && g < DRIVE.grad.abs - 1e-9) out.push({ lvl: "bad", road: i, msg: `${nm}: 1:${g.toFixed(1)} is steeper than 1:${DRIVE.grad.abs} (absolute)`, src: KINDS.veh.src });
      else if (g != null && g < DRIVE.grad.max - 1e-9) out.push({ lvl: "warn", road: i, msg: `${nm}: 1:${g.toFixed(1)} is steeper than 1:${DRIVE.grad.max} (the maximum)`, src: KINDS.veh.src });
      // each bend: the widening for its radius (APP-111 Table 2); a sharp one with no radius
      for (const t of T0) {
        if (t.deg <= 20) continue;
        if (t.r > 0) out.push({ lvl: "warn", road: i, msg: `${nm}: widen it by ${widening(w, t.r)} m on its bend at point ${t.i + 1} (centre-line radius ${t.r.toFixed(1)} m)`, src: KINDS.veh.src });
        else if (t.deg > 45) out.push({ lvl: "warn", road: i, msg: `${nm}: a sharp corner at point ${t.i + 1} (${t.deg.toFixed(0)}°) - give it a radius (Fillet)`, src: KINDS.veh.src });
      }
    }
    if (r.kind === "eva") {
      const need = r.paved ? EVA.paved : EVA.carriageway;
      if (w < need - 1e-9) out.push({ lvl: "bad", road: i, msg: `${nm}: ${w.toFixed(2)} m is under ${need} m (${r.paved ? "hard-paved, not a carriageway" : "a carriageway"}, D22.2(a))`, src: KINDS.eva.src });
      const g = n(r.rise) > 0 ? L / n(r.rise) : null;
      if (g != null && g < EVA.gradAside - 1e-9) out.push({ lvl: "bad", road: i, msg: `${nm}: 1:${g.toFixed(1)} is steeper than 1:${EVA.gradAside} (D22.2(c))`, src: KINDS.eva.src });
      else if (g != null && g < EVA.grad - 1e-9) out.push({ lvl: "warn", road: i, msg: `${nm}: 1:${g.toFixed(1)} is steeper than 1:${EVA.grad} - only where it serves no major facade (D22.2(c))`, src: KINDS.eva.src });
      // a bend tighter than the appliance turns: its outside under half the 26 m turning circle
      for (const t of T0) if (t.deg > 20 && (t.r > 0 ? t.r + w / 2 : 0) < EVA.turning / 2 - 1e-9) out.push({ lvl: "warn", road: i, msg: `${nm}: its bend at point ${t.i + 1} is ${t.r > 0 ? `${(t.r + w / 2).toFixed(1)} m outside radius` : "a sharp corner"} - under ${EVA.turning / 2} m (a ${EVA.turning} m turning circle): check the appliance's swept path`, src: KINDS.eva.src });
      const E = ends(r, roads, site, ctx.streets);
      if (E.some((e) => !e.to)) out.push({ lvl: "warn", road: i, msg: `${nm}: a dead end - turning space for a fire appliance (12 m long, 26 m turning circle, 30 t) is needed there (D22.2(d))`, src: KINDS.eva.src });
      if (!E.some((e) => e.to === "street")) out.push({ lvl: "warn", road: i, msg: `${nm}: does not reach a street on the site's boundary`, src: KINDS.eva.src });
    }
    // its footpaths (layers): 2.0 m at least (HKPSG Ch. 8 - check the width wanted for the footpath's use)
    for (const q of layers(r)) if (q.kind === "ped" && q.w < 2.0 - 1e-9) out.push({ lvl: "warn", road: i, msg: `${nm}: its footpath (${q.side === "l" ? "left" : "right"}) is ${q.w.toFixed(2)} m, under 2.0 m (HKPSG Ch. 8: check)`, src: "HKPSG Ch. 8" });
    if (r.kind === "ped" && w < 2.0 - 1e-9) out.push({ lvl: "warn", road: i, msg: `${nm}: ${w.toFixed(2)} m, under 2.0 m for a footpath (HKPSG Ch. 8: check)`, src: "HKPSG Ch. 8" });
    // on the ground: the blocks standing on it (a covered road needs its clear height under them)
    if (r.kind !== "ped") for (const b of blocks) {
      if (!b.ground || !b.fp || b.fp.length < 3) continue;
      let hit = 0;
      const xs = b.fp.map((p) => p[0]), ys = b.fp.map((p) => p[1]);
      for (let x = Math.min(...xs) + 0.25; x < Math.max(...xs); x += 0.5) for (let y = Math.min(...ys) + 0.25; y < Math.max(...ys); y += 0.5) if (inPoly(b.fp, x, y) && inBand(r, x, y)) hit += 0.25;
      if (hit < 0.5) continue;
      const clear = r.kind === "eva" ? EVA.headroom : DRIVE.clear;
      if (!r.covered) out.push({ lvl: "bad", road: i, msg: `${nm} runs under ${b.name} (${hit.toFixed(0)} m²): mark it covered, or move it`, src: "" });
      else if (n(b.h0) < clear - 1e-9) out.push({ lvl: "bad", road: i, msg: `${nm} under ${b.name}: its ground storey is ${n(b.h0).toFixed(2)} m, under the ${clear} m clear ${r.kind === "eva" ? "headroom (D22.2(b))" : "height over a driveway (APP-111)"} - less the slab and beams`, src: "" });
    }
    if (site.length >= 3 && P.some((p) => !inPoly(site, p[0], p[1])) && !ends(r, roads, site, ctx.streets).some((e) => e.to === "street")) out.push({ lvl: "warn", road: i, msg: `${nm} goes outside the site`, src: "" });
  });
  // the EVA against each building: a quarter of its perimeter within 10 m (D22.2(e))
  if (roads.some((r) => r.kind === "eva")) for (const b of blocks) {
    if (!b.top || !b.fp || b.fp.length < 3) continue;
    const s = evaServes(roads, b.fp);
    if (!s.ok) out.push({ lvl: "bad", road: null, msg: `${b.name}: the EVA serves ${s.served.toFixed(1)} m of its ${s.perim.toFixed(1)} m perimeter - a quarter (${s.need.toFixed(1)} m), with a major facade, within 10 m is needed (D22.2(e))`, src: KINDS.eva.src });
  } else if (blocks.some((b) => b.top)) out.push({ lvl: "warn", road: null, msg: "No EVA drawn: an EVA should serve a major facade of each building (B(P)R 41D, FS Code D22)", src: KINDS.eva.src });
  return out;
}
/* ---------- the cross-section: layers each side of the carriageway, out from its edge */
export const LAYERS = {
  ped: { label: "Footpath", color: "#b08a3e", fill: "#e3cf9b", w: 2.0 },
  verge: { label: "Verge / planting", color: "#5f8d4e", fill: "#b9d7a8", w: 1.0 },
  kerb: { label: "Kerb", color: "#6d7680", fill: "#c4c9cf", w: 0.15 },
  cycle: { label: "Cycle track", color: "#2e7d6b", fill: "#9fd3c4", w: 2.0 },
};
export const PROFILES = {
  none: { label: "Carriageway only", l: [], r: [] },
  "fp2": { label: "Footpath 2.0 m each side", l: [{ kind: "ped", w: 2 }], r: [{ kind: "ped", w: 2 }] },
  "fp1": { label: "Footpath 2.0 m on the left", l: [{ kind: "ped", w: 2 }], r: [] },
  "fpv": { label: "Verge 1.0 m + footpath 2.0 m each side", l: [{ kind: "verge", w: 1 }, { kind: "ped", w: 2 }], r: [{ kind: "verge", w: 1 }, { kind: "ped", w: 2 }] },
};
/* the layers of a road as bands: [{kind, side, w, o (offset of its middle), poly, area}] */
export function layers(r) {
  const p = r.profile; if (!p || r.kind === "ped") return [];
  const S = centre(r), h = n(r.w, KINDS[r.kind] ? KINDS[r.kind].w : 6) / 2, L = len(S), out = [];
  for (const [side, sg] of [["l", 1], ["r", -1]]) {
    let o = h;
    for (const q of p[side] || []) { const w = n(q.w, (LAYERS[q.kind] || LAYERS.ped).w); if (!(w > 0)) continue; const poly = AP.band(S, w, sg * (o + w / 2)); out.push({ kind: q.kind, side, w, o: sg * (o + w / 2), poly, area: w * L }); o += w; }
  }
  return out;
}
/* its whole width, the carriageway and the layers */
export const fullWidth = (r) => n(r.w, KINDS[r.kind] ? KINDS[r.kind].w : 6) + ["l", "r"].reduce((s, k) => s + ((r.profile || {})[k] || []).reduce((a, q) => a + n(q.w), 0), 0);
/* the totals by kind: {veh: {n, length, area}, ...} - a road's footpaths with the footpaths, its verges and cycle tracks as their own */
export function totals(roads) {
  const t = {};
  const add = (k, L, A, one) => { const o = t[k] || (t[k] = { n: 0, length: 0, area: 0 }); if (one) o.n++; o.length += L; o.area += A; };
  for (const r of roads) {
    const L = len(centre(r));
    add(r.kind || "veh", L, areaOf(r), true);
    for (const q of layers(r)) add(q.kind === "ped" ? "ped" : q.kind, L, q.area, false);
  }
  return t;
}
