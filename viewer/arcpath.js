/* Polylines with arcs, for the ramps (5 · Podium) and the roads (2 · Massing).
 * Pure: tested in tests/arcpath.test.mjs. Metres, x east, y north.
 *
 *   A path with bulges: [{p: [x, y], b}] - b on a vertex is the bulge of the
 *   segment from it to the next (as in DXF): tan(the arc's angle / 4), 0 a
 *   straight segment, + turning left (anticlockwise), - right.
 *   A filleted polyline: points and a radius at each inner vertex (AutoCAD's
 *   FILLET): the corner replaced by a tangent arc of that radius, the radius
 *   made smaller where the legs are too short for it.
 */
const n = (x, d = 0) => (x === "" || x == null || isNaN(Number(x)) ? d : Number(x));
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, k) => [a[0] * k, a[1] * k];
const len = (v) => Math.hypot(v[0], v[1]);

/* an arc segment from a to b with bulge bg: its centre, radius, start angle and sweep (signed, radians) */
export function arcOf(a, b, bg) {
  const ch = len(sub(b, a)), th = 4 * Math.atan(bg), r = ch / (2 * Math.sin(Math.abs(th) / 2));
  const m = mul(add(a, b), 0.5), u = mul(sub(b, a), 1 / (ch || 1)), nrm = [-u[1], u[0]];
  // the centre: from the chord's middle, along its normal (left for a + bulge), by r cos(th / 2)
  const d = r * Math.cos(th / 2) * Math.sign(bg), c = add(m, mul(nrm, d));
  return { c, r, a0: Math.atan2(a[1] - c[1], a[0] - c[0]), sweep: th, len: Math.abs(th) * r };
}
/* the points along a path with bulges, an arc every `step` metres (about) */
export function sample(path, step = 0.5) {
  const P = (path || []).map((v) => (Array.isArray(v) ? { p: v, b: 0 } : v));
  if (P.length < 2) return P.map((v) => v.p.slice());
  const out = [P[0].p.slice()];
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i].p, b = P[i + 1].p, bg = n(P[i].b);
    if (Math.abs(bg) < 1e-9) { out.push(b.slice()); continue; }
    const A = arcOf(a, b, bg), k = Math.max(2, Math.ceil(A.len / step));
    for (let j = 1; j <= k; j++) { const t = A.a0 + A.sweep * j / k; out.push(j === k ? b.slice() : [A.c[0] + A.r * Math.cos(t), A.c[1] + A.r * Math.sin(t)]); }
  }
  return out;
}
/* the length of a path with bulges (exact on its arcs) */
export function length(path) {
  const P = (path || []).map((v) => (Array.isArray(v) ? { p: v, b: 0 } : v));
  let s = 0;
  for (let i = 0; i < P.length - 1; i++) { const bg = n(P[i].b); s += Math.abs(bg) < 1e-9 ? len(sub(P[i + 1].p, P[i].p)) : arcOf(P[i].p, P[i + 1].p, bg).len; }
  return s;
}
/* the arcs of a path with bulges: [{seg, r, c, sweep}] */
export function arcs(path) {
  const P = (path || []).map((v) => (Array.isArray(v) ? { p: v, b: 0 } : v)), out = [];
  for (let i = 0; i < P.length - 1; i++) if (Math.abs(n(P[i].b)) > 1e-9) out.push(Object.assign({ seg: i }, arcOf(P[i].p, P[i + 1].p, n(P[i].b))));
  return out;
}

