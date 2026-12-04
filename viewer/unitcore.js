/* Site study, stage 3: residential units drawn as plans - rooms are
 * rectangles on a 50 mm grid (to the wall centrelines), together any stepped
 * outline; the balcony, utility platform, A/C platform, pipe duct and
 * architectural feature outside it. Pure: the sizes and the rules, tested in
 * tests/units.test.mjs.
 *
 * Saleable area: Residential Properties (First-hand Sales) Ordinance s.8 -
 * the floor area enclosed by the walls, measured to the exterior of the
 * enclosing walls, or to the middle of a wall between two units; internal
 * partitions included; the balcony and utility platform stated separately
 * and added; the A/C platform not part of it.
 *
 * GFA concessions:
 *   balcony (JPN 1, para 1(a)(x)-(xii)): at least 2 m2; 50% of its area
 *     exempted, the exempted part per unit at most 1 m2 or 2.5% of the unit's
 *     usable floor space, whichever is greater, up to 3 m2; under the 10% cap.
 *   utility platform (JPN 2, para 1(b)(ii)-(v)): at least 1.5 m2; 50%
 *     exempted, at most 0.75 m2 per unit; under the 10% cap.
 *   A/C platform (PNAP APP-19 para 3(b)/(c)): projecting not over 750 mm, or
 *     complying with the Code of Practice for external maintenance - not
 *     counted, outside the cap (APP-151 item 28); otherwise item 29, under it.
 */
import { baseKind, FIXBY } from "./fixlib.js";
export const M2_FT2 = 10.7639;
export const KINDS = {
  LD: { label: "Living / dining", zh: "客/飯廳", ab: "LIV./DIN.", min: 2.2, hab: true },
  MBR: { label: "Master bedroom", zh: "主人睡房", ab: "M.B.R.", min: 2.0, hab: true },
  BR: { label: "Bedroom", zh: "睡房", ab: "B.R.", min: 1.9, hab: true },
  STUDY: { label: "Study", zh: "書房", ab: "STUDY", min: 1.2 },
  OKIT: { label: "Open kitchen", zh: "開放式廚房", ab: "OPEN KIT.", min: 1.2 },
  KIT: { label: "Kitchen", zh: "廚房", ab: "KIT.", min: 1.4 },
  BATH: { label: "Bathroom", zh: "浴室", ab: "BATH", min: 1.1 },
  ENS: { label: "Ensuite", zh: "浴室", ab: "BATH", min: 1.1 },
  LOBBY: { label: "Lobby / corridor", zh: "", ab: "", min: 0.8 },
  STORE: { label: "Store", zh: "儲物室", ab: "ST", min: 0.5 },
};
export const EXTRAS = {
  bal: { label: "Balcony", zh: "露台", ab: "BAL." },
  up: { label: "Utility platform", zh: "工作平台", ab: "U.P." },
  acp: { label: "A/C platform", zh: "空調機室外機平台", ab: "A/C PLATFORM" },
  pd: { label: "Pipe duct", zh: "管道", ab: "P.D." },
  af: { label: "Architectural feature", zh: "建築裝飾", ab: "A.F." },
  roof: { label: "Flat roof", zh: "私人平台", ab: "FLAT ROOF" },
};
export const RULES = {
  bal: { min: 2, share: 0.5, cap: 1, capPct: 0.025, max: 3, src: "JPN 1 para 1(a)(x)-(xii)" },
  up: { min: 1.5, share: 0.5, max: 0.75, src: "JPN 2 para 1(b)(ii)-(v)" },
  acp: { depth: 0.75, src: "PNAP APP-19 para 3(b), (c); APP-151 items 28, 29" },
};
/* the façade of an external wall: RC with windows, curtain wall, precast (NSPEW) */
export const FACADES = {
  rc: { label: "RC wall with windows", t: null },
  cw: { label: "Curtain wall", t: 0.2, max: 0.2, src: "PNAP APP-2 para 6: a curtain wall projecting not more than 200 mm (domestic) beyond the structure is disregarded from GFA and site coverage - all of its thickness up to 200 mm; still in the saleable area (to its outer face); the RC structure behind it counts to its outer face; at least a 300 mm RC dwarf wall" },
  pc: { label: "Precast façade (NSPEW)", t: 0.15, max: 0.15, src: "JPN 2 / APP-151 item 11: non-structural prefabricated external wall, its thickness up to 150 mm exempted, under the 10% cap" },
};
const f3w = (x) => (Math.round(x * 1000 + 1e-6) / 1000).toFixed(3);
const n = (x, d = 0) => (x === "" || x == null || isNaN(Number(x)) ? d : Number(x));
const EPS = 1e-6;

/* the first form (rows of rooms) as rooms on the plan */
export function fromRows(u) {
  if (!u || !Array.isArray(u.rows)) return u;
  const pt = n(u.part, 0.075), rooms = [];
  const rowW = u.rows.map((r) => (r.rooms || []).reduce((s, q) => s + n(q.w), 0) + Math.max(0, (r.rooms || []).length - 1) * pt);
  const W = Math.max(0, ...rowW);
  let y = 0, k = 0;
  u.rows.forEach((r, ri) => {
    const d = n(r.depth) + (ri < u.rows.length - 1 ? pt : 0);
    let x = 0;
    (r.rooms || []).forEach((q, qi) => {
      let w = n(q.w) + (qi < r.rooms.length - 1 ? pt : 0);
      if (qi === r.rooms.length - 1) w = W - x;
      rooms.push({ id: "r" + ++k, kind: q.kind === "ENTRY" ? "LOBBY" : q.kind, name: q.name || "", x: +x.toFixed(3), y: +y.toFixed(3), w: +w.toFixed(3), h: +d.toFixed(3) });
      x += w;
    });
    y += d;
  });
  let ex = 0;
  const extras = (u.extras || []).map((e) => { const o = { kind: e.kind, x: +ex.toFixed(3), y: +y.toFixed(3), w: n(e.w), h: n(e.d), dfs: !!e.dfs }; ex += n(e.w); return o; });
  const out = Object.assign({}, u, { rooms, extras, doors: [], facade: "s", partySides: ["w", "e"] });
  delete out.rows;
  return out;
}

/* the rooms' grid: the cells between all the rooms' edges, and which are in */
function grid(rooms) {
  const xs = [...new Set(rooms.flatMap((r) => [n(r.x), n(r.x) + n(r.w)]).map((v) => +v.toFixed(4)))].sort((a, b) => a - b);
  const ys = [...new Set(rooms.flatMap((r) => [n(r.y), n(r.y) + n(r.h)]).map((v) => +v.toFixed(4)))].sort((a, b) => a - b);
  const at = (i, j) => {
    if (i < 0 || j < 0 || i >= xs.length - 1 || j >= ys.length - 1) return null;
    const cx = (xs[i] + xs[i + 1]) / 2, cy = (ys[j] + ys[j + 1]) / 2;
    return rooms.find((r) => cx > n(r.x) && cx < n(r.x) + n(r.w) && cy > n(r.y) && cy < n(r.y) + n(r.h)) || null;
  };
  return { xs, ys, at };
}

/* the outline's edges and the partitions: [{x1, y1, x2, y2, kind: ext|party|part, face: n|e|s|w, a, b}];
   an outer wall is party when its side is in partySides, unless walls[key].kind says ext or party for it alone */
/* a door beside a balcony or utility platform: the external wall the extra touches */
export function byOutdoor(u, e) {
  if (!e || e.kind === "part" || e.angled) return false;
  const v = e.x1 === e.x2;
  return expandBays(u.extras || []).some((x) => (x.kind === "bal" || x.kind === "up") && (v
    ? (Math.abs(n(x.x) - e.x1) < 0.35 || Math.abs(n(x.x) + n(x.w) - e.x1) < 0.35) && n(x.y) < Math.max(e.y1, e.y2) - 0.3 && n(x.y) + n(x.h) > Math.min(e.y1, e.y2) + 0.3
    : (Math.abs(n(x.y) - e.y1) < 0.35 || Math.abs(n(x.y) + n(x.h) - e.y1) < 0.35) && n(x.x) < Math.max(e.x1, e.x2) - 0.3 && n(x.x) + n(x.w) > Math.min(e.x1, e.x2) + 0.3));
}
export function edges(u) {
  if (hasPoly(u)) return polyEdges(u);
  const rooms = u.rooms || [], G = grid(rooms), out = [];
  const party = new Set(u.partySides || []);
  const push = (e) => {
    const last = out.find((o) => o.kind === e.kind && o.face === e.face && o.a === e.a && o.b === e.b &&
      ((e.x1 === e.x2 && o.x1 === o.x2 && Math.abs(o.x1 - e.x1) < EPS && Math.abs(o.y2 - e.y1) < EPS) ||
       (e.y1 === e.y2 && o.y1 === o.y2 && Math.abs(o.y1 - e.y1) < EPS && Math.abs(o.x2 - e.x1) < EPS)));
    if (last) { last.x2 = e.x2; last.y2 = e.y2; } else out.push(e);
  };
  for (let i = 0; i < G.xs.length; i++)
    for (let j = 0; j < G.ys.length - 1; j++) {
      const L = G.at(i - 1, j), R = G.at(i, j);
      if (L === R) continue;
      const x = G.xs[i], y1 = G.ys[j], y2 = G.ys[j + 1];
      if (L && R) push({ x1: x, y1, x2: x, y2, kind: "part", face: "", a: L.id, b: R.id });
      else push({ x1: x, y1, x2: x, y2, kind: party.has(L ? "e" : "w") ? "party" : "ext", face: L ? "e" : "w", a: (L || R).id, b: null });
    }
  for (let j = 0; j < G.ys.length; j++)
    for (let i = 0; i < G.xs.length - 1; i++) {
      const T = G.at(i, j - 1), B = G.at(i, j);
      if (T === B) continue;
      const y = G.ys[j], x1 = G.xs[i], x2 = G.xs[i + 1];
      if (T && B) push({ x1, y1: y, x2, y2: y, kind: "part", face: "", a: T.id, b: B.id });
      else push({ x1, y1: y, x2, y2: y, kind: party.has(T ? "s" : "n") ? "party" : "ext", face: T ? "s" : "n", a: (T || B).id, b: null });
    }
  const W = u.walls || {};
  return out.map((e) => {
    const key = e.kind === "part" ? [e.a, e.b].sort().join("|") : e.a + ":" + e.face;
    const o = W[key] || {};
    // a wall's own type (external / party) over its side's setting
    if (e.kind !== "part" && (o.kind === "ext" || o.kind === "party")) e.kind = o.kind;
    return Object.assign(e, { len: Math.hypot(e.x2 - e.x1, e.y2 - e.y1), key, t: o.t != null && o.t !== "" ? Number(o.t) : null, removed: !!o.open });
  });
}

/* the doors on a curtain-wall edge, as spans along it from its start [[s0, s1], ...] (merged) */
export function cwDoorCuts(u, e) {
  const L = e.len || Math.hypot(e.x2 - e.x1, e.y2 - e.y1) || 1e-9, dx = (e.x2 - e.x1) / L, dy = (e.y2 - e.y1) / L, out = [];
  for (const d of u.doors || []) {
    const r = (u.rooms || []).find((q) => q.id === d.room); if (!r) continue;
    const [a, b] = openSeg(r, d, 0.8), off = (P) => (P[0] - e.x1) * -dy + (P[1] - e.y1) * dx, al = (P) => (P[0] - e.x1) * dx + (P[1] - e.y1) * dy;
    if (Math.abs(off(a)) > 1e-4 || Math.abs(off(b)) > 1e-4) continue;
    const s0 = Math.max(0, Math.min(al(a), al(b))), s1 = Math.min(L, Math.max(al(a), al(b)));
    if (s1 - s0 > 1e-6) out.push([s0, s1]);
  }
  out.sort((p, q) => p[0] - q[0]);
  const m = []; for (const c of out) { const l = m[m.length - 1]; if (l && c[0] <= l[1] + 1e-6) l[1] = Math.max(l[1], c[1]); else m.push(c.slice()); }
  return m;
}
/* the edges with each curtain wall cut at its doors (the pieces at a door marked cwDoor); null when no curtain wall has a door */
function splitCwDoors(u, E) {
  const facOf = (e) => ((u.walls || {})[e.key] || {}).f || u.facadeType || "rc";
  let any = false;
  const out = [];
  for (const e of E) {
    if (e.kind !== "ext" || facOf(e) !== "cw") { out.push(e); continue; }
    const cuts = cwDoorCuts(u, e); if (!cuts.length) { out.push(e); continue; }
    any = true;
    const L = e.len || 1e-9, P = (s) => [+(e.x1 + (e.x2 - e.x1) * s / L).toFixed(5), +(e.y1 + (e.y2 - e.y1) * s / L).toFixed(5)];
    let at = 0;
    const piece = (a, b, door) => { if (b - a < 1e-6) return; const A = P(a), B = P(b); out.push(Object.assign({}, e, { x1: A[0], y1: A[1], x2: B[0], y2: B[1], len: b - a, cwDoor: door })); };
    for (const [s0, s1] of cuts) { piece(at, s0, false); piece(s0, s1, true); at = s1; }
    piece(at, L, false);
  }
  return any ? out : null;
}
/* an open kitchen and the living room share no wall */
/* a partition's solid part: walls[key] = {s, e}, metres from its start
   (its lower x or y) - the rest of the line open; [s, e] in metres */
export function solidPart(u, e) {
  const o = (u.walls || {})[e.key] || {};
  if (e.kind !== "part" || (o.s == null && o.e == null)) return [0, e.len];
  const a = Math.max(0, Math.min(e.len, n(o.s, 0))), b = Math.max(a, Math.min(e.len, n(o.e, e.len)));
  return [a, b];
}
export function solidLen(u, e) { if (isOpen(u, e)) return 0; const [a, b] = solidPart(u, e); return b - a; }

/* the space a room belongs to: rooms joined into one space (an L-shaped living / dining with its foyer) share no wall */
export const spaceOf = (r) => (r && r.space) || (r && r.id);
export function isOpen(u, e) {
  if (e.kind !== "part") return false;
  if (e.removed) return true;
  if (u.walls && u.walls[e.key] && u.walls[e.key].open === false) return false;
  const A = u.rooms.find((r) => r.id === e.a), Bq = u.rooms.find((r) => r.id === e.b);
  if (A && Bq && spaceOf(A) === spaceOf(Bq)) return true;
  const ka = (A || {}).kind, kb = (Bq || {}).kind;
  const k = [ka, kb].sort().join("+");
  return k === "LD+OKIT" || k === "LD+LOBBY" || (u.open || []).includes([e.a, e.b].sort().join("+"));
}

