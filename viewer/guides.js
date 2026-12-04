/* Reference lines (guides): construction lines on a plan, as Revit's reference planes or AutoCAD's XLINE - drawn
 * through two points, or parallel to an edge at a typed distance - that everything on the page snaps to.
 * Pure: tested in tests/guides.test.mjs. Metres in the page's plan frame.
 *
 *   a guide: {id, a: [x, y], b: [x, y], src?: {a, b} (the edge it was offset from), off? (its distance to it, signed)}
 *   offsetLine(seg, d, toward)  -> {a, b, src, off}: parallel to seg, d away, on the side of the point `toward`
 *   clip(g, bbox)               -> [p, q]: the line across a box (null if it misses it)
 *   crossings(guides, segs)     -> [[x, y]]: where the guides cross each other (and the segments given)
 *   toSnap(guides, bbox, segs)  -> {lines, pts}: for snapper.js
 *   distTo(g)                   -> its distance to its source edge (signed as made); moveBy(g, d) -> the guide moved across by d
 *   nearestGuide(guides, q, tol)-> {i, d} | null
 */
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, k) => [a[0] * k, a[1] * k];
const len = (v) => Math.hypot(v[0], v[1]), unit = (v) => { const L = len(v) || 1; return [v[0] / L, v[1] / L]; };
const R6 = (v) => Math.round(v * 1e6) / 1e6;
export const uid = () => "g" + Math.random().toString(36).slice(2, 8);

/* the left normal of a direction (x right, y up: anticlockwise) */
const nrm = (u) => [-u[1], u[0]];
/* the signed distance of a point from a line (left of a->b positive) */
export function side(a, b, q) { const u = unit(sub(b, a)); return (q[0] - a[0]) * nrm(u)[0] + (q[1] - a[1]) * nrm(u)[1]; }
/* a line parallel to seg, d away on the side of `toward` (or the left when not given) */
export function offsetLine(seg, d, toward) {
  const [a, b] = seg, u = unit(sub(b, a)), n = nrm(u), s = toward ? (side(a, b, toward) >= 0 ? 1 : -1) : 1;
  const o = mul(n, s * Math.abs(d));
  return { id: uid(), a: add(a, o).map(R6), b: add(b, o).map(R6), src: { a: a.slice(), b: b.slice() }, off: R6(s * Math.abs(d)) };
}
/* the guide through two points */
export function through(a, b) { return { id: uid(), a: a.map(R6), b: b.map(R6) }; }
/* the distance to its source edge (signed: + to the source's left) */
export function distTo(g) { return g.src ? side(g.src.a, g.src.b, g.a) : null; }
/* moved across itself by d (+ to its left) */
export function moveBy(g, d) {
  const u = unit(sub(g.b, g.a)), o = mul(nrm(u), d);
  return Object.assign({}, g, { a: add(g.a, o).map(R6), b: add(g.b, o).map(R6), off: g.src ? R6(side(g.src.a, g.src.b, add(g.a, o))) : g.off });
}
/* moved so its distance to its source is d (keeping the side it is on when d has no sign) */
export function setDist(g, d) {
  if (!g.src) return g;
  const now = distTo(g), want = now < 0 ? -Math.abs(d) : Math.abs(d), su = unit(sub(g.src.b, g.src.a)), gu = unit(sub(g.b, g.a)), k = su[0] * gu[0] + su[1] * gu[1] >= 0 ? 1 : -1;
  return moveBy(g, (want - now) * k);
}
/* the line clipped to a box [x0, y0, x1, y1] (Liang-Barsky on the infinite line) */
export function clip(g, bb) {
  const d = sub(g.b, g.a); if (len(d) < 1e-12) return null;
  let t0 = -Infinity, t1 = Infinity;
  const p = [-d[0], d[0], -d[1], d[1]], q = [g.a[0] - bb[0], bb[2] - g.a[0], g.a[1] - bb[1], bb[3] - g.a[1]];
  for (let i = 0; i < 4; i++) {
    if (Math.abs(p[i]) < 1e-12) { if (q[i] < 0) return null; continue; }
    const r = q[i] / p[i];
    if (p[i] < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r);
  }
  if (t0 > t1) return null;
  return [add(g.a, mul(d, t0)), add(g.a, mul(d, t1))];
}
/* where two infinite lines cross (or a line and a segment when seg is true) */
function cross(a, b, c, d, seg) {
  const r = sub(b, a), s = sub(d, c), den = r[0] * s[1] - r[1] * s[0];
  if (Math.abs(den) < 1e-12) return null;
  const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den, w = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den;
  if (seg && (w < -1e-9 || w > 1 + 1e-9)) return null;
  return add(a, mul(r, t));
}
export function crossings(guides, segs) {
  const out = [], G = guides || [];
  for (let i = 0; i < G.length; i++) for (let j = i + 1; j < G.length; j++) { const p = cross(G[i].a, G[i].b, G[j].a, G[j].b); if (p) out.push(p); }
  for (const g of G) for (const [c, d] of segs || []) { const p = cross(g.a, g.b, c, d, true); if (p) out.push(p); }
  return out;
}
/* the snap targets: the guides across the box, where they cross each other and the edges given */
export function toSnap(guides, bb, segs) {
  const lines = [], pts = crossings(guides, segs).filter((p) => p[0] >= bb[0] - 1 && p[0] <= bb[2] + 1 && p[1] >= bb[1] - 1 && p[1] <= bb[3] + 1);
  for (const g of guides || []) { const c = clip(g, bb); if (c) lines.push(c); }
  return { lines, pts };
}
/* the guide nearest a point, within tol */
export function nearestGuide(guides, q, tol) {
  let best = null;
  (guides || []).forEach((g, i) => { const d = Math.abs(side(g.a, g.b, q)); if (d <= tol && (!best || d < best.d)) best = { i, d }; });
  return best;
}
/* the box round some points, grown by m */
export function bboxOf(pts, m = 0) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return [Math.min(...xs) - m, Math.min(...ys) - m, Math.max(...xs) + m, Math.max(...ys) + m];
}
/* a point held to 0°, 45° or 90° from a (Shift while drawing) */
export function ortho(a, p, step = 45) {
  const d = sub(p, a), L = len(d), t = Math.round(Math.atan2(d[1], d[0]) * 180 / Math.PI / step) * step * Math.PI / 180;
  return [a[0] + Math.cos(t) * L, a[1] + Math.sin(t) * L];
}
/* the nearest edge (of polygons and segments) to a point, within tol: {seg: [a, b], d} */
export function nearestEdge(polys, segs, q, tol) {
  let best = null;
  const one = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy; if (L2 < 1e-12) return; const t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L2)), d = Math.hypot(a[0] + dx * t - q[0], a[1] + dy * t - q[1]); if (d <= tol && (!best || d < best.d)) best = { seg: [a, b], d }; };
  for (const P of polys || []) if (P && P.length >= 2) for (let i = 0; i < P.length; i++) one(P[i], P[(i + 1) % P.length]);
  for (const [a, b] of segs || []) one(a, b);
  return best;
}
