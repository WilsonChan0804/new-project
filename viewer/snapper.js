/* Snapping for the plans (5 · Podium; 4 · Floors may use it too). Pure: tested
 * in tests/tempdims.test.mjs. Metres.
 *
 *   geo = {pts: [[x, y], ...], lines: [[[x, y], [x, y]], ...]}
 *   snap(P, geo, tol, step, from) -> {p, kind: "point" | "mid" | "cross" | "perp" | "line" | "grid" | "free", at}
 *     (geo.mids: edges' middles; from: the point drawn from, for a perpendicular)
 *   snapMove(shape, d, geo, tol) -> d adjusted so a corner of the shape lands on a snap
 */
const proj = (P, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1e-12, t = ((P[0] - a[0]) * dx + (P[1] - a[1]) * dy) / L2; return { t, p: [a[0] + dx * t, a[1] + dy * t] }; };
function cross(a, b, c, d) {
  const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], den = r[0] * s[1] - r[1] * s[0];
  if (Math.abs(den) < 1e-9) return null;
  const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den, u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den;
  if (t < -1e-6 || t > 1 + 1e-6 || u < -1e-6 || u > 1 + 1e-6) return null;
  return [a[0] + r[0] * t, a[1] + r[1] * t];
}
export function snap(P, geo, tol, step = 0.1, from = null) {
  const pts = (geo && geo.pts) || [], lines = (geo && geo.lines) || [], mids = (geo && geo.mids) || [];
  let best = null, bd = tol;
  for (const q of pts) { const d = Math.hypot(q[0] - P[0], q[1] - P[1]); if (d < bd) { bd = d; best = { p: [q[0], q[1]], kind: "point", at: q }; } }
  if (best) return best;
  // the middle of an edge
  for (const q of mids) { const d = Math.hypot(q[0] - P[0], q[1] - P[1]); if (d < bd * 0.8) { bd = d; best = { p: [q[0], q[1]], kind: "mid", at: q }; } }
  if (best) return best;
  // two lines crossing near it
  const near = lines.map((l) => ({ l, q: proj(P, l[0], l[1]) })).filter((o) => o.q.t > -0.02 && o.q.t < 1.02 && Math.hypot(o.q.p[0] - P[0], o.q.p[1] - P[1]) < tol * 1.5);
  for (let i = 0; i < near.length; i++) for (let j = i + 1; j < near.length; j++) {
    const X = cross(near[i].l[0], near[i].l[1], near[j].l[0], near[j].l[1]); if (!X) continue;
    const d = Math.hypot(X[0] - P[0], X[1] - P[1]); if (d < bd) { bd = d; best = { p: X, kind: "cross" }; }
  }
  if (best) return best;
  // square to a line from the point drawn from (the foot of the perpendicular)
  if (from) for (const o of near) {
    const f = proj(from, o.l[0], o.l[1]); if (f.t < -0.02 || f.t > 1.02) continue;
    const d = Math.hypot(f.p[0] - P[0], f.p[1] - P[1]); if (d < bd) { bd = d; best = { p: f.p, kind: "perp", at: o.l }; }
  }
  if (best) return best;
  for (const o of near) { const d = Math.hypot(o.q.p[0] - P[0], o.q.p[1] - P[1]); if (d < bd && o.q.t >= 0 && o.q.t <= 1) { bd = d; best = { p: o.q.p, kind: "line", at: o.l }; } }
  if (best) return best;
  if (step > 0) return { p: [Math.round(P[0] / step) * step, Math.round(P[1] / step) * step], kind: "grid" };
  return { p: [P[0], P[1]], kind: "free" };
}
/* a shape (its points) moved by d: the move adjusted so the corner or edge nearest a snap lands on it (within tol) */
const RANK = { point: 0, cross: 1, mid: 1, perp: 2, line: 3 };
export function snapMove(shape, d, geo, tol) {
  // a corner onto a corner (or a crossing, a middle) before any onto a line; the nearest of each
  let best = null, bd = tol, br = 9;
  for (const q of shape || []) {
    const P = [q[0] + d[0], q[1] + d[1]], s = snap(P, geo, tol, 0);
    if (s.kind === "free") continue;
    const e = Math.hypot(s.p[0] - P[0], s.p[1] - P[1]), r = RANK[s.kind] == null ? 4 : RANK[s.kind];
    if (r < br || (r === br && e < bd)) { bd = e; br = r; best = { d: [d[0] + s.p[0] - P[0], d[1] + s.p[1] - P[1]], hit: s }; }
  }
  return best || { d: [Math.round(d[0] * 20) / 20, Math.round(d[1] * 20) / 20], hit: null };
}
/* the snap geometry from polygons (their corners and edges), points and lines */
export function geoOf(polys, extraPts, extraLines, o = {}) {
  const pts = [...(extraPts || [])], lines = [...(extraLines || [])], mids = [];
  for (const P of polys || []) { if (!P || P.length < 2) continue; for (let i = 0; i < P.length; i++) { pts.push(P[i]); lines.push([P[i], P[(i + 1) % P.length]]); } }
  if (o.mid) for (const [a, b] of lines) if (Math.hypot(b[0] - a[0], b[1] - a[1]) > (o.midMin || 1)) mids.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
  return { pts, lines, mids };
}
/* two snap geometries as one */
export const merge = (...G) => ({ pts: G.flatMap((g) => (g && g.pts) || []), lines: G.flatMap((g) => (g && g.lines) || []), mids: G.flatMap((g) => (g && g.mids) || []) });