/* how far a face's line is off the wall's centre line, outward (metres): "saleable" - the
   outer face of external walls, the middle of party walls; "gfa" - as set for the unit
   (gfaExt, gfaParty) or for the face itself (walls[key].gfa = {to, off}); a curtain wall
   at the structure behind it, a precast wall less what is exempt. base: without the face's own nudge */
export function faceOff(u, e, mode = "saleable", base) {
  if (!e) return 0;
  const wall = n(u.wall, 0.1);
  const facOf = (q) => ((u.walls || {})[q.key] || {}).f || u.facadeType || "rc";
  // the GFA's lines, as the user sets them: external walls to their outer face (default), centre or inner face; party walls to their centre (default) or outer face
  const gExt = mode === "gfa" ? u.gfaExt || "outer" : "outer", gParty = mode === "gfa" ? u.gfaParty || "centre" : "centre";
  // a face's own GFA line (walls[key].gfa = {to: outer | centre | inner, off: metres outward}) over the unit's setting
  const offOf = (e) => {
    const g = mode === "gfa" ? ((u.walls || {})[e.key] || {}).gfa : null;
    const d = offOf0(e);
    if (!g || (e.cwDoor && !g.to)) return d;
    const t = e.kind === "party" ? (e.t != null ? e.t : n(u.party, 0.15)) : e.t != null ? e.t : FACADES[facOf(e)] && FACADES[facOf(e)].t != null ? FACADES[facOf(e)].t : wall;
    const b = g.to === "outer" ? t / 2 : g.to === "centre" ? 0 : g.to === "inner" ? -t / 2 : d;
    return b + (base ? 0 : n(g.off, 0));
  };
  const offOf0 = (e) => {
    if (e.kind === "party") return gParty === "outer" ? (e.t != null ? e.t : n(u.party, 0.15)) / 2 : 0;
    const t = e.t != null ? e.t : FACADES[facOf(e)] && FACADES[facOf(e)].t != null ? FACADES[facOf(e)].t : wall, f = facOf(e);
    const base = gExt === "centre" ? 0 : gExt === "inner" ? -t / 2 : t / 2;
    // a curtain wall: the GFA line at the structure behind it (its inner face), all of it up to 200 mm exempt; any more counted
    if (mode === "gfa" && f === "cw" && !e.cwDoor) return Math.min(t / 2 - Math.min(t, FACADES.cw.max), base);
    if (mode === "gfa" && f === "pc") return gExt === "outer" ? t / 2 - Math.min(t, FACADES.pc.max) : base;
    return base;
  };
  return offOf(e);
}
/* the rooms' outline as rings of points, each side moved off the room
   edges: "saleable" - to the outside face of external walls (t/2), the
   middle of party walls (0); "gfa" - the same but a curtain wall at the
   structure (0) and a precast wall at its inside face less what is exempt.
   -> {rings: [[[x, y], ...]], area} */
export function outline(u, mode = "saleable", E0) {
  const rooms = u.rooms || [];
  if (!rooms.length) return { rings: [], area: 0 };
  const E = E0 || edges(u), G = hasPoly(u) ? null : grid(rooms), inn = (i, j) => !!G.at(i, j);
  const wall = n(u.wall, 0.1);
  const facOf = (e) => ((u.walls || {})[e.key] || {}).f || u.facadeType || "rc";
  const offOf = (e) => faceOff(u, e, mode);
  // the GFA line: a curtain wall is exempt but its openable panels (its doors) are not - the line steps out to its outer face there
  if (mode === "gfa") { const E2 = splitCwDoors(u, E); if (E2) return polyOutline(E2, offOf); }
  if (hasPoly(u)) return polyOutline(E, offOf);
  // the boundary in unit pieces, each directed with the inside on its left (y down: outward normal = (dy, -dx))
  const segs = [];
  const edgeAt = (face, x1, y1, x2, y2) => E.find((e) => e.kind !== "part" && e.face === face && (face === "e" || face === "w" ? Math.abs(e.x1 - x1) < EPS && e.y1 <= Math.min(y1, y2) + EPS && e.y2 >= Math.max(y1, y2) - EPS : Math.abs(e.y1 - y1) < EPS && e.x1 <= Math.min(x1, x2) + EPS && e.x2 >= Math.max(x1, x2) - EPS));
  for (let i = 0; i < G.xs.length; i++) for (let j = 0; j < G.ys.length - 1; j++) {
    const L = inn(i - 1, j), R = inn(i, j), x = G.xs[i], a = G.ys[j], b = G.ys[j + 1];
    if (L && !R) segs.push({ p: [x, a], q: [x, b], nx: 1, ny: 0, off: offOf(edgeAt("e", x, a, x, b)) });
    if (R && !L) segs.push({ p: [x, b], q: [x, a], nx: -1, ny: 0, off: offOf(edgeAt("w", x, a, x, b)) });
  }
  for (let j = 0; j < G.ys.length; j++) for (let i = 0; i < G.xs.length - 1; i++) {
    const T = inn(i, j - 1), B = inn(i, j), y = G.ys[j], a = G.xs[i], b = G.xs[i + 1];
    if (T && !B) segs.push({ p: [b, y], q: [a, y], nx: 0, ny: 1, off: offOf(edgeAt("s", a, y, b, y)) });
    if (B && !T) segs.push({ p: [a, y], q: [b, y], nx: 0, ny: -1, off: offOf(edgeAt("n", a, y, b, y)) });
  }
  const key = (pt) => pt[0].toFixed(4) + "," + pt[1].toFixed(4);
  const from = new Map();
  for (const sg of segs) { const k = key(sg.p); if (!from.has(k)) from.set(k, []); from.get(k).push(sg); }
  const used = new Set(), rings = [];
  for (const s0 of segs) {
    if (used.has(s0)) continue;
    const chain = [];
    let sg = s0, guard = 0;
    while (sg && !used.has(sg) && guard++ < 10000) {
      used.add(sg); chain.push(sg);
      const nx = (from.get(key(sg.q)) || []).filter((c) => !used.has(c));
      // at a point where two rings touch, turn left first (keeps each ring simple)
      sg = nx.length > 1 ? nx.find((c) => c.nx === -sg.ny && c.ny === sg.nx) || nx[0] : nx[0] || null;
    }
    // merge straight runs with the same offset, then the corners from the meeting offset lines
    const runs = [];
    for (const c of chain) { const l = runs[runs.length - 1]; if (l && l.nx === c.nx && l.ny === c.ny && Math.abs(l.off - c.off) < EPS) l.q = c.q; else runs.push(Object.assign({}, c)); }
    if (runs.length > 1) { const f = runs[0], l = runs[runs.length - 1]; if (f.nx === l.nx && f.ny === l.ny && Math.abs(f.off - l.off) < EPS) { f.p = l.p; runs.pop(); } }
    const pts = [];
    for (let k = 0; k < runs.length; k++) {
      const A = runs[k], Bq = runs[(k + 1) % runs.length];
      const ax = A.p[0] + A.nx * A.off, ay = A.p[1] + A.ny * A.off;      // a point on A's offset line
      const bx = Bq.p[0] + Bq.nx * Bq.off, by = Bq.p[1] + Bq.ny * Bq.off;
      if (A.nx === Bq.nx && A.ny === Bq.ny) {            // straight on, a different offset: a small step
        pts.push(A.nx ? [ax, A.q[1]] : [A.q[0], ay], Bq.nx ? [bx, Bq.p[1]] : [Bq.p[0], by]);
      } else pts.push(A.nx ? [ax, by] : [bx, ay]);
    }
    if (pts.length >= 3) rings.push(pts.map(([x, y]) => [+x.toFixed(4), +y.toFixed(4)]));
  }
  let a = 0;
  for (const r of rings) { let s2 = 0; for (let k = 0; k < r.length; k++) { const p = r[k], q = r[(k + 1) % r.length]; s2 += p[0] * q[1] - q[0] * p[1]; } a += s2 / 2; }
  return { rings, area: Math.abs(a) };
}

/* the first form of an open kitchen (a room open to the living room) as a
   zone drawn over the living / dining space, which takes in the kitchen's
   floor and the foyer open to it: the areas stay, the kitchen's extent no
   longer moves a wall */
export function zoneKitchens(u) {
  const rooms = u.rooms || [];
  const ld = rooms.find((r) => r.kind === "LD" && !r.space);
  if (!ld) return u;
  const E = edges(u), touch = (a, b) => E.some((e) => e.kind === "part" && ((e.a === a.id && e.b === b.id) || (e.a === b.id && e.b === a.id)) && isOpen(u, e));
  const inSpace = new Set([ld.id]);
  let changed = false;
  for (let k = 0; k < 3; k++) for (const r of rooms) {
    if (inSpace.has(r.id) || !["OKIT", "LOBBY"].includes(r.kind)) continue;
    if (rooms.some((q) => inSpace.has(q.id) && touch(q, r))) inSpace.add(r.id);
  }
  for (const r of rooms) {
    if (!inSpace.has(r.id) || r.id === ld.id) continue;
    if (r.kind === "OKIT") { (u.zones = u.zones || []).push({ kind: "OKIT", x: r.x, y: r.y, w: r.w, h: r.h }); r.kind = "LD"; }
    r.space = ld.id; changed = true;
  }
  if (changed) u.zonesDone = 1;
  return u;
}

export function figures(u0) {
  const u = u0 && u0.rows ? fromRows(u0) : u0;
  const rooms = u.rooms || [];
  const wall = n(u.wall, 0.1), party = n(u.party, 0.15), pt = n(u.part, 0.075);
  const area = rooms.reduce((s, r) => s + roomArea(r), 0); // the rooms tile: no overlaps
  const E = edges(u);
  const extL = E.filter((e) => e.kind === "ext").reduce((s, e) => s + e.len, 0);
  const partyL = E.filter((e) => e.kind === "party").reduce((s, e) => s + e.len, 0);
  const partL = E.filter((e) => e.kind === "part" && !isOpen(u, e)).reduce((s, e) => s + solidLen(u, e), 0);
  // to the outside of the external walls (the outline grown by half the wall; the corners add 4 small squares), to the middle of party walls
  // each external wall at its thickness and façade
  const facOf = (e) => ((u.walls || {})[e.key] || {}).f || u.facadeType || "rc";
  const extT = (e) => (e.t != null ? e.t : FACADES[facOf(e)] && FACADES[facOf(e)].t != null ? FACADES[facOf(e)].t : wall);
  for (const e of E) if (e.kind === "ext") { e.facade = facOf(e); if (e.t == null) e.t = extT(e); }
  const extOut = E.filter((e) => e.kind === "ext").reduce((s2, e) => s2 + e.len * e.t / 2, 0);
  // to the outside of the external walls and the middle of party walls: the saleable line's own area (each wall at its thickness)
  const ringS = outline(u, "saleable", E), ringG = outline(u, "gfa", E);
  const enclosed = ringS.rings.length ? ringS.area : area + extOut + 4 * (wall / 2) ** 2 * (extL > 0 ? 1 : 0);
  // façade concessions: a curtain wall's projection beyond the structure is not GFA (outside the cap); a precast wall's thickness up to 150 mm is exempt (under the cap)
  // a curtain wall's projection exempt, less its doors (openable panels: not exempt)
  const cwEx = E.filter((e) => e.kind === "ext" && e.facade === "cw").reduce((s2, e) => s2 + (e.len - cwDoorCuts(u, e).reduce((a, [p, q]) => a + q - p, 0)) * Math.min(e.t, FACADES.cw.max), 0);
  const pcEx = E.filter((e) => e.kind === "ext" && e.facade === "pc").reduce((s2, e) => s2 + e.len * Math.min(e.t, FACADES.pc.max), 0);
  // inside the walls: each wall at its own thickness where it has one
  const tOf = (e) => (e.t != null ? e.t : e.kind === "ext" ? wall : e.kind === "party" ? party : pt);
  // a partition sits across the rooms' line, half in each: all of it comes off; an outer wall's inner half
  const internal = Math.max(0, area - E.filter((e) => e.kind !== "part" || !isOpen(u, e)).reduce((s2, e) => s2 + (e.kind === "part" ? solidLen(u, e) * tOf(e) : e.len * tOf(e) / 2), 0));
  void partL;
  const ex = expandBays(u.extras || []).map((e) => Object.assign({ area: e.splay ? n(e.w) * n(e.h) - n(e.splay) ** 2 / 2 : n(e.w) * n(e.h) }, e));
  const sum = (k) => ex.filter((e) => e.kind === k).reduce((s, e) => s + e.area, 0);
  const bal = sum("bal"), up = sum("up"), acp = sum("acp");
  const balOk = ex.filter((e) => e.kind === "bal" && e.area >= RULES.bal.min - 1e-9).reduce((s, e) => s + e.area, 0);
  const balCap = Math.min(RULES.bal.max, Math.max(RULES.bal.cap, RULES.bal.capPct * internal));
  const balEx = Math.min(balOk * RULES.bal.share, balCap);
  const upOk = ex.filter((e) => e.kind === "up" && e.area >= RULES.up.min - 1e-9).reduce((s, e) => s + e.area, 0);
  const upEx = Math.min(upOk * RULES.up.share, RULES.up.max);
  const acpFree = ex.filter((e) => e.kind === "acp" && (Math.min(n(e.w), n(e.h)) <= RULES.acp.depth + 1e-9 || e.dfs)).reduce((s, e) => s + e.area, 0);
  const acpCapEx = acp - acpFree;
  const saleable = enclosed + bal + up;
  // to the lines chosen for the GFA: the GFA line's own area when they are not the usual ones
  // the GFA within its line is the line's own area (what is drawn), each face at its own setting
  const gfaIn = ringG.rings.length ? ringG.area : enclosed - cwEx - pcEx;
  const gfa = gfaIn + (bal - balEx) + (up - upEx);
  const warn = [];
  for (const r of rooms) {
    if (r.space && r.space !== r.id) continue;          // a piece of another room's space: that room is checked
    const k = KINDS[r.kind];
    const parts = rooms.filter((q) => spaceOf(q) === r.id);
    const mw = isPoly(r) ? minWidth(ptsOf(r)) : Math.min(n(r.w), n(r.h));
    if (k && parts.length < 2 && mw < k.min - 1e-9) warn.push(`${r.name || k.label}: ${mw.toFixed(2)} m is under ${k.min} m`);
    const hasWin = E.some((e) => e.kind === "ext" && parts.some((q) => q.id === e.a) && ((u.walls || {})[e.key] || {}).f === "cw") || (Array.isArray(u.windows) ? u.windows.some((w) => parts.some((q) => q.id === w.room)) : E.some((e) => e.kind === "ext" && e.a === r.id && e.face === (u.facade || "s")) || (u.extras || []).some((x) => touches(r, x)));
    if (k && k.hab && !hasWin)
      warn.push(`${r.name || k.label}: no window on the façade`);
  }
  const has = (...k) => rooms.some((r) => k.includes(r.kind));
  if (!has("BATH", "ENS")) warn.push("No bathroom");
  const kz = (u.zones || []).some((z) => z.kind === "OKIT" || z.kind === "KIT");
  if (!has("KIT", "OKIT") && !kz) warn.push("No kitchen");
  if (has("OKIT") || kz) warn.push("Open kitchen: FS Code requirements apply (sprinklers / the cooking area away from the exit door)");
  for (const e of ex) {
    if (e.kind === "bal" && e.area < RULES.bal.min) warn.push(`Balcony ${e.area.toFixed(2)} m² is under ${RULES.bal.min} m²: no exemption (JPN 1)`);
    if (e.kind === "up" && e.area < RULES.up.min) warn.push(`Utility platform ${e.area.toFixed(2)} m² is under ${RULES.up.min} m²: no exemption (JPN 2)`);
    if (e.kind === "acp" && Math.min(n(e.w), n(e.h)) > RULES.acp.depth && !e.dfs) warn.push(`A/C platform over 750 mm deep: exempt only under the 10% cap unless it meets the external maintenance code (APP-19)`);
  }
  // over the most that is half exempt: the rest counts in GFA
  const balLim = balCap / RULES.bal.share, upLim = RULES.up.max / RULES.up.share;
  for (const e of ex) {
    if (e.kind === "bal" && bal > balLim + 5e-4 && e === ex.filter((q) => q.kind === "bal").slice(-1)[0]) warn.push(`Balcony ${f3w(bal)} m² is over ${f3w(balLim)} m²: the ${f3w(bal - balLim)} m² over counts in GFA (JPN 1: half exempt, at most ${f3w(balCap)} m² - 1 m² or 2.5% of the UFA, ${f3w(internal)} m²)`);
    if (e.kind === "up" && up > upLim + 5e-4 && e === ex.filter((q) => q.kind === "up").slice(-1)[0]) warn.push(`Utility platform ${f3w(up)} m² is over ${f3w(upLim)} m²: the ${f3w(up - upLim)} m² over counts in GFA (JPN 2: half exempt, at most ${RULES.up.max} m²)`);
  }
  if (bal && balOk * RULES.bal.share > balCap + 1e-9 && !(bal > balLim + 5e-4)) warn.push(`Balcony exemption capped at ${balCap.toFixed(2)} m² for this unit`);
  if (up && upOk * RULES.up.share > RULES.up.max + 1e-9 && !(up > upLim + 5e-4)) warn.push(`Utility platform exemption capped at ${RULES.up.max} m²`);
  const xs = rooms.flatMap((r) => ptsOf(r).map((q) => q[0])), ys = rooms.flatMap((r) => ptsOf(r).map((q) => q[1]));
  const r3 = (x) => Math.round(x * 1000) / 1000;
  return {
    unit: u, edges: E, area: r3(area), internal: r3(internal), enclosed: r3(enclosed), bal: r3(bal), up: r3(up), acp: r3(acp),
    saleable: r3(saleable), saleableFt: Math.round(saleable * M2_FT2), gfa: r3(gfa), balEx: r3(balEx), upEx: r3(upEx), acpFree: r3(acpFree), acpCapEx: r3(acpCapEx),
    cwEx: r3(cwEx), pcEx: r3(pcEx), gfaIn: r3(gfaIn), ringS, ringG, ringArea: r3(ringS.area), gfaRing: r3(ringG.area),
    capped: r3(balEx + upEx + acpCapEx + pcEx), efficiency: gfa ? r3(internal / gfa) : null, warn,
    W: xs.length ? Math.max(...xs) - Math.min(...xs) : 0, D: ys.length ? Math.max(...ys) - Math.min(...ys) : 0,
    box: xs.length ? [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] : [0, 0, 0, 0],
  };
}
function touches(r, x) {
  const ax = n(r.x), ay = n(r.y), bx = ax + n(r.w), by = ay + n(r.h), cx = n(x.x), cy = n(x.y), dx = cx + n(x.w), dy = cy + n(x.h);
  const ovx = Math.min(bx, dx) - Math.max(ax, cx), ovy = Math.min(by, dy) - Math.max(ay, cy);
  return (ovx > 0.3 && Math.abs(ovy) < 0.05) || (ovy > 0.3 && Math.abs(ovx) < 0.05);
}

