/* Temporary dimensions, as Revit: from a selected object's sides to the nearest
 * faces round it, along a frame's two axes; a figure typed moves the object.
 * Pure: tested in tests/tempdims.test.mjs. Metres.
 *
 *   dims(shape, frame, faces, max) -> [{side: "u-" | "u+" | "v-" | "v+", a, b, len, dir}]
 *     shape: the object's points; frame: {ang} (radians; u along it, v square to it)
 *     faces: segments [[p, q], ...] the dimensions may end on (edges of the plate, the other objects)
 *   moveFor(dim, value) -> the move [dx, dy] that makes that dimension `value`
 */
const rot = (a) => { const c = Math.cos(a), s = Math.sin(a); return { to: ([x, y]) => [x * c + y * s, -x * s + y * c], from: ([u, v]) => [u * c - v * s, u * s + v * c] }; };
export function dims(shape, frame, faces, max = 60) {
  if (!shape || !shape.length) return [];
  const F = rot((frame && frame.ang) || 0), S = shape.map(F.to);
  const u0 = Math.min(...S.map((p) => p[0])), u1 = Math.max(...S.map((p) => p[0])), v0 = Math.min(...S.map((p) => p[1])), v1 = Math.max(...S.map((p) => p[1]));
  const um = (u0 + u1) / 2, vm = (v0 + v1) / 2;
  const segs = (faces || []).map(([p, q]) => [F.to(p), F.to(q)]);
  // a ray from the side's middle along an axis: the nearest face it meets beyond the side
  const ray = (o, dir) => {
    let best = null;
    for (const [a, b] of segs) {
      const r = dir, s = [b[0] - a[0], b[1] - a[1]], den = r[0] * s[1] - r[1] * s[0];
      if (Math.abs(den) < 1e-9) continue;
      const t = ((a[0] - o[0]) * s[1] - (a[1] - o[1]) * s[0]) / den, w = ((a[0] - o[0]) * r[1] - (a[1] - o[1]) * r[0]) / den;
      if (t <= 1e-6 || t > max || w < -1e-6 || w > 1 + 1e-6) continue;
      if (!best || t < best) best = t;
    }
    return best;
  };
  const out = [];
  for (const [side, o, dir] of [["u-", [u0, vm], [-1, 0]], ["u+", [u1, vm], [1, 0]], ["v-", [um, v0], [0, -1]], ["v+", [um, v1], [0, 1]]]) {
    const t = ray(o, dir); if (t == null) continue;
    const a = F.from(o), b = F.from([o[0] + dir[0] * t, o[1] + dir[1] * t]);
    out.push({ side, a, b, len: t, dir: F.from(dir) });
  }
  return out;
}
/* the move that makes a dimension `value`: along its direction, the side moving toward (or away from) the face */
export function moveFor(dim, value) {
  const k = dim.len - value;
  return [dim.dir[0] * k, dim.dir[1] * k];
}