/* a polyline filleted at its inner vertices: radii[i] at vertex i (0: a sharp corner) -> {path (with bulges), radii (as made)} */
export function fillet(pts, radii) {
  const P = (pts || []).map((p) => p.slice());
  if (P.length < 3) return { path: P.map((p) => ({ p, b: 0 })), radii: P.map(() => 0) };
  // the most a corner can take: what is left of each leg after the corners at its two ends
  const want = P.map((_, i) => (i === 0 || i === P.length - 1 ? 0 : Math.max(0, n(radii && radii[i]))));
  const tan = P.map((_, i) => {
    if (!want[i]) return 0;
    const u = norm(sub(P[i - 1], P[i])), v = norm(sub(P[i + 1], P[i])), cosA = u[0] * v[0] + u[1] * v[1], A = Math.acos(Math.max(-1, Math.min(1, cosA)));
    if (A < 1e-3 || Math.PI - A < 1e-3) return 0;
    return want[i] / Math.tan(A / 2);   // the tangent length for the radius
  });
  // legs too short: the two corners' tangents scaled down to share it
  for (let i = 0; i < P.length - 1; i++) { const L = len(sub(P[i + 1], P[i])), s = tan[i] + tan[i + 1]; if (s > L - 1e-6 && s > 0) { const k = (L - 1e-6) / s; tan[i] *= k; tan[i + 1] *= k; } }
  const path = [{ p: P[0], b: 0 }], made = P.map(() => 0);
  for (let i = 1; i < P.length - 1; i++) {
    const t = tan[i];
    if (!(t > 1e-6)) { path.push({ p: P[i], b: 0 }); continue; }
    const u = norm(sub(P[i - 1], P[i])), v = norm(sub(P[i + 1], P[i])), A = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1])));
    const a = add(P[i], mul(u, t)), b = add(P[i], mul(v, t)), turn = Math.PI - A;
    // the turn's side: left if the cross product of the way in and the way out is +
    const din = mul(u, -1), cr = din[0] * v[1] - din[1] * v[0];
    path.push({ p: a, b: Math.tan(turn / 4) * Math.sign(cr) }, { p: b, b: 0 });
    made[i] = t * Math.tan(A / 2);
  }
  path.push({ p: P[P.length - 1], b: 0 });
  // a point the same as the one before (a fillet ending on the next one's start) dropped
  const out = [];
  for (const v of path) { const l = out[out.length - 1]; if (l && len(sub(l.p, v.p)) < 1e-6) { l.b = v.b || l.b; continue; } out.push(v); }
  return { path: out, radii: made };
}
const norm = (v) => { const L = len(v) || 1; return [v[0] / L, v[1] / L]; };

/* the nearest point on a sampled polyline -> {d, p, t (along it), seg} */
export function nearest(S, q) {
  let best = { d: Infinity, p: null, t: 0, seg: -1 }, acc = 0;
  for (let i = 0; i < S.length - 1; i++) {
    const a = S[i], b = S[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1e-12, u = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L2));
    const p = [a[0] + dx * u, a[1] + dy * u], d = Math.hypot(p[0] - q[0], p[1] - q[1]);
    if (d < best.d) best = { d, p, t: acc + Math.sqrt(L2) * u, seg: i };
    acc += Math.sqrt(L2);
  }
  return best;
}
/* a band w wide round a sampled centre line, offset by o (+ to the left): its outline polygon */
export function band(S, w, o = 0) {
  const P = S.filter((p, i, a) => !i || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 1e-6);
  if (P.length < 2) return [];
  const nrm = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; };
  const off = (d) => P.map((p, i) => {
    const n0 = i > 0 ? nrm(P[i - 1], p) : null, n1 = i < P.length - 1 ? nrm(p, P[i + 1]) : null;
    if (!n0 || !n1) { const m = n0 || n1; return [p[0] + m[0] * d, p[1] + m[1] * d]; }
    const mx = n0[0] + n1[0], my = n0[1] + n1[1], ml = Math.hypot(mx, my) || 1, c = (mx * n0[0] + my * n0[1]) / ml, k = Math.min(3, 1 / Math.max(c, 1e-3));
    return [p[0] + mx / ml * d * k, p[1] + my / ml * d * k];
  });
  const L = off(o + w / 2), R = off(o - w / 2);
  return [...L, ...R.reverse()];
}
/* a path with bulges moved: every vertex by d */
export const moved = (path, d) => path.map((v) => ({ p: [v.p[0] + d[0], v.p[1] + d[1]], b: v.b || 0 }));
/* the bulge that makes the arc from a to b pass through m (a handle dragged) */
export function bulgeThrough(a, b, m) {
  const ch = len(sub(b, a)); if (ch < 1e-9) return 0;
  const u = mul(sub(b, a), 1 / ch), nrm = [-u[1], u[0]], mid = mul(add(a, b), 0.5), s = (m[0] - mid[0]) * nrm[0] + (m[1] - mid[1]) * nrm[1];
  // the sagitta over half the chord: tan(theta / 4) = 2 s / ch; an anticlockwise (+) arc bulges to the chord's right
  return Math.max(-1, Math.min(1, -2 * s / ch));
}
/* where a segment's middle is on its arc (the handle) */
export function midOf(a, b, bg) {
  if (Math.abs(n(bg)) < 1e-9) return mul(add(a, b), 0.5);
  const ch = len(sub(b, a)), u = mul(sub(b, a), 1 / (ch || 1)), nrm = [-u[1], u[0]], s = n(bg) * ch / 2;
  return add(mul(add(a, b), 0.5), mul(nrm, -s));
}