/* move the wall line at x = X (vertical) or y = Y (horizontal) by d: every
   room edge on it within the span moves, so the rooms stay tiled */
export function moveLine(u, axis, at, d, lo, hi, seed, exact) {
  // a drag: to the 50 mm grid; a figure typed (exact): to the half millimetre (a 75 mm partition's half is 37.5)
  const v = JSON.parse(JSON.stringify(u)), step = exact ? Math.round(d * 2000) / 2000 : Math.round(d * 20) / 20;
  if (!step) return v;
  const on = (a, b) => Math.abs(a - b) < 0.01;
  let inSpan = (a0, a1) => lo == null || (a1 > lo + 0.01 && a0 < hi - 0.01);
  // only the rooms of the dragged piece: the seed, and every room on the line whose side overlaps one already moving
  let only = null;
  if (seed && seed.length) {
    const onLine = v.rooms.filter((r) => (axis === "x" ? on(r.x, at) || on(r.x + r.w, at) : on(r.y, at) || on(r.y + r.h, at)));
    const span = (r) => (axis === "x" ? [r.y, r.y + r.h] : [r.x, r.x + r.w]);
    only = new Set(onLine.filter((r) => seed.includes(r.id)).map((r) => r.id));
    for (let grew = true; grew;) {
      grew = false;
      for (const r of onLine) {
        if (only.has(r.id)) continue;
        const [a0, a1] = span(r);
        if (onLine.some((q) => only.has(q.id) && Math.min(a1, span(q)[1]) - Math.max(a0, span(q)[0]) > 0.01)) { only.add(r.id); grew = true; }
      }
    }
    const spans = onLine.filter((r) => only.has(r.id)).map(span);
    inSpan = (a0, a1) => spans.some(([p, q]) => Math.min(a1, q) - Math.max(a0, p) > 0.01);
  }
  const started = new Set();   // the rooms whose start corner moves: their doors and windows along the other way keep their place
  for (const r of v.rooms) {
    if (only && !only.has(r.id)) continue;
    if (axis === "x" && inSpan(r.y, r.y + r.h)) {
      if (on(r.x, at)) { r.x += step; r.w -= step; started.add(r.id); }
      else if (on(r.x + r.w, at)) r.w += step;
    }
    if (axis === "y" && inSpan(r.x, r.x + r.w)) {
      if (on(r.y, at)) { r.y += step; r.h -= step; started.add(r.id); }
      else if (on(r.y + r.h, at)) r.h += step;
    }
  }
  for (const x of v.extras || []) {
    if (axis === "x" && on(x.x, at) && inSpan(x.y, x.y + x.h)) x.x += step;
    if (axis === "y" && on(x.y, at) && inSpan(x.x, x.x + x.w)) x.y += step;
  }
  if (v.rooms.some((r) => r.w < 0.5 || r.h < 0.5)) return u;
  // a door or window on a side along the moved line's other way is measured from the room's start: held where it stands
  // (kept on its side when the wall comes past it)
  const rm = new Map(v.rooms.map((r) => [r.id, r]));
  for (const o of [...(v.doors || []), ...(v.windows || [])]) {
    if (!started.has(o.room)) continue;
    const r = rm.get(o.room), along = axis === "x" ? o.side === "n" || o.side === "s" : o.side === "e" || o.side === "w";
    if (!along) continue;
    const len = axis === "x" ? r.w : r.h, w = n(o.w || 0.8);
    o.at = +Math.max(0, Math.min(Math.max(0, len - w), n(o.at) - step)).toFixed(3);
  }
  for (const r of v.rooms) for (const k of ["x", "y", "w", "h"]) r[k] = +r[k].toFixed(3);
  return v;
}

/* a balcony / UP at an area exactly (to the 3 decimals shown, never over): the other side
   for side s, to the mm; when no mm length gives it, s itself moved the least (to the mm) that
   does. -> [s, other] in metres */
/* one depth for several parts at their areas (a bay): the depth moved the least that gives each its area */
export function exactDepth(As, s) {
  const ok = (a) => As.every((A) => { const b = Math.ceil((A / a) * 1000 - 1e-6) / 1000; return a * b >= A - 1e-9 && a * b < A + 5e-4 - 1e-9; });
  const s0 = Math.round(s * 1000) / 1000;
  if (ok(s0)) return s0;
  for (let k = 1; k <= 80; k++) for (const sg of [-1, 1]) { const a = Math.round(s0 * 1000 + sg * k) / 1000; if (a > 0.3 && ok(a)) return a; }
  return s0;
}
export function exactPair(A, s) {
  const ok = (a, b) => a * b >= A - 1e-9 && a * b < A + 5e-4 - 1e-9;
  const other = (a) => Math.ceil((A / a) * 1000 - 1e-6) / 1000;
  const s0 = Math.round(s * 1000) / 1000;
  if (ok(s0, other(s0))) return [s0, other(s0)];
  for (let k = 1; k <= 60; k++) for (const sg of [-1, 1]) { const a = Math.round(s0 * 1000 + sg * k) / 1000; if (a > 0.3 && ok(a, other(a))) return [a, other(a)]; }
  return [s0, other(s0)];
}
/* the balconies and UPs at their areas: a balcony at most twice its exempt cap (2 m², or more where 2.5% of the
   UFA is over 1 m²) and at least 2 m², a UP 1.5 m² (JPN 1 / 2: what is over counts in GFA, under the minimum none
   is exempt); a traced 2.001 or a 1.2 × 1.7 m (2.04) one set exactly - its depth kept where it can be (to the mm),
   its length along the wall changed; a bay's parts each, the bay as long as they are */
export function exactExtras(t) {
  if (!t || !(t.rooms || []).length || !(t.extras || []).length) return t;
  const MIN = { bal: RULES.bal.min, up: RULES.up.min };
  let ufa = 0; try { ufa = figures(t).internal; } catch (e) { return t; }
  const LIM = { bal: Math.max(MIN.bal, Math.min(RULES.bal.max, Math.max(RULES.bal.cap, RULES.bal.capPct * ufa)) / RULES.bal.share), up: RULES.up.max / RULES.up.share };
  const xs = t.rooms.flatMap((r) => [n(r.x), n(r.x) + n(r.w)]), ys = t.rooms.flatMap((r) => [n(r.y), n(r.y) + n(r.h)]);
  const X0 = Math.min(...xs), X1 = Math.max(...xs), Y0 = Math.min(...ys), Y1 = Math.max(...ys);
  // only what is a hair off (traced, or a rounded size): a plan drawn with a larger balcony keeps it, and its warning says what counts
  const goal = (k, a) => (a > LIM[k] + 5e-4 && a <= LIM[k] * 1.03 ? LIM[k] : a < MIN[k] - 1e-9 && a > MIN[k] * 0.97 ? MIN[k] : null);
  // the length along the wall for an area at a depth: exact to the mm if it can be (at the minimum: never under it)
  const lenFor = (A, d, isMin) => { const up = Math.ceil((A / d) * 1000 - 1e-6) / 1000, dn = Math.floor((A / d) * 1000 + 1e-6) / 1000; if (up * d < A + 5e-4 - 1e-9) return up; if (!isMin) return dn; return Math.ceil((A / d) * 10000 - 1e-6) / 10000; /* to a tenth of a mm: shown as the mm */ };
  const note = (k, a, A) => { if (t.fixes) t.fixes.push(`the ${k === "bal" ? "balcony" : "utility platform"} at ${A.toFixed(3)} m² (${a.toFixed(3)} before): what is over counts in GFA`); };
  const fits = (a, A) => a >= A - 1e-9 && a < A + 5e-4 - 1e-9;
  // a new depth, the wall side kept: the outer face moves
  const setDepth = (x, dk, D, top) => { const old = n(x[dk]); x[dk] = D; if (top) { const pk = dk === "h" ? "y" : "x"; x[pk] = +(n(x[pk]) + old - D).toFixed(4); } };
  for (const x of t.extras) {
    // which way is its depth: out from the north / south face (h), or east / west (w)
    const ns = n(x.y) + n(x.h) <= Y0 + 0.05 || n(x.y) >= Y1 - 0.05, ew = n(x.x) + n(x.w) <= X0 + 0.05 || n(x.x) >= X1 - 0.05;
    const dk = ns || !ew ? "h" : "w", lk = dk === "h" ? "w" : "h";
    const top = dk === "h" ? n(x.y) + n(x.h) <= Y0 + 0.05 : n(x.x) + n(x.w) <= X0 + 0.05;   // off the north / west face: its far side moves
    if (x.kind === "bay") {
      // one depth for its parts: moved (to the mm) if a part at the minimum cannot be exact at it
      const want = (x.parts || []).filter((q) => q.kind in MIN).map((q) => { const A = goal(q.kind, n(q.len) * n(x[dk])); return A === MIN[q.kind] ? A : null; }).filter((A) => A != null);
      if (want.length) { const D = exactDepth(want, n(x[dk])); if (Math.abs(D - n(x[dk])) > 1e-9) setDepth(x, dk, D, top); }
      const d = n(x[dk]); let L = 0, any = false;
      for (const q of x.parts || []) {
        if (q.kind in MIN) { const a = n(q.len) * d, A = goal(q.kind, a); if (A != null) { q.len = lenFor(A, d, A === MIN[q.kind]); note(q.kind, a, A); any = true; } }
        L += n(q.len);
      }
      if (any) x[lk] = +L.toFixed(3);
      continue;
    }
    if (!(x.kind in MIN)) continue;
    const a = n(x.w) * n(x.h), A = goal(x.kind, a); if (A == null) continue;
    x[lk] = lenFor(A, n(x[dk]), A === MIN[x.kind]);
    if (!fits(n(x.w) * n(x.h), A) && A === MIN[x.kind]) { const D = exactDepth([A], n(x[dk])); setDepth(x, dk, D, top); x[lk] = lenFor(A, D, true); }
    note(x.kind, a, A);
  }
  return t;
}
/* move one wall, not the line it is aligned with: the wall at x = X (axis "x") or y = Y
   over [lo, hi] along it (null: the seed rooms' sides on the line) by d. A room whose side
   on the line runs past that span is split there into pieces of the same space (open
   walls between them, like an L-shaped living room), so only the piece on the span moves
   and the room steps; other rooms on the line stay. Pieces left rectangles again are joined. */
export function moveWall(u, axis, at, d, seed, lo, hi, exact) {
  if (hasPoly(u)) return u;
  const v = JSON.parse(JSON.stringify(u)), on = (a, b) => Math.abs(a - b) < 0.01;
  const side = (r) => (axis === "x" ? [n(r.y), n(r.y) + n(r.h)] : [n(r.x), n(r.x) + n(r.w)]);
  const touch = (r) => (axis === "x" ? on(n(r.x), at) || on(n(r.x) + n(r.w), at) : on(n(r.y), at) || on(n(r.y) + n(r.h), at));
  if (lo == null || hi == null) {
    const S = v.rooms.filter((r) => (seed || []).includes(r.id) && touch(r)).map(side);
    if (!S.length) return u;
    // a wall between two rooms: where they meet; a wall to the outside: the room's side
    lo = Math.max(...S.map((q) => q[0])); hi = Math.min(...S.map((q) => q[1]));
    if (hi - lo < 0.05) return u;
  }
  const ids = new Set(v.rooms.map((r) => r.id));
  const fresh = (b) => { let k = 2, id; do id = b + "p" + k++; while (ids.has(id)); ids.add(id); return id; };
  const moving = [];
  for (const r of [...v.rooms]) {
    if (!touch(r)) continue;
    const [a0, a1] = side(r);
    if (Math.min(a1, hi) - Math.max(a0, lo) < 0.01) continue;
    const cuts = [a0, ...[lo, hi].filter((c) => c > a0 + 0.04 && c < a1 - 0.04), a1];
    if (cuts.length === 2) { moving.push(r.id); continue; }
    // split: the original keeps the biggest piece (its id, name, the walls set on it)
    const parts = []; for (let k = 0; k < cuts.length - 1; k++) parts.push([cuts[k], cuts[k + 1]]);
    const keep = parts.reduce((m, q) => (q[1] - q[0] > m[1] - m[0] ? q : m), parts[0]);
    const sp = spaceOf(r), orig = Object.assign({}, r);
    const pieceOf = new Map();
    for (const q of parts) {
      const P = q === keep ? r : Object.assign({}, orig, { id: fresh(r.id), space: sp, name: "" });
      if (axis === "x") { P.y = +q[0].toFixed(4); P.h = +(q[1] - q[0]).toFixed(4); } else { P.x = +q[0].toFixed(4); P.w = +(q[1] - q[0]).toFixed(4); }
      if (P !== r) { v.rooms.push(P); delete P.pts; }
      pieceOf.set(q, P);
      if (q[0] >= lo - 0.01 && q[1] <= hi + 0.01) moving.push(P.id);
    }
    if (r.space == null && [...pieceOf.values()].some((P) => P !== r)) { /* the pieces share the original's space (its id) */ }
    // the walls set on the room's own faces go with each piece; doors and windows to the piece they are on
    for (const P of pieceOf.values()) {
      if (P === r) continue;
      for (const f of ["n", "e", "s", "w"]) if (v.walls && v.walls[r.id + ":" + f]) v.walls[P.id + ":" + f] = JSON.parse(JSON.stringify(v.walls[r.id + ":" + f]));
    }
    const along = (o) => (axis === "x" ? o.side === "e" || o.side === "w" : o.side === "n" || o.side === "s");
    for (const o of [...(v.doors || []), ...(v.windows || [])]) {
      if (o.room !== r.id || o.edge != null) continue;
      const base = axis === "x" ? n(orig.y) : n(orig.x);
      if (along(o)) {
        const mid = base + n(o.at) + n(o.w || 0.8) / 2;
        const q = parts.find((pp) => mid >= pp[0] - 1e-6 && mid <= pp[1] + 1e-6) || keep, P = pieceOf.get(q);
        o.room = P.id; o.at = +(n(o.at) - (q[0] - base)).toFixed(4);
      } else {
        // a door on an end face: the end piece
        const endLo = axis === "x" ? o.side === "n" : o.side === "w";
        const q = endLo ? parts[0] : parts[parts.length - 1]; o.room = pieceOf.get(q).id;
      }
    }
  }
  // the moved wall itself: only the rooms on the span (the original rooms' pieces there), nothing grows along the line
  const step = exact ? Math.round(d * 2000) / 2000 : Math.round(d * 20) / 20;
  if (!step) return u;
  const mv = new Set(moving), started = new Set();
  for (const r of v.rooms) {
    if (!mv.has(r.id)) continue;
    if (axis === "x") { if (on(r.x, at)) { r.x += step; r.w -= step; started.add(r.id); } else if (on(r.x + r.w, at)) r.w += step; }
    else { if (on(r.y, at)) { r.y += step; r.h -= step; started.add(r.id); } else if (on(r.y + r.h, at)) r.h += step; }
  }
  for (const x of v.extras || []) {
    const [p0, p1] = axis === "x" ? [n(x.y), n(x.y) + n(x.h)] : [n(x.x), n(x.x) + n(x.w)];
    if (Math.min(p1, hi) - Math.max(p0, lo) < 0.01) continue;
    if (axis === "x" && on(n(x.x), at)) x.x = +(n(x.x) + step).toFixed(4);
    if (axis === "y" && on(n(x.y), at)) x.y = +(n(x.y) + step).toFixed(4);
  }
  if (v.rooms.some((r) => mv.has(r.id) && (axis === "x" ? r.w : r.h) < 0.5)) return u;
  const rm = new Map(v.rooms.map((r) => [r.id, r]));
  for (const o of [...(v.doors || []), ...(v.windows || [])]) {
    if (!started.has(o.room) || o.edge != null) continue;
    const r = rm.get(o.room), al = axis === "x" ? o.side === "n" || o.side === "s" : o.side === "e" || o.side === "w";
    if (!al) continue;
    const len = axis === "x" ? r.w : r.h, w = n(o.w || 0.8);
    o.at = +Math.max(0, Math.min(Math.max(0, len - w), n(o.at) - step)).toFixed(3);
  }
  for (const r of v.rooms) for (const k of ["x", "y", "w", "h"]) r[k] = +(+r[k]).toFixed(4);
  return mergePieces(v);
}
/* pieces of one space, of one kind, that make a rectangle together: one room again (doors and windows kept where they are) */
export function mergePieces(v) {
  const eq = (p, q) => Math.abs(p - q) < 0.005;
  for (let again = true; again;) {
    again = false;
    for (const A of v.rooms) for (const B of v.rooms) {
      if (A === B || spaceOf(A) !== spaceOf(B) || A.kind !== B.kind || A.pts || B.pts) continue;
      if (!(B.space && B.id !== spaceOf(B)) && !(A.space && A.id !== spaceOf(A))) continue;
      let R = null, ax = null;
      if (eq(A.y, B.y) && eq(A.h, B.h) && eq(A.x + A.w, B.x)) { R = { x: A.x, y: A.y, w: +(A.w + B.w).toFixed(4), h: A.h }; ax = "x"; }
      else if (eq(A.x, B.x) && eq(A.w, B.w) && eq(A.y + A.h, B.y)) { R = { x: A.x, y: A.y, w: A.w, h: +(A.h + B.h).toFixed(4) }; ax = "y"; }
      if (!R) continue;
      // the one kept: the space's own room (its id), else A
      const keep = B.id === spaceOf(B) && !(A.id === spaceOf(A)) ? B : A, gone = keep === A ? B : A;
      const dx = n(gone.x) - R.x, dy = n(gone.y) - R.y, dkx = n(keep.x) - R.x, dky = n(keep.y) - R.y;
      for (const o of [...(v.doors || []), ...(v.windows || [])]) {
        if (o.edge != null) continue;
        const sh = (o.side === "n" || o.side === "s") ? (o.room === gone.id ? dx : o.room === keep.id ? dkx : 0) : (o.room === gone.id ? dy : o.room === keep.id ? dky : 0);
        if (o.room === gone.id || o.room === keep.id) { o.at = +(n(o.at) + sh).toFixed(4); o.room = keep.id; }
      }
      if (v.walls) for (const f of ["n", "e", "s", "w"]) delete v.walls[gone.id + ":" + f];
      Object.assign(keep, R);
      if (keep.space === keep.id) delete keep.space;
      v.rooms = v.rooms.filter((r) => r !== gone);
      if (!v.rooms.some((r) => r !== keep && spaceOf(r) === spaceOf(keep)) && keep.space && keep.space !== keep.id && !v.rooms.some((r) => r.id === keep.space)) delete keep.space;
      void ax; again = true; break;
    }
  }
  return v;
}

/* scale a plan so that its saleable area is `ft2` (for the templates) */
export function scaleTo(u, ft2) {
  let lo = 0.6, hi = 1.6;
  const at = (k) => {
    const v = JSON.parse(JSON.stringify(u));
    const sx = (x) => Math.round(x * k * 20) / 20;
    v.rooms = u.rooms.map((r) => (isPoly(r) ? setPts({ ...r }, r.pts.map(([x, y]) => [sx(x), sx(y)])) : { ...r, x: sx(r.x), y: sx(r.y), w: +(sx(r.x + r.w) - sx(r.x)).toFixed(3), h: +(sx(r.y + r.h) - sx(r.y)).toFixed(3) }));
    v.extras = (u.extras || []).map((e) => ({ ...e, x: sx(e.x), y: sx(e.y) }));
    if (u.zones) v.zones = u.zones.map((z) => ({ ...z, x: sx(z.x), y: sx(z.y), w: +(sx(z.x + z.w) - sx(z.x)).toFixed(3), h: +(sx(z.y + z.h) - sx(z.y)).toFixed(3) }));
    return v;
  };
  for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (figures(at(m)).saleableFt < ft2) lo = m; else hi = m; }
  return at((lo + hi) / 2);
}

/* a combined bay (BAL / UP / ACP in one outline) as its parts, each a
   rectangle along the bay's long side, the splay on the last part */
export function expandBays(extras) {
  const out = [];
  for (const e of extras || []) {
    if (e.kind !== "bay") { out.push(e); continue; }
    const vert = n(e.h) >= n(e.w);
    let at = 0;
    const parts = e.parts || [];
    parts.forEach((p, i) => {
      const L = n(p.len);
      const r = vert ? { x: n(e.x), y: n(e.y) + at, w: n(e.w), h: L } : { x: n(e.x) + at, y: n(e.y), w: L, h: n(e.h) };
      out.push(Object.assign({ kind: p.kind, dfs: !!p.dfs, splay: i === parts.length - 1 ? n(e.splay) : 0, bay: true }, r));
      at += L;
    });
  }
  return out;
}

/* split a room in two with a new partition: axis "x" a vertical wall at x = at
   from the room's left, "y" a horizontal one */
export function splitRoom(u, id, axis, at) {
  const v = JSON.parse(JSON.stringify(u)), i = v.rooms.findIndex((r) => r.id === id);
  if (i < 0) return u;
  const r = v.rooms[i], a = Math.round(at * 20) / 20;
  const span = axis === "x" ? r.w : r.h;
  if (a < 0.5 || a > span - 0.5) return u;
  const id2 = id + "s" + Date.now().toString(36).slice(-3);
  const r2 = Object.assign({}, r, { id: id2, name: (r.name || "") + " 2" });
  if (axis === "x") { r2.x = +(r.x + a).toFixed(3); r2.w = +(r.w - a).toFixed(3); r.w = a; }
  else { r2.y = +(r.y + a).toFixed(3); r2.h = +(r.h - a).toFixed(3); r.h = a; }
  v.rooms.splice(i + 1, 0, r2);
  return v;
}
/* join two rooms that together make a rectangle (the wall between goes) */
export function joinRooms(u, a, b) {
  const v = JSON.parse(JSON.stringify(u)), A = v.rooms.find((r) => r.id === a), B = v.rooms.find((r) => r.id === b);
  if (!A || !B) return null;
  const eq = (p, q) => Math.abs(p - q) < 0.01;
  let R = null;
  if (eq(A.y, B.y) && eq(A.h, B.h) && (eq(A.x + A.w, B.x) || eq(B.x + B.w, A.x))) R = { x: Math.min(A.x, B.x), y: A.y, w: A.w + B.w, h: A.h };
  if (eq(A.x, B.x) && eq(A.w, B.w) && (eq(A.y + A.h, B.y) || eq(B.y + B.h, A.y))) R = { x: A.x, y: Math.min(A.y, B.y), w: A.w, h: A.h + B.h };
  if (!R) return null;
  Object.assign(A, R);
  v.rooms = v.rooms.filter((r) => r.id !== b);
  for (const d of v.doors || []) if (d.room === b) d.room = a;
  for (const w of v.windows || []) if (w.room === b) w.room = a;
  return v;
}

/* add a room: a rectangle {x, y, w, h} on the 50 mm grid; null when it
   overlaps a room already there or is under 0.6 m either way */
export function addRoom(u, rect, kind = "BR", name) {
  const q = (a) => Math.round(a * 20) / 20;
  const R = { x: q(rect.x), y: q(rect.y), w: q(rect.w), h: q(rect.h) };
  if (R.w < 0.6 || R.h < 0.6) return null;
  for (const r of u.rooms || []) {
    const ox = Math.min(R.x + R.w, n(r.x) + n(r.w)) - Math.max(R.x, n(r.x));
    const oy = Math.min(R.y + R.h, n(r.y) + n(r.h)) - Math.max(R.y, n(r.y));
    if (ox > 0.01 && oy > 0.01) return null;
  }
  const v = JSON.parse(JSON.stringify(u));
  let i = 1; const ids = new Set(v.rooms.map((r) => r.id));
  while (ids.has("n" + i)) i++;
  v.rooms.push(Object.assign({ id: "n" + i, kind, name: name || (KINDS[kind] || {}).label || kind }, R));
  return v;
}

/* the unit mirrored left to right (a handed unit: the same layout, flipped) */
export function mirrorUnit(u) {
  const v = JSON.parse(JSON.stringify(u));
  const xs = [...(v.rooms || []).flatMap((r) => [n(r.x), n(r.x) + n(r.w)]), ...(v.extras || []).flatMap((e) => [n(e.x), n(e.x) + n(e.w)])];
  const S = Math.min(...xs) + Math.max(...xs), fx = (o) => { o.x = +(S - n(o.x) - n(o.w)).toFixed(3); };
  // a polygon room: its points flipped and their order reversed (edge i becomes edge N - 2 - i, run the other way)
  const PN = new Map();
  for (const r of v.rooms || []) if (isPoly(r)) { PN.set(r.id, { N: r.pts.length, lens: r.pts.map((_, i) => edgeOf(r, i).len) }); r.pts = r.pts.map(([x, y]) => [r4(S - x), y]).reverse(); }
  for (const o of [...(v.doors || []), ...(v.windows || [])]) {
    const pn = PN.get(o.room); if (!pn || o.edge == null) continue;
    const L = pn.lens[o.edge] || 0, k = ((pn.N - 2 - o.edge) % pn.N + pn.N) % pn.N;
    o.edge = k; o.at = r4(L - n(o.at) - n(o.w || 0.8)); o._pm = 1;
  }
  if (v.walls) {
    const w2 = {};
    for (const [k, o] of Object.entries(v.walls)) {
      const c = k.lastIndexOf(":e"), id = c > 0 ? k.slice(0, c) : null, pn = id && PN.get(id), i = pn ? Number(k.slice(c + 2)) : NaN;
      if (pn && Number.isInteger(i)) w2[id + ":e" + (((pn.N - 2 - i) % pn.N) + pn.N) % pn.N] = o; else w2[k] = o;
    }
    v.walls = w2;
  }
  const ew = { e: "w", w: "e", n: "n", s: "s" };
  const rooms = new Map((v.rooms || []).map((r) => [r.id, r]));
  for (const o of [...(v.doors || []), ...(v.windows || [])]) {
    const r = rooms.get(o.room); if (!r) continue;
    if (o._pm) { delete o._pm; if ("hinge" in o || o.swing) o.hinge = o.hinge === "end" ? "start" : "end"; continue; }
    if (o.side === "n" || o.side === "s") o.at = +(n(r.w) - n(o.at) - n(o.w || 0.8)).toFixed(3);
    else o.side = ew[o.side];
    if ("hinge" in o || o.swing) o.hinge = o.hinge === "end" ? "start" : "end";
  }
  for (const r of v.rooms || []) fx(r);
  for (const e of v.extras || []) { fx(e); if (e.splay) e.splayL = !e.splayL; }
  for (const x of v.fixtures || []) { fx(x); if (x.rot === 90) x.rot = 270; else if (x.rot === 270) x.rot = 90; }
  for (const z of v.zones || []) fx(z);
  v.partySides = (v.partySides || []).map((s) => ew[s]);
  if (v.facade) v.facade = ew[v.facade];
  if (v.walls) {
    const w2 = {};
    for (const [k, o] of Object.entries(v.walls)) { const m = /^(.*):([nsew])$/.exec(k); w2[m ? m[1] + ":" + ew[m[2]] : k] = o; }
    v.walls = w2;
  }
  v.name = /\(mirrored\)$/.test(v.name || "") ? v.name.replace(/ \(mirrored\)$/, "") : (v.name || "Unit") + " (mirrored)";
  return v;
}

/* the fittings a room of each kind gets at first: bath / shower, WC, basin;
   kitchen counter with sink and hob; [{kind, x, y, w, h, rot}] */
export function genFixtures(u) {
  const out = [];
  for (const r of u.rooms || []) {
    if (isPoly(r)) continue;
    const x = n(r.x), y = n(r.y), w = n(r.w), h = n(r.h), long = w >= h;
    if (r.kind === "BATH" || r.kind === "ENS") {
      if (Math.max(w, h) >= 2.0) out.push(long ? { kind: "bath", x: x + 0.1, y: y + 0.1, w: 1.5, h: 0.7, rot: 0 } : { kind: "bath", x: x + 0.1, y: y + 0.1, w: 0.7, h: 1.5, rot: 0 });
      else out.push({ kind: "shower", x: x + 0.1, y: y + 0.1, w: 0.9, h: 0.9, rot: 0 });
      out.push({ kind: "wc", x: x + w - 0.55, y: y + h - 0.75, w: 0.4, h: 0.65, rot: 180 });   // its cistern on the far wall, facing into the room
      out.push({ kind: "basin", x: x + w - 0.6, y: y + 0.1, w: 0.5, h: 0.4, rot: 0 });
    }
    if (r.kind === "OKIT" || r.kind === "KIT")
      out.push(long ? { kind: "counter", x: x + 0.05, y: y + 0.05, w: Math.max(1, w - 0.1), h: 0.6, rot: 0 } : { kind: "counter", x: x + 0.05, y: y + 0.05, w: 0.6, h: Math.max(1, h - 0.1), rot: 0 });
    // furniture, for the sales-plan look: a bed and wardrobe in a bedroom, a sofa and dining set in the living room
    if ((r.kind === "MBR" || r.kind === "BR") && w >= 1.8 && h >= 1.8) {
      const bw = r.kind === "MBR" ? 1.5 : 0.9, bl = 1.9;
      if (long) { out.push({ kind: "bed", x: x + 0.1, y: y + Math.max(0.1, (h - bw) / 2), w: bl, h: bw, rot: 270 }); if (w - bl > 0.8) out.push({ kind: "wardrobe", x: x + w - 0.65, y: y + 0.1, w: 0.6, h: Math.min(1.5, h - 0.2), rot: 90 }); }
      else { out.push({ kind: "bed", x: x + Math.max(0.1, (w - bw) / 2), y: y + 0.1, w: bw, h: bl, rot: 0 }); if (h - bl > 0.8) out.push({ kind: "wardrobe", x: x + 0.1, y: y + h - 0.65, w: Math.min(1.5, w - 0.2), h: 0.6, rot: 0 }); }
    }
    if (r.kind === "LD" && !r.space && w >= 2.2 && h >= 2.2) {
      if (long) { out.push({ kind: "sofa", x: x + 0.15, y: y + h - 0.95, w: Math.min(2.0, w * 0.5), h: 0.85, rot: 180 }); out.push({ kind: "dining", x: x + w - 1.45, y: y + 0.35, w: 1.2, h: 0.8, rot: 0 }); }
      else { out.push({ kind: "sofa", x: x + w - 0.95, y: y + h - 2.15, w: 0.85, h: Math.min(2.0, h * 0.45), rot: 90 }); out.push({ kind: "dining", x: x + 0.3, y: y + 0.4, w: 0.8, h: 1.2, rot: 90 }); }
    }
  }
  // an open kitchen drawn as a zone: its counter with sink and hob along its longer side
  for (const z of u.zones || []) {
    if (z.kind !== "OKIT" && z.kind !== "KIT") continue;
    const x = n(z.x), y = n(z.y), w = n(z.w), h = n(z.h);
    out.push(w >= h ? { kind: "counter", x: x + 0.05, y: y + 0.05, w: Math.max(1, w - 0.1), h: 0.6, rot: 0 } : { kind: "counter", x: x + 0.05, y: y + 0.05, w: 0.6, h: Math.max(1, h - 0.1), rot: 0 });
  }
  return out;
}
/* rotate a fitting 90° about its centre */
/* a rectangle {x, y, w, h} turned about a point by 90° steps (k quarter turns, anticlockwise on the plan, whose y runs down):
   its corners turned, its box again - its area kept */
export function rotRect(r, c, k) {
  const q = ((Math.round(n(k)) % 4) + 4) % 4; if (!q) return Object.assign({}, r);
  const t = (p) => { let x = p[0] - c[0], y = p[1] - c[1]; for (let i = 0; i < q; i++) [x, y] = [y, -x]; return [c[0] + x, c[1] + y]; };
  const P = [[n(r.x), n(r.y)], [n(r.x) + n(r.w), n(r.y)], [n(r.x) + n(r.w), n(r.y) + n(r.h)], [n(r.x), n(r.y) + n(r.h)]].map(t);
  const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys);
  return Object.assign({}, r, { x: +x0.toFixed(4), y: +y0.toFixed(4), w: +(Math.max(...xs) - x0).toFixed(4), h: +(Math.max(...ys) - y0).toFixed(4) });
}
/* a balcony / UP / A/C platform turned about a point (k quarter turns) */
export function rotateExtra(e, c, k) { const r = rotRect(e, c, k); if (r.splay && ((Math.round(n(k)) % 2) + 2) % 2) delete r.splay; return r; }
/* a fitting turned about a point (k quarter turns anticlockwise): its box turned, its symbol with it */
export function rotateFixtureAbout(f, c, k) { const q = ((Math.round(n(k)) % 4) + 4) % 4, r = rotRect(f, c, q); return Object.assign(r, { rot: ((n(f.rot) - 90 * q) % 360 + 360) % 360 }); }
export function rotateFixture(f) {
  const cx = n(f.x) + n(f.w) / 2, cy = n(f.y) + n(f.h) / 2;
  return Object.assign({}, f, { w: n(f.h), h: n(f.w), x: +(cx - n(f.h) / 2).toFixed(3), y: +(cy - n(f.w) / 2).toFixed(3), rot: ((n(f.rot) + 90) % 360) });
}
/* windows on each habitable room's façade wall, at first */
export function genWindows(u) {
  const E = edges(u), out = [];
  for (const r of u.rooms || []) {
    const k = KINDS[r.kind]; if (!k || !k.hab) continue;
    const e = E.find((q) => q.kind === "ext" && q.a === r.id && q.face === (u.facade || "s")) || E.find((q) => q.kind === "ext" && q.a === r.id && q.len >= 1.2 && !(u.partySides || []).includes(q.face));
    if (!e) continue;
    const side = { n: "n", s: "s", e: "e", w: "w" }[e.face], L = side === "n" || side === "s" ? n(r.w) : n(r.h);
    const ww = Math.min(1.8, Math.max(0.6, e.len - 0.6));
    const start = side === "n" || side === "s" ? Math.min(e.x1, e.x2) - n(r.x) : Math.min(e.y1, e.y2) - n(r.y);
    out.push({ room: r.id, side, at: +Math.max(0, Math.min(L - ww, start + (e.len - ww) / 2)).toFixed(2), w: +ww.toFixed(2) });
  }
  return out;
}

/* an external wall's thickness: its own, else its façade's, else the unit's */
export function extWallT(u, e) {
  if (e.t != null) return e.t;
  const f = ((u.walls || {})[e.key] || {}).f || u.facadeType || "rc";
  return FACADES[f] && FACADES[f].t != null ? FACADES[f].t : n(u.wall, 0.15);
}
/* the balcony, UP and A/C platform from the external wall's outer face, not its centre line: those made before moved out by
   half the wall, once (u.xFace); their areas as they were */
const rr3 = (x) => Math.round(x * 1000) / 1000;
export function extrasToFace(u) {
  if (u.xFace) return false;
  const E = edges(u).filter((e) => (e.kind === "ext" || e.kind === "party") && !e.angled);
  let moved = false;
  for (const x of u.extras || []) {
    const X0 = n(x.x), Y0 = n(x.y), X1 = X0 + n(x.w), Y1 = Y0 + n(x.h);
    for (const e of E) {
      const t = e.kind === "ext" ? extWallT(u, e) : n(u.party, 0.15), v = e.x1 === e.x2;
      const lo = v ? e.y1 : e.x1, hi = v ? e.y2 : e.x2, a = v ? Y0 : X0, b = v ? Y1 : X1;
      if (Math.min(hi, b) - Math.max(lo, a) < 0.05) continue;
      // its inner edge on the wall's centre line, or off it by up to a wall (a template drawn for a thicker wall): onto the outer face
      const near = (d) => d > -EPS && d < Math.max(t, 0.2) + EPS;
      if (v && e.face === "e" && near(X0 - e.x1)) { x.x = rr3(e.x1 + t / 2); moved = true; break; }
      if (v && e.face === "w" && near(e.x1 - X1)) { x.x = rr3(e.x1 - t / 2 - n(x.w)); moved = true; break; }
      if (!v && e.face === "s" && near(Y0 - e.y1)) { x.y = rr3(e.y1 + t / 2); moved = true; break; }
      if (!v && e.face === "n" && near(e.y1 - Y1)) { x.y = rr3(e.y1 - t / 2 - n(x.h)); moved = true; break; }
    }
  }
  u.xFace = 1;
  return moved;
}

/* a wall's thickness, as the plan draws it */
export const tOfU = (u, e) => { const wall = +(u.wall ?? 0.15), pt = +(u.part ?? 0.075), party = +(u.party ?? 0.15); return e.t != null ? e.t : e.kind === "ext" ? (FACADES[e.facade] && FACADES[e.facade].t != null ? FACADES[e.facade].t : wall) : e.kind === "party" ? party : pt; };
/* where a door on a room's side may stand flush with a wall meeting that side (the room's own corners, a partition
   on either side of it): its start just past a wall's face, or its end just short of one -> the "at" values (from the
   room's edge line), each {at, end: "start" | "end"} */
export function doorStops(u, d, nib) {
  const r = (u.rooms || []).find((q) => q.id === d.room); if (!r) return [];
  const f = figures(u), w = +d.w || 0.8, nb = nib != null ? nib : +(u.doorNib || 0), out = [];
  if (d.edge != null && isPoly(r)) {
    // the walls meeting the edge (an end on its line, across it): each face's place along the edge, through its angle
    const E = edgeOf(r, d.edge);
    for (const e of f.edges) {
      for (const [P, Q] of [[[e.x1, e.y1], [e.x2, e.y2]], [[e.x2, e.y2], [e.x1, e.y1]]]) {
        const off = (P[0] - E.p[0]) * E.nrm[0] + (P[1] - E.p[1]) * E.nrm[1]; if (Math.abs(off) > 1e-3) continue;
        const s = (P[0] - E.p[0]) * E.d[0] + (P[1] - E.p[1]) * E.d[1]; if (s < -1e-3 || s > E.len + 1e-3) continue;
        const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]) || 1, sn = Math.abs(((Q[0] - P[0]) * E.nrm[0] + (Q[1] - P[1]) * E.nrm[1]) / L);
        if (sn < 0.3) continue;                            // along the edge: not across it
        const half = tOfU(u, e) / 2 / sn;
        out.push({ at: +(s + half + nb).toFixed(3), end: "start" }, { at: +(s - half - nb - w).toFixed(3), end: "end" });
      }
    }
    return out.filter((q) => q.at >= -1e-6 && q.at <= E.len - w + 1e-6);
  }
  const horiz = d.side === "n" || d.side === "s", line = d.side === "n" ? r.y : d.side === "s" ? r.y + r.h : d.side === "w" ? r.x : r.x + r.w;
  const s0 = horiz ? r.x : r.y, L = horiz ? r.w : r.h;
  for (const e of f.edges) {
    const v = Math.abs(e.x1 - e.x2) < 1e-6;
    if (v !== horiz) continue;                         // a wall square to the side
    const p = horiz ? e.x1 : e.y1, a = horiz ? Math.min(e.y1, e.y2) : Math.min(e.x1, e.x2), b = horiz ? Math.max(e.y1, e.y2) : Math.max(e.x1, e.x2);
    if (p < s0 - 1e-6 || p > s0 + L + 1e-6 || line < a - 1e-6 || line > b + 1e-6) continue;
    const t = tOfU(u, e), rel = p - s0;
    out.push({ at: +(rel + t / 2 + nb).toFixed(3), end: "start" }, { at: +(rel - t / 2 - nb - w).toFixed(3), end: "end" });
  }
  return out.filter((q) => q.at >= -1e-6 && q.at <= L - w + 1e-6);
}
/* a door's place along its side snapped to a wall's face near it (within tol), else null */
export function snapDoorAt(u, d, at, tol = 0.15) {
  let best = null;
  for (const q of doorStops(u, d)) if (Math.abs(q.at - at) <= tol && (!best || Math.abs(q.at - at) < Math.abs(best.at - at))) best = q;
  return best ? best.at : null;
}

/* ---------- polygon rooms ----------
   a room may be a polygon: pts [[x, y], ...] in plan metres, in the rectangle's order (y down: positive shoelace area,
   the outward normal of an edge p -> q is (dy, -dx)); x, y, w, h stay its bounding box. A room without pts is the
   rectangle it always was. A door or window on a polygon room is {room, edge: i, at, w}: at metres from the edge's
   start (pts[i]) towards pts[i + 1]. */
export const isPoly = (r) => !!(r && Array.isArray(r.pts) && r.pts.length >= 3);
export const hasPoly = (u) => !!(u && (u.rooms || []).some(isPoly));
export function ptsOf(r) {
  if (isPoly(r)) return r.pts.map(([x, y]) => [n(x), n(y)]);
  const x = n(r.x), y = n(r.y), w = n(r.w), h = n(r.h);
  return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
}
export function polyArea(p) { let s = 0; for (let k = 0; k < p.length; k++) { const a = p[k], b = p[(k + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }
export function polyCentroid(p) {
  let a = 0, cx = 0, cy = 0;
  for (let k = 0; k < p.length; k++) { const P = p[k], Q = p[(k + 1) % p.length], c = P[0] * Q[1] - Q[0] * P[1]; a += c; cx += (P[0] + Q[0]) * c; cy += (P[1] + Q[1]) * c; }
  if (Math.abs(a) < 1e-12) return [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
  return [cx / (3 * a), cy / (3 * a)];
}
export const roomArea = (r) => (isPoly(r) ? Math.abs(polyArea(ptsOf(r))) : n(r.w) * n(r.h));
/* the least width across a room: the narrowest of its hull's widths (each hull edge to its farthest point) */
export function minWidth(p) {
  const H = hull(p); if (H.length < 3) return 0;
  let best = Infinity;
  for (let k = 0; k < H.length; k++) {
    const a = H[k], b = H[(k + 1) % H.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-9) continue;
    let far = 0; for (const q of H) far = Math.max(far, Math.abs((q[0] - a[0]) * (b[1] - a[1]) - (q[1] - a[1]) * (b[0] - a[0])) / L);
    best = Math.min(best, far);
  }
  return isFinite(best) ? best : 0;
}
function hull(p) {
  const P = p.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (P.length < 3) return P;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const q of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of P.slice().reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
const r4 = (v) => +(+v).toFixed(4);
/* a room's polygon set: tidied (no repeated or straight-on points), turned to the rectangle's order, its box kept */
export function setPts(r, pts0) {
  let p = pts0.map(([x, y]) => [r4(x), r4(y)]).filter((q, k, a) => k === 0 || Math.hypot(q[0] - a[k - 1][0], q[1] - a[k - 1][1]) > 1e-4);
  if (p.length > 1 && Math.hypot(p[0][0] - p[p.length - 1][0], p[0][1] - p[p.length - 1][1]) < 1e-4) p.pop();
  if (polyArea(p) < 0) p.reverse();
  r.pts = p;
  const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
  r.x = r4(Math.min(...xs)); r.y = r4(Math.min(...ys)); r.w = r4(Math.max(...xs) - r.x); r.h = r4(Math.max(...ys) - r.y);
  return r;
}
/* edge i of a room: {p, q, len, d (along), nrm (outward)} */
export function edgeOf(r, i) {
  const P = ptsOf(r), k = ((i % P.length) + P.length) % P.length, p = P[k], q = P[(k + 1) % P.length];
  const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-9, d = [(q[0] - p[0]) / len, (q[1] - p[1]) / len];
  return { p, q, len, d, nrm: [d[1], -d[0]], i: k };
}
/* a door or window's two ends in plan metres and the normal into its room: [a, b, inward] */
export function openSeg(r, o, w0) {
  const at = n(o.at), w = n(o.w, w0 || 0.8);
  if (o.edge != null && isPoly(r)) { const E = edgeOf(r, o.edge); return [[E.p[0] + E.d[0] * at, E.p[1] + E.d[1] * at], [E.p[0] + E.d[0] * (at + w), E.p[1] + E.d[1] * (at + w)], [-E.nrm[0], -E.nrm[1]]]; }
  const side = o.side;
  if (side === "n") return [[r.x + at, r.y], [r.x + at + w, r.y], [0, 1]];
  if (side === "s") return [[r.x + at, r.y + r.h], [r.x + at + w, r.y + r.h], [0, -1]];
  if (side === "w") return [[r.x, r.y + at], [r.x, r.y + at + w], [1, 0]];
  return [[r.x + r.w, r.y + at], [r.x + r.w, r.y + at + w], [-1, 0]];
}
/* a rectangle room made a polygon: its doors and windows put on its edges (n 0, e 1, s 2, w 3; s and w run backwards) */
export function toPoly(u, rid) {
  const r = (u.rooms || []).find((q) => q.id === rid); if (!r || isPoly(r)) return u;
  const w = n(r.w), h = n(r.h);
  for (const o of [...(u.doors || []), ...(u.windows || [])]) {
    if (o.room !== rid || o.edge != null) continue;
    const ow = n(o.w, 0.8), at = n(o.at);
    if (o.side === "n") { o.edge = 0; o.at = r4(at); }
    else if (o.side === "e") { o.edge = 1; o.at = r4(at); }
    else if (o.side === "s") { o.edge = 2; o.at = r4(w - at - ow); flipHinge(o); }
    else if (o.side === "w") { o.edge = 3; o.at = r4(h - at - ow); flipHinge(o); }
    delete o.side;
  }
  const W = u.walls || {};
  const map = { n: 0, e: 1, s: 2, w: 3 };
  for (const k of Object.keys(W)) { const m = /^(.*):([nsew])$/.exec(k); if (m && m[1] === rid) { W[rid + ":e" + map[m[2]]] = W[k]; } }
  setPts(r, ptsOf(r));
  return u;
}
function flipHinge(o) { if ("hinge" in o || o.swing) o.hinge = o.hinge === "end" ? "start" : "end"; }
const near2 = (a, b, tol = 1e-3) => Math.abs(a[0] - b[0]) < tol && Math.abs(a[1] - b[1]) < tol;
/* every room's corners at point P (within 1 mm) moved to Q - so the rooms meeting there still meet. A rectangle room
   whose corner moves becomes a polygon unless it stays a rectangle. -> a new unit, or null when a room would fold */
export function moveVertex(u, P, Q) { return moveVertices(u, [[P, Q]]); }
export function moveVertices(u, moves) {
  const v = JSON.parse(JSON.stringify(u));
  for (const r of v.rooms || []) {
    const pts = ptsOf(r);
    let hit = false;
    const out = pts.map((q) => { const m = moves.find(([P]) => near2(q, P)); if (m) { hit = true; return [m[1][0], m[1][1]]; } return q; });
    if (!hit) continue;
    if (polyArea(out) <= 0.05 || selfCrosses(out)) return null;
    const rect = out.length === 4 && !isPoly(r) && isAxisRect(out);
    if (rect) { const xs = out.map((q) => q[0]), ys = out.map((q) => q[1]); const x0 = Math.min(...xs), y0 = Math.min(...ys); shiftRectOpenings(v, r, x0, y0); r.x = r4(x0); r.y = r4(y0); r.w = r4(Math.max(...xs) - x0); r.h = r4(Math.max(...ys) - y0); continue; }
    if (!isPoly(r)) toPoly(v, r.id);
    // keep the order of the points (the edges' numbers: the doors on them)
    r.pts = out.map(([x, y]) => [r4(x), r4(y)]);
    const xs = r.pts.map((q) => q[0]), ys = r.pts.map((q) => q[1]);
    r.x = r4(Math.min(...xs)); r.y = r4(Math.min(...ys)); r.w = r4(Math.max(...xs) - r.x); r.h = r4(Math.max(...ys) - r.y);
  }
  return v;
}
function isAxisRect(p) {
  const xs = [...new Set(p.map((q) => r4(q[0])))], ys = [...new Set(p.map((q) => r4(q[1])))];
  return xs.length === 2 && ys.length === 2 && p.every((q, k) => { const a = p[(k + 1) % 4]; return Math.abs(a[0] - q[0]) < 1e-6 || Math.abs(a[1] - q[1]) < 1e-6; });
}
/* a rectangle's start corner moved: its doors and windows on the sides along that way keep their place in plan */
function shiftRectOpenings(v, r, x0, y0) {
  const dx = x0 - n(r.x), dy = y0 - n(r.y);
  for (const o of [...(v.doors || []), ...(v.windows || [])]) {
    if (o.room !== r.id || o.edge != null) continue;
    if ((o.side === "n" || o.side === "s") && dx) o.at = r4(Math.max(0, n(o.at) - dx));
    if ((o.side === "e" || o.side === "w") && dy) o.at = r4(Math.max(0, n(o.at) - dy));
  }
}
export function selfCrosses(p) {
  const N = p.length, X = (a, b, c, d) => { const o = (P, Q, R) => (Q[0] - P[0]) * (R[1] - P[1]) - (Q[1] - P[1]) * (R[0] - P[0]); const d1 = o(a, b, c), d2 = o(a, b, d), d3 = o(c, d, a), d4 = o(c, d, b); return d1 * d2 < -1e-12 && d3 * d4 < -1e-12; };
  for (let i = 0; i < N; i++) for (let j = i + 2; j < N; j++) { if (i === 0 && j === N - 1) continue; if (X(p[i], p[(i + 1) % N], p[j], p[(j + 1) % N])) return true; }
  return false;
}
/* a corner added on edge i of room rid at point P (on it): on the room, and on the room across that edge (its edge there
   too), so the two still meet when the corner moves; the doors on the edges after it renumbered */
export function insertVertex(u, rid, i, P) {
  let v = JSON.parse(JSON.stringify(u));
  const r = v.rooms.find((q) => q.id === rid); if (!r) return u;
  const add = (room, k) => {
    if (!isPoly(room)) toPoly(v, room.id);
    const E = edgeOf(room, k), s = (P[0] - E.p[0]) * E.d[0] + (P[1] - E.p[1]) * E.d[1];
    if (s < 0.05 || s > E.len - 0.05) return false;
    room.pts.splice(E.i + 1, 0, [r4(P[0]), r4(P[1])]);
    for (const o of [...(v.doors || []), ...(v.windows || [])]) {
      if (o.room !== room.id || o.edge == null) continue;
      if (o.edge > E.i) o.edge++;
      else if (o.edge === E.i && n(o.at) >= s - 1e-6) { o.edge++; o.at = r4(n(o.at) - s); }
    }
    return true;
  };
  if (!add(r, i)) return u;
  // the room across: an edge through P running the other way
  for (const q of v.rooms) {
    if (q.id === rid) continue;
    const Q = ptsOf(q);
    for (let k = 0; k < Q.length; k++) {
      const a = Q[k], b = Q[(k + 1) % Q.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-6) continue;
      const cr = ((P[0] - a[0]) * (b[1] - a[1]) - (P[1] - a[1]) * (b[0] - a[0])) / L, t = ((P[0] - a[0]) * (b[0] - a[0]) + (P[1] - a[1]) * (b[1] - a[1])) / L;
      if (Math.abs(cr) < 1e-3 && t > 1e-3 && t < L - 1e-3) { add(q, k); break; }
    }
  }
  return v;
}
/* corner i of a room taken out (at least 3 left); the doors on its two edges onto the one edge */
export function removeVertex(u, rid, i) {
  const v = JSON.parse(JSON.stringify(u)), r = v.rooms.find((q) => q.id === rid); if (!r) return u;
  if (!isPoly(r)) toPoly(v, rid);
  const N = r.pts.length; if (N <= 3) return u;
  const k = ((i % N) + N) % N, prev = (k - 1 + N) % N, Lp = edgeOf(r, prev).len;
  const pts = r.pts.filter((_, j) => j !== k);
  if (polyArea(pts) <= 0.05 || selfCrosses(pts)) return u;
  for (const o of [...(v.doors || []), ...(v.windows || [])]) {
    if (o.room !== rid || o.edge == null) continue;
    if (o.edge === k) { o.edge = prev; o.at = r4(n(o.at) + Lp); }
    if (o.edge > k) o.edge--;
    if (k === 0 && o.edge === N - 1) o.edge = N - 2;
  }
  r.pts = pts;
  setBox(r);
  return v;
}
function setBox(r) { const xs = r.pts.map((q) => q[0]), ys = r.pts.map((q) => q[1]); r.x = r4(Math.min(...xs)); r.y = r4(Math.min(...ys)); r.w = r4(Math.max(...xs) - r.x); r.h = r4(Math.max(...ys) - r.y); }
/* edge i of a room moved out along its normal by d: its ends slide along the edges before and after it (they keep their
   angle), the rooms meeting at those corners with them */
export function moveEdge(u, rid, i, d, exact) {
  const r = (u.rooms || []).find((q) => q.id === rid); if (!r) return u;
  const step = exact ? Math.round(d * 2000) / 2000 : Math.round(d * 200) / 200; if (!step) return u;
  const P = ptsOf(r), N = P.length, k = ((i % N) + N) % N, E = edgeOf(r, k);
  const off = (p) => [p[0] + E.nrm[0] * step, p[1] + E.nrm[1] * step];
  const slide = (corner, other) => {   // where the moved line meets the line through corner and other
    const a = off(E.p), dir = E.d, b = corner, e2 = [other[0] - corner[0], other[1] - corner[1]];
    const den = dir[0] * e2[1] - dir[1] * e2[0];
    if (Math.abs(den) < 1e-9) return off(corner);
    const t = ((b[0] - a[0]) * e2[1] - (b[1] - a[1]) * e2[0]) / den;
    return [a[0] + dir[0] * t, a[1] + dir[1] * t];
  };
  const p0 = P[k], p1 = P[(k + 1) % N];
  const n0 = slide(p0, P[(k - 1 + N) % N]), n1 = slide(p1, P[(k + 2) % N]);
  // the other rooms' corners along the edge (a room beside part of it) move straight out with it
  const moves = [[p0, n0], [p1, n1]];
  for (const q of u.rooms || []) for (const c of ptsOf(q)) {
    const s2 = (c[0] - p0[0]) * E.d[0] + (c[1] - p0[1]) * E.d[1], o = (c[0] - p0[0]) * E.nrm[0] + (c[1] - p0[1]) * E.nrm[1];
    if (Math.abs(o) < 1e-3 && s2 > 1e-3 && s2 < E.len - 1e-3 && !moves.some(([A]) => near2(A, c))) moves.push([c, off(c)]);
  }
  return moveVertices(u, moves) || u;
}
/* edge i of a room to length L: its far end moved along it */
export function setEdgeLen(u, rid, i, L) {
  const r = (u.rooms || []).find((q) => q.id === rid); if (!r || !(L > 0.1)) return u;
  const E = edgeOf(r, i);
  return moveVertex(u, E.q, [E.p[0] + E.d[0] * L, E.p[1] + E.d[1] * L]) || u;
}
/* a polygon room drawn: added when it overlaps no room (by more than a sliver) */
export function addPolyRoom(u, pts, kind = "BR", name) {
  const v = JSON.parse(JSON.stringify(u)), R = setPts({}, pts);
  if (R.pts.length < 3 || polyArea(R.pts) < 0.36 || selfCrosses(R.pts)) return null;
  for (const r of v.rooms || []) if (overlapArea(ptsOf(r), R.pts) > 0.02) return null;
  let i = 1; const ids = new Set(v.rooms.map((r) => r.id)); while (ids.has("n" + i)) i++;
  v.rooms.push(Object.assign({ id: "n" + i, kind, name: name || (KINDS[kind] || {}).label || kind }, R));
  return v;
}
/* the area two polygons share: one clipped by the other's convex pieces (the clipper triangulated by its fan when convex,
   else by ear clipping) */
export function overlapArea(A, B) {
  let s = 0;
  for (const tri of convexParts(B)) { const c = clipConvex(A, tri); if (c.length >= 3) s += Math.abs(polyArea(c)); }
  return s;
}
export function convexParts(p) {
  const q = polyArea(p) < 0 ? p.slice().reverse() : p.slice();
  if (isConvex(q)) return [q];
  const out = [], idx = q.map((_, k) => k);
  const cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  let guard = 0;
  while (idx.length > 3 && guard++ < 500) {
    let cut = false;
    for (let k = 0; k < idx.length; k++) {
      const a = q[idx[(k - 1 + idx.length) % idx.length]], b = q[idx[k]], c = q[idx[(k + 1) % idx.length]];
      if (cr(a, b, c) <= 1e-12) continue;
      if (idx.some((j) => { const P = q[j]; if (P === a || P === b || P === c) return false; return cr(a, b, P) > 0 && cr(b, c, P) > 0 && cr(c, a, P) > 0; })) continue;
      out.push([a, b, c]); idx.splice(k, 1); cut = true; break;
    }
    if (!cut) break;
  }
  if (idx.length === 3) out.push(idx.map((j) => q[j]));
  return out;
}
function isConvex(p) { let sg = 0; for (let k = 0; k < p.length; k++) { const a = p[k], b = p[(k + 1) % p.length], c = p[(k + 2) % p.length], z = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]); if (Math.abs(z) < 1e-12) continue; if (!sg) sg = Math.sign(z); else if (Math.sign(z) !== sg) return false; } return true; }
/* Sutherland-Hodgman: subject (any) clipped by a convex polygon (positive area) */
export function clipConvex(subj, clip) {
  let out = subj.slice();
  for (let k = 0; k < clip.length && out.length; k++) {
    const a = clip[k], b = clip[(k + 1) % clip.length], inside = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) >= -1e-12;
    const inp = out; out = [];
    for (let j = 0; j < inp.length; j++) {
      const P = inp[j], Q = inp[(j + 1) % inp.length], pi = inside(P), qi = inside(Q);
      if (pi) out.push(P);
      if (pi !== qi) { const d1 = (b[0] - a[0]) * (P[1] - a[1]) - (b[1] - a[1]) * (P[0] - a[0]), d2 = (b[0] - a[0]) * (Q[1] - a[1]) - (b[1] - a[1]) * (Q[0] - a[0]), t = d1 / (d1 - d2); out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); }
    }
  }
  return out;
}

/* the edges of a unit with polygon rooms: each room's edges against every other's - where two run along each other the
   other way (within 1 mm) a partition, the rest outside walls; the same form as edges() for rectangles (an edge square
   to the axes keeps its face n / e / s / w and its key), an angled one keyed "room:e<i>", angled: true */
function polyEdges(u) {
  const rooms = u.rooms || [], party = new Set(u.partySides || []), out = [], TOL = 1e-3;
  const S = rooms.map((r) => { const P = ptsOf(r); return P.map((p, i) => { const q = P[(i + 1) % P.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); return L < 1e-6 ? null : { p, q, L, dx: (q[0] - p[0]) / L, dy: (q[1] - p[1]) / L, i }; }).filter(Boolean); });
  const faceOf = (nx, ny) => (Math.abs(ny) < 1e-9 ? (nx > 0 ? "e" : "w") : Math.abs(nx) < 1e-9 ? (ny > 0 ? "s" : "n") : "");
  const emit = (k, s, lo, hi, kind, j) => {
    const A = [s.p[0] + s.dx * lo, s.p[1] + s.dy * lo], B = [s.p[0] + s.dx * hi, s.p[1] + s.dy * hi];
    const nx = s.dy, ny = -s.dx, face = faceOf(nx, ny), axis = !!face;
    let x1 = A[0], y1 = A[1], x2 = B[0], y2 = B[1];
    if (axis && (x1 > x2 + 1e-9 || y1 > y2 + 1e-9)) [x1, y1, x2, y2] = [x2, y2, x1, y1];
    const e = { x1: r4(x1), y1: r4(y1), x2: r4(x2), y2: r4(y2), nx, ny, ei: s.i, ri: rooms[k].id };
    if (kind === "part") {
      // a = the room left of / above a square partition (as with rectangles); an angled one: the room it was found from
      let a = rooms[k].id, b = rooms[j].id;
      if (axis && (face === "w" || face === "n")) [a, b] = [b, a];
      Object.assign(e, { kind: "part", face: "", a, b, angled: !axis });
    } else Object.assign(e, { kind: face && party.has(face) ? "party" : "ext", face, a: rooms[k].id, b: null, angled: !axis });
    out.push(e);
  };
  for (let k = 0; k < rooms.length; k++) for (const s of S[k]) {
    const sh = [];
    for (let j = 0; j < rooms.length; j++) {
      if (j === k) continue;
      for (const t of S[j]) {
        if (s.dx * t.dx + s.dy * t.dy > -0.99999) continue;
        const d = (t.p[0] - s.p[0]) * s.dy - (t.p[1] - s.p[1]) * s.dx;
        if (Math.abs(d) > TOL) continue;
        const a = (t.q[0] - s.p[0]) * s.dx + (t.q[1] - s.p[1]) * s.dy, b = (t.p[0] - s.p[0]) * s.dx + (t.p[1] - s.p[1]) * s.dy;
        const lo = Math.max(0, Math.min(a, b)), hi = Math.min(s.L, Math.max(a, b));
        if (hi - lo > TOL) sh.push({ lo, hi, j });
      }
    }
    sh.sort((p, q) => p.lo - q.lo);
    for (const q of sh) if (k < q.j) emit(k, s, q.lo, q.hi, "part", q.j);
    let at = 0;
    for (const q of sh) { if (q.lo > at + TOL) emit(k, s, at, q.lo, "ext"); at = Math.max(at, q.hi); }
    if (s.L > at + TOL) emit(k, s, at, s.L, "ext");
  }
  const W = u.walls || {}, seen = new Map();
  return out.map((e) => {
    let key = e.kind === "part" ? [e.a, e.b].sort().join("|") : e.angled ? e.a + ":e" + e.ei : e.a + ":" + e.face;
    if (e.kind === "part" && e.angled) { const c = seen.get(key) || 0; seen.set(key, c + 1); if (c) key += "#" + c; }
    const o = W[key] || {};
    if (e.kind !== "part" && (o.kind === "ext" || o.kind === "party")) e.kind = o.kind;
    return Object.assign(e, { len: Math.hypot(e.x2 - e.x1, e.y2 - e.y1), key, t: o.t != null && o.t !== "" ? Number(o.t) : null, removed: !!o.open });
  });
}
/* the outline of a unit with polygon rooms: the outer edges, each along its room's boundary (outward normal (dy, -dx)),
   chained into rings, each moved out by its own offset, the corners where the moved lines meet */
function polyOutline(E, offOf) {
  const segs = [];
  for (const e of E) {
    if (e.kind === "part") continue;
    const nx = e.nx != null ? e.nx : e.face === "e" ? 1 : e.face === "w" ? -1 : 0, ny = e.ny != null ? e.ny : e.face === "s" ? 1 : e.face === "n" ? -1 : 0;
    const d = [-ny, nx];
    let p = [e.x1, e.y1], q = [e.x2, e.y2];
    if ((q[0] - p[0]) * d[0] + (q[1] - p[1]) * d[1] < 0) [p, q] = [q, p];
    segs.push({ p, q, nx, ny, off: offOf(e) });
  }
  const key = (pt) => pt[0].toFixed(3) + "," + pt[1].toFixed(3);
  const from = new Map();
  for (const sg of segs) { const k = key(sg.p); if (!from.has(k)) from.set(k, []); from.get(k).push(sg); }
  const used = new Set(), rings = [];
  for (const s0 of segs) {
    if (used.has(s0)) continue;
    const chain = [];
    let sg = s0, guard = 0;
    while (sg && !used.has(sg) && guard++ < 10000) {
      used.add(sg); chain.push(sg);
      const nx = (from.get(key(sg.q)) || []).filter((c) => !used.has(c));
      // where two rings touch, turn left first
      sg = nx.length > 1 ? nx.slice().sort((a, b) => turn(sg, b) - turn(sg, a))[0] : nx[0] || null;
    }
    const runs = [];
    for (const c of chain) { const l = runs[runs.length - 1]; if (l && Math.abs(l.nx - c.nx) < 1e-6 && Math.abs(l.ny - c.ny) < 1e-6 && Math.abs(l.off - c.off) < EPS) l.q = c.q; else runs.push(Object.assign({}, c)); }
    if (runs.length > 1) { const f = runs[0], l = runs[runs.length - 1]; if (Math.abs(f.nx - l.nx) < 1e-6 && Math.abs(f.ny - l.ny) < 1e-6 && Math.abs(f.off - l.off) < EPS) { f.p = l.p; runs.pop(); } }
    const pts = [];
    for (let k = 0; k < runs.length; k++) {
      const A = runs[k], B = runs[(k + 1) % runs.length];
      const a0 = [A.p[0] + A.nx * A.off, A.p[1] + A.ny * A.off], dA = [-A.ny, A.nx];
      const b0 = [B.p[0] + B.nx * B.off, B.p[1] + B.ny * B.off], dB = [-B.ny, B.nx];
      const den = dA[0] * dB[1] - dA[1] * dB[0];
      if (Math.abs(den) < 1e-9) pts.push([A.q[0] + A.nx * A.off, A.q[1] + A.ny * A.off], [B.p[0] + B.nx * B.off, B.p[1] + B.ny * B.off]);
      else { const t = ((b0[0] - a0[0]) * dB[1] - (b0[1] - a0[1]) * dB[0]) / den; pts.push([a0[0] + dA[0] * t, a0[1] + dA[1] * t]); }
    }
    if (pts.length >= 3) rings.push(pts.map(([x, y]) => [+x.toFixed(4), +y.toFixed(4)]));
  }
  let a = 0;
  for (const r of rings) a += polyArea(r);
  return { rings, area: Math.abs(a) };
}
/* how far left the next segment turns from this one (radians, -pi..pi) */
function turn(a, b) { const d1 = [-a.ny, a.nx], d2 = [-b.ny, b.nx]; return Math.atan2(d1[0] * d2[1] - d1[1] * d2[0], d1[0] * d2[0] + d1[1] * d2[1]); }

/* ---------- can the plan be lived in: the doors, getting in, the bathroom, the kitchen, the fittings
   -> [{k: "door" | "access" | "bath" | "kitchen" | "fit", msg, ref: {t: "door" | "fix" | "room", i | id}}] */
const inPolyP = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
const FXNAME = { wc: "WC", wm: "washing machine", tv: "TV unit", shoe: "shoe cabinet", dining: "dining table", dining6: "dining table", sofa2: "sofa", bed1: "bed", bedq: "bed" };
export const fixName = (f) => FXNAME[f.kind] || (FIXBY[f.kind] ? FIXBY[f.kind].label.replace(/\s*\(.*\)$/, "").replace(/,? [\d.]+( × [\d.]+| deep)$/, "").toLowerCase().replace(/^wc/, "WC").replace(/\btv\b/, "TV").replace(/^l-/, "L-").replace(/a\/c/, "A/C") : String(f.kind || "fitting"));
/* where a fitting's front is (the side away from the wall it stands on), from its turn */
const frontOf = (f) => ({ 0: [0, 1], 90: [-1, 0], 180: [0, -1], 270: [1, 0] })[((n(f.rot) % 360) + 360) % 360] || [0, 1];
export function layoutChecks(u) {
  const out = [], rooms = u.rooms || [], fx = (u.fixtures || []).map((f) => Object.assign({}, f, { fam: baseKind(f.kind) })), doors = u.doors || [];
  if (!rooms.length) return out;
  const E = edges(u), RP = rooms.map((r) => ({ r, P: ptsOf(r) }));
  const roomAtP = (x, y) => { const q = RP.find((o) => inPolyP(o.P, x, y)); return q ? q.r : null; };
  const lab = (r) => (r && (r.name || (KINDS[r.kind] || {}).label)) || "a room";
  const tE = (e) => (e.kind === "ext" ? extWallT(u, e) : e.t != null ? e.t : e.kind === "party" ? n(u.party, 0.15) : n(u.part, 0.075));
  const solid = E.filter((e) => !(e.kind === "part" && isOpen(u, e)));
  // the wall bands: a point inside a solid wall (its own thickness, less a hair)
  const inWall = (x, y, skip) => solid.some((e) => {
    if (e === skip) return false;
    const L = e.len || 1e-9, dx = (e.x2 - e.x1) / L, dy = (e.y2 - e.y1) / L, al = (x - e.x1) * dx + (y - e.y1) * dy, of = Math.abs((x - e.x1) * -dy + (y - e.y1) * dx);
    const [s0, s1] = solidPart(u, e);
    return al > s0 + 0.01 && al < s1 - 0.01 && of < tE(e) / 2 - 0.01;
  });
  const samp = (x, y, w, h, k = 7) => { const P = []; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) P.push([x + w * (i + 0.5) / k, y + h * (j + 0.5) / k]); return P; };
  const boxPts = (f, k) => samp(n(f.x), n(f.y), n(f.w), n(f.h), k);
  const area = (f) => n(f.w) * n(f.h);
  const segOn = (e, a, b) => { const L = e.len || 1e-9, dx = (e.x2 - e.x1) / L, dy = (e.y2 - e.y1) / L, off = (P) => (P[0] - e.x1) * -dy + (P[1] - e.y1) * dx, al = (P) => (P[0] - e.x1) * dx + (P[1] - e.y1) * dy;
    if (Math.abs(off(a)) > 1e-3 || Math.abs(off(b)) > 1e-3) return 0; return Math.min(L, Math.max(al(a), al(b))) - Math.max(0, Math.min(al(a), al(b))); };
  const D = doors.map((d, i) => {
    const r = rooms.find((q) => q.id === d.room); if (!r) return null;
    const [a, b, inn] = openSeg(r, d, 0.8);
    let e = null, best = 0.05; for (const q of E) { const s = segOn(q, a, b); if (s > best) { best = s; e = q; } }
    const t = e ? tE(e) : 0.1, typ = d.type || "hinged", sg = d.swing === "out" ? -1 : 1, sn = [inn[0] * sg, inn[1] * sg], w = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const leaf = (H, O, R) => ({ H: [H[0] + sn[0] * t / 2, H[1] + sn[1] * t / 2], U: [(O[0] - H[0]) / (w || 1), (O[1] - H[1]) / (w || 1)], R });
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const leaves = typ === "hinged" ? [d.hinge === "end" ? leaf(b, a, w) : leaf(a, b, w)] : typ === "door2" ? [leaf(a, mid, w / 2), leaf(b, mid, w / 2)].map((l) => Object.assign(l, { U: [l.U[0] * 2, l.U[1] * 2] })) : [];
    const name = d.entry ? "The entrance door" : `The door to ${lab(r)}`;
    return { d, i, r, a, b, inn, e, t, w, sn, leaves, name, typ };
  }).filter(Boolean);
  const inLeaf = (L, x, y) => { const v = [x - L.H[0], y - L.H[1]]; return Math.hypot(v[0], v[1]) <= L.R && v[0] * L.U[0] + v[1] * L.U[1] >= 0 && v[0] * L.sn0 + v[1] * L.sn1 >= 0; };
  for (const o of D) for (const L of o.leaves) { L.sn0 = o.sn[0]; L.sn1 = o.sn[1]; }
  // the doors
  if (!D.some((o) => o.d.entry)) out.push({ k: "door", msg: "No entrance door: mark one door as the entrance", ref: null });
  const hit = new Set();
  for (const o of D) {
    // where it is: not on a party wall, not out through an external wall with nothing outside it
    if (o.e && o.e.kind === "party" && !o.d.entry) out.push({ k: "door", msg: `${o.name} is on a party wall`, ref: { t: "door", i: o.i } });
    if (o.e && o.e.kind === "ext" && !o.d.entry && !byOutdoor(u, o.e)) out.push({ k: "door", msg: `${o.name} opens through an external wall with no balcony or platform outside`, ref: { t: "door", i: o.i } });
    // its swing: over a fitting, into a wall
    for (const L of o.leaves) {
      fx.forEach((f, fi) => {
        const P = boxPts(f, 8), c = P.filter((p) => inLeaf(L, p[0], p[1])).length;
        if (c / P.length * area(f) > 0.02) { hit.add(o.i + ":" + fi); out.push({ k: "door", msg: `${o.name} swings into the ${fixName(f)}`, ref: { t: "door", i: o.i } }); }
      });
      const B = samp(L.H[0] - L.R, L.H[1] - L.R, 2 * L.R, 2 * L.R, 14).filter((p) => inLeaf(L, p[0], p[1]));
      const cell = (2 * L.R / 14) ** 2;
      if (B.filter((p) => inWall(p[0], p[1], o.e)).length * cell > 0.02) out.push({ k: "door", msg: `${o.name} swings into a wall`, ref: { t: "door", i: o.i } });
      o.B = (o.B || []).concat(B.map((p) => [p[0], p[1], cell]));
    }
    // the space in front of it, 600 each side: no fitting standing there
    if (o.typ !== "panel") {
      const ex = (s) => { const k0 = o.t / 2, k1 = o.t / 2 + 0.6; return [o.a, o.b].flatMap((p) => [[p[0] + o.inn[0] * s * k0, p[1] + o.inn[1] * s * k0], [p[0] + o.inn[0] * s * k1, p[1] + o.inn[1] * s * k1]]); };
      for (const s of [1, -1]) {
        const Q = ex(s), xs = Q.map((p) => p[0]), ys = Q.map((p) => p[1]), X0 = Math.min(...xs), Y0 = Math.min(...ys), X1 = Math.max(...xs), Y1 = Math.max(...ys);
        fx.forEach((f, fi) => {
          if (hit.has(o.i + ":" + fi)) return;
          const ov = Math.max(0, Math.min(X1, n(f.x) + n(f.w)) - Math.max(X0, n(f.x))) * Math.max(0, Math.min(Y1, n(f.y) + n(f.h)) - Math.max(Y0, n(f.y)));
          if (ov > 0.03) out.push({ k: "door", msg: `The ${fixName(f)} stands in front of ${o.name.replace(/^The /, "the ")} (600 mm clear)`, ref: { t: "fix", i: fi } });
        });
      }
    }
  }
  // two doors swinging into each other
  for (let p = 0; p < D.length; p++) for (let q = p + 1; q < D.length; q++) {
    if (!D[p].B || !D[q].B) continue;
    const ov = D[p].B.filter(([x, y, c]) => D[q].leaves.some((L) => inLeaf(L, x, y))).reduce((s, b) => s + b[2], 0);
    if (ov > 0.03) out.push({ k: "door", msg: `${D[p].name} and ${D[q].name.replace(/^The /, "the ")} swing into each other`, ref: { t: "door", i: D[q].i } });
  }
  // getting in: every room reached from the entrance through doors and open walls
  const ent = D.find((o) => o.d.entry);
  if (ent) {
    const adj = new Map(rooms.map((r) => [r.id, new Set()])), link = (a, b) => { if (adj.has(a) && adj.has(b)) { adj.get(a).add(b); adj.get(b).add(a); } };
    for (const a of rooms) for (const b of rooms) if (a !== b && spaceOf(a) === spaceOf(b)) link(a.id, b.id);
    for (const e of E) if (e.kind === "part" && isOpen(u, e)) link(e.a, e.b);
    for (const o of D) if (o.e && o.e.kind === "part") link(o.e.a, o.e.b);
    const seen = new Set([ent.r.id]), st = [ent.r.id];
    while (st.length) for (const m of adj.get(st.pop()) || []) if (!seen.has(m)) { seen.add(m); st.push(m); }
    const told = new Set();
    for (const r of rooms) if (!seen.has(r.id) && !told.has(spaceOf(r))) { told.add(spaceOf(r)); out.push({ k: "access", msg: `No way into ${lab(r)}: no door from the rest of the flat`, ref: { t: "room", id: r.id } }); }
  }
  // what stands in each room (by its middle)
  const spaceAt = (f) => { const r = roomAtP(n(f.x) + n(f.w) / 2, n(f.y) + n(f.h) / 2); return r ? spaceOf(r) : null; };
  const inSpace = (sp, x, y) => { const r = roomAtP(x, y); return !!r && spaceOf(r) === sp; };
  // the bathroom: a WC, a basin and a shower or bath, room in front of the WC (600) and the basin (550)
  const baths = [...new Set(rooms.filter((r) => r.kind === "BATH" || r.kind === "ENS").map(spaceOf))];
  for (const sp of baths) {
    const r0 = rooms.find((r) => spaceOf(r) === sp), here = fx.map((f, i) => [f, i]).filter(([f]) => spaceAt(f) === sp), has = (k) => here.some(([f]) => k.includes(f.fam));
    const miss = [["WC", ["wc"]], ["basin", ["basin"]], ["shower or bath", ["shower", "bath"]]].filter(([, k]) => !has(k)).map(([l]) => l);
    if (miss.length) out.push({ k: "bath", msg: `${lab(r0)}: no ${miss.join(", no ")}`, ref: { t: "room", id: r0.id } });
    for (const [f, i] of here) {
      const dep = f.fam === "wc" ? 0.6 : f.fam === "basin" ? 0.55 : 0; if (!dep) continue;
      const [fxd, fyd] = frontOf(f), x = n(f.x), y = n(f.y), w = n(f.w), h = n(f.h);
      const Z = fxd ? [fxd > 0 ? x + w : x - dep, y, dep, h] : [x, fyd > 0 ? y + h : y - dep, w, dep];
      const P = samp(...Z, 6), inside = P.filter((p) => inSpace(sp, p[0], p[1]) && !inWall(p[0], p[1])).length / P.length;
      const other = fx.find((g, gi) => gi !== i && !["wc", "basin", "towel", "rug"].includes(g.fam) && Math.max(0, Math.min(Z[0] + Z[2], n(g.x) + n(g.w)) - Math.max(Z[0], n(g.x))) * Math.max(0, Math.min(Z[1] + Z[3], n(g.y) + n(g.h)) - Math.max(Z[1], n(g.y))) > 0.03);
      if (inside < 0.85) out.push({ k: "bath", msg: `${lab(r0)}: no room in front of the ${fixName(f)} (${dep * 1000} mm)`, ref: { t: "fix", i } });
      else if (other) out.push({ k: "bath", msg: `${lab(r0)}: the ${fixName(other)} is in the ${fixName(f)}'s clear space (${dep * 1000} mm)`, ref: { t: "fix", i } });
    }
  }
  // the kitchen: a counter of at least 1.2 m (it has the sink and hob), or a sink and a hob placed
  const kits = [...rooms.filter((r) => r.kind === "KIT" || r.kind === "OKIT").map((r) => ({ P: ptsOf(r), name: lab(r), ref: { t: "room", id: r.id } })),
    ...(u.zones || []).filter((z) => z.kind === "OKIT" || z.kind === "KIT").map((z) => ({ P: ptsOf({ x: n(z.x) - 0.05, y: n(z.y) - 0.05, w: n(z.w) + 0.1, h: n(z.h) + 0.1 }), name: (KINDS[z.kind] || {}).label, ref: null }))];
  for (const K of kits) {
    const here = fx.filter((f) => inPolyP(K.P, n(f.x) + n(f.w) / 2, n(f.y) + n(f.h) / 2)), run = here.filter((f) => f.fam === "counter").reduce((s, f) => s + (f.kind === "counterl" ? n(f.w) + n(f.h) - 0.6 : Math.max(n(f.w), n(f.h))), 0);
    if (run < 1.2 - 1e-9 && !(here.some((f) => f.fam === "sink") && here.some((f) => f.fam === "hob"))) out.push({ k: "kitchen", msg: `${K.name}: no counter of 1.2 m with a sink and hob (${run ? run.toFixed(2) + " m" : "none"})`, ref: K.ref });
  }
  // the fittings: two in one place, one across a wall or out of the flat
  // a sink or hob on a counter, a hood above it, a rug under the furniture: not a clash
  const onTop = (a, b) => [a, b].some((q) => q.kind === "hood" || q.kind === "rug" || q.kind === "towel") || (a.fam === "counter" && ["sink", "hob", "counter", "dw"].includes(b.fam)) || (b.fam === "counter" && ["sink", "hob", "dw"].includes(a.fam));
  for (let i = 0; i < fx.length; i++) for (let j = i + 1; j < fx.length; j++) {
    const a = fx[i], b = fx[j]; if (onTop(a, b)) continue;
    const ov = Math.max(0, Math.min(n(a.x) + n(a.w), n(b.x) + n(b.w)) - Math.max(n(a.x), n(b.x))) * Math.max(0, Math.min(n(a.y) + n(a.h), n(b.y) + n(b.h)) - Math.max(n(a.y), n(b.y)));
    if (ov > 0.02) out.push({ k: "fit", msg: `The ${fixName(a)} and the ${fixName(b)} overlap`, ref: { t: "fix", i: j } });
  }
  const X = expandBays(u.extras || []);
  fx.forEach((f, i) => {
    const P = samp(n(f.x) + 0.02, n(f.y) + 0.02, Math.max(0, n(f.w) - 0.04), Math.max(0, n(f.h) - 0.04), 6), cell = area(f) / P.length;
    const sps = new Map(); let outside = 0, wall = 0;
    for (const [x, y] of P) {
      const r = roomAtP(x, y);
      if (!r) { if (!X.some((e) => x > n(e.x) && x < n(e.x) + n(e.w) && y > n(e.y) && y < n(e.y) + n(e.h))) outside++; continue; }
      sps.set(spaceOf(r), (sps.get(spaceOf(r)) || 0) + 1);
      if (inWall(x, y)) wall++;
    }
    const counts = [...sps.values()].sort((p, q) => q - p);
    if (outside * cell > 0.03) out.push({ k: "fit", msg: `The ${fixName(f)} is outside the flat`, ref: { t: "fix", i } });
    else if (counts.length > 1 && counts[1] * cell > 0.03) out.push({ k: "fit", msg: `The ${fixName(f)} crosses a wall into another room`, ref: { t: "fix", i } });
    else if (wall * cell > 0.02) out.push({ k: "fit", msg: `The ${fixName(f)} is set into a wall`, ref: { t: "fix", i } });
  });
  return out;
}
