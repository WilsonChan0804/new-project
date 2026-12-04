/* Site study, 2 · Massing: options generated within the limits (as Nemetschek Creator's "explore options").
 * Pure: tested in tests/options.test.mjs. Metres about the site's centre (x east, y north).
 *
 * A podium (the site set in, more where a narrow street asks for it: APP-152 (1)(b)) and 1-3 towers on it, of a
 * plate area and shape, squared to a street or the site's longest edge, at least `sep` apart; each tower as tall as
 * the storeys, the height and the GFA left allow, with refuge floors where FS Code B18 puts them; the template's
 * storey heights, GFA % and unit mix kept. Each option checked (M.figures / M.against, refuge, the street setback,
 * the 10% concession cap) and scored: GFA, flats, the parking needed (HKPSG Ch. 8) and the room for it.
 *
 *   ctx = {site, siteArea, level, uc6, lim (sitecore potential rows), edges (M.streetEdges), tpl (templateOf),
 *          unit(name) -> {gfa, saleable} | null, prov (study.podium.prov)}
 *   o   = {towers: [1, 2], plate: [from, to], aspect: [from, to], sep, setback, podium: [from, to] (car park storeys), rank, keep}
 *   generate(ctx, o) -> an iterator (step it a slice at a time); its value at the end {options, tried, kept, why}
 *   run(ctx, o) -> the same, at once
 */
import * as M from "./massingcore.js";
import * as P from "./parkcore.js";

const n = (x, d = 0) => (x === "" || x == null || isNaN(Number(x)) ? d : Number(x));
const R3 = (v) => Math.round(v * 1000) / 1000;
export const DEF = { towers: [1, 2], plate: [550, 850], aspect: [1.4, 2.0], sep: 15, setback: 3, podium: [1, 3], rank: "gfa", keep: 12 };
export const RANKS = { gfa: "Most GFA", flats: "Most flats", low: "Lowest", open: "Most open space" };
export const STALL_M2 = 28;   // the car park's area a stall, about (aisles and all): an estimate for the room for the parking

/* the template from a massing (XY): the podium's groups (the car park storeys the ones varied), the basement, the tower's
   domestic floors (height, GFA %, extra, unit mix, its plate for the mix's fill), its refuge floor height */
export function templateOf(md) {
  const blocks = (md && md.blocks) || [], pod = blocks.find((b) => !b.on && blocks.some((t) => t.on === b.id)) || null;
  const tw = blocks.find((b) => b.on) || blocks.find((b) => (b.groups || []).some((g) => g.use === "dom")) || null;
  const dom = tw ? (tw.groups || []).find((g) => g.use === "dom") : null, ref = tw ? (tw.groups || []).find((g) => g.use === "refuge") : null;
  const plate = dom && dom.fp && dom.fp.length >= 3 ? area(dom.fp) : tw && tw.fp && tw.fp.length >= 3 ? area(tw.fp) : 0;
  const podium = pod ? (pod.groups || []).filter((g) => !g.below).map((g) => ({ use: g.use, n: n(g.n), h: n(g.h), acc: g.acc, extra: g.extra })) : null;
  const below = pod ? (pod.groups || []).filter((g) => g.below).map((g) => ({ use: g.use, n: n(g.n), h: n(g.h), acc: g.acc, below: true })) : [];
  return {
    podium: podium && podium.length ? podium : [{ use: "lobby", n: 1, h: 6 }, { use: "car", n: 2, h: 4.5 }, { use: "club", n: 1, h: 5 }, { use: "transfer", n: 1, h: 2.5 }],
    below,
    dom: dom ? { h: n(dom.h, 3.15), acc: dom.acc == null ? 92 : dom.acc, extra: dom.extra, mix: (dom.mix || []).map((q) => ({ u: q.u, n: n(q.n) })) } : { h: 3.15, acc: 92, extra: 20, mix: [] },
    refugeH: ref ? n(ref.h, 4.5) : 4.5, plate,
  };
}
export function area(P) { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
const cen = (P) => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
/* a w x d rectangle centred on c, turned by t (radians) */
export function rectOn(c, w, d, t) {
  const C = Math.cos(t), S = Math.sin(t);
  return [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([x, y]) => [R3(c[0] + x * C - y * S), R3(c[1] + x * S + y * C)]);
}
/* where a line (through c along u) is inside a polygon: [t0, t1] of the longest run, or null */
function chord(Pl, c, u) {
  const ts = [];
  for (let i = 0; i < Pl.length; i++) {
    const a = Pl[i], b = Pl[(i + 1) % Pl.length], s = [b[0] - a[0], b[1] - a[1]], den = u[0] * s[1] - u[1] * s[0];
    if (Math.abs(den) < 1e-12) continue;
    const t = ((a[0] - c[0]) * s[1] - (a[1] - c[1]) * s[0]) / den, w = ((a[0] - c[0]) * u[1] - (a[1] - c[1]) * u[0]) / den;
    if (w >= -1e-9 && w < 1 - 1e-9) ts.push(t);
  }
  ts.sort((x, y) => x - y);
  let best = null;
  for (let i = 0; i + 1 < ts.length; i += 2) if (!best || ts[i + 1] - ts[i] > best[1] - best[0]) best = [ts[i], ts[i + 1]];
  return best;
}
const insideAll = (Pl, Q) => Q.every((p) => M.inside(Pl, p[0], p[1]) || nearEdge(Pl, p));
const nearEdge = (Pl, p) => Pl.some((a, i) => { const b = Pl[(i + 1) % Pl.length], dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2)); return Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]) < 1e-3; });
/* the towers in a row along u (angle t), centred across at c + v*off: k rectangles w x d, gaps at least sep -> [poly] | null */
export function placeRow(base, k, w, d, t, sep) {
  const u = [Math.cos(t), Math.sin(t)], v = [-u[1], u[0]], c0 = cen(base);
  for (const off of [0, -0.25, 0.25, -0.4, 0.4]) {
    // across: the base's extent across, the row at the middle, then a little to each side
    const across = chord(base, c0, v); if (!across) return null;
    const vm = (across[0] + across[1]) / 2 + off * (across[1] - across[0] - d), c = [c0[0] + v[0] * vm, c0[1] + v[1] * vm];
    // along: the run inside at the row's both long sides and its middle
    const runs = [-d / 2, 0, d / 2].map((dv) => chord(base, [c[0] + v[0] * dv, c[1] + v[1] * dv], u));
    if (runs.some((r) => !r)) continue;
    const a = Math.max(...runs.map((r) => r[0])), b = Math.min(...runs.map((r) => r[1])), ext = b - a, need = k * w + (k - 1) * sep;
    if (ext < need - 1e-6) continue;
    const g = (ext - k * w) / (k + 1), gap = k > 1 ? Math.max(sep, g) : 0, lead = (ext - k * w - (k - 1) * gap) / 2;
    const out = [];
    for (let i = 0; i < k; i++) { const s = a + lead + w / 2 + i * (w + gap); out.push(rectOn([c[0] + u[0] * s, c[1] + u[1] * s], w, d, t)); }
    if (out.every((Q) => insideAll(base, Q))) return out;
  }
  return null;
}
/* the angles tried: square to each street, to the site's longest edge (and across them) */
export function anglesOf(site, edges) {
  const L = site.map((a, i) => { const b = site[(i + 1) % site.length]; return { i, t: Math.atan2(b[1] - a[1], b[0] - a[0]), L: Math.hypot(b[0] - a[0], b[1] - a[1]) }; });
  const pick = [...(edges || []).map((e) => L[e.edge]).filter(Boolean), L.slice().sort((x, y) => y.L - x.L)[0]].filter(Boolean);
  const out = [];
  for (const q of pick) for (const t of [q.t, q.t + Math.PI / 2]) { let a = ((t % Math.PI) + Math.PI) % Math.PI; if (!out.some((b) => Math.abs(b - a) < 0.035 || Math.abs(Math.abs(b - a) - Math.PI) < 0.035)) out.push(a); }
  return out;
}
const range = (a, b, step) => { const out = []; const lo = Math.min(a, b), hi = Math.max(a, b); for (let x = lo; x <= hi + 1e-9; x += step) out.push(R3(x)); return out.length ? out : [lo]; };
const limOf = (rows, key) => { const r = (rows || []).find((q) => q.key === key); return r && r.value != null ? Number(r.value) : null; };

/* the unit mix for a plate: the template's shares, as many a floor as its fill of the plate allows */
export function mixFor(tplDom, tplPlate, plate, unit) {
  const mx = (tplDom.mix || []).map((q) => ({ u: q.u, n: n(q.n), f: unit(q.u) })).filter((q) => q.f && q.n > 0);
  if (!mx.length || !(tplPlate > 0)) return [];
  const tot = mx.reduce((s, q) => s + q.n, 0), gfa = mx.reduce((s, q) => s + q.n * q.f.gfa, 0), fill = gfa / tplPlate, avg = gfa / tot;
  const per = Math.max(1, Math.floor(fill * plate / avg + 1e-6));
  // the shares by largest remainder
  const raw = mx.map((q) => ({ u: q.u, x: per * q.n / tot })), out = raw.map((q) => ({ u: q.u, n: Math.floor(q.x) }));
  let left = per - out.reduce((s, q) => s + q.n, 0);
  for (const i of raw.map((q, i) => i).sort((a, b) => (raw[b].x % 1) - (raw[a].x % 1))) { if (left <= 0) break; out[i].n++; left--; }
  // no more than the plate takes
  while (out.reduce((s, q) => s + q.n * unit(q.u).gfa, 0) > plate * Math.min(1, fill * 1.05) && out.some((q) => q.n > 0)) { const j = out.findIndex((q) => q.n === Math.max(...out.map((z) => z.n))); out[j].n--; }
  return out.filter((q) => q.n > 0);
}

/* one option: the massing for these figures, or {why} */
export function build(ctx, c) {
  const T = ctx.tpl, site = ctx.site, level = ctx.level == null || ctx.level === "" ? null : Number(ctx.level);
  // the podium: the site set in, more on a narrow street (APP-152 (1)(b): 7.5 m from its centre line below 15 m)
  const dEdge = site.map(() => c.setback);
  for (const e of ctx.edges || []) if (e.width < M.SBD.wide) dEdge[e.edge] = Math.max(dEdge[e.edge], M.SBD.setback - e.width / 2 + 0.05);
  // and further in, all round, where the site coverage limit asks for a smaller podium
  const scLim = limOf(ctx.lim, "sc"), A0 = n(ctx.siteArea) || area(site);
  let pfp = M.inset(site, dEdge), more = 0;
  if (c.podium > 0 && scLim != null) while (area(pfp) > A0 * scLim / 100 - 0.5 && more < 40) { more += 0.25; pfp = M.inset(site, dEdge.map((x) => x + more)); }
  pfp = pfp.map((p) => [R3(p[0]), R3(p[1])]);
  if (pfp.length < 3 || area(pfp) < 50) return { why: "the site set in leaves no room" };
  let pg = [];
  if (c.podium > 0) {
    // the car park storeys the ones varied (else the podium's biggest group)
    const car = T.podium.findIndex((g) => g.use === "car"), vi = car >= 0 ? car : T.podium.reduce((b, g, i) => (g.n > T.podium[b].n ? i : b), 0);
    pg = T.podium.map((g, i) => Object.assign({}, g, i === vi ? { n: c.podium } : {}));
  }
  const ground = c.podium > 0 ? null : { use: "lobby", n: 1, h: 6 };
  const base = c.podium > 0 ? pfp : pfp;
  const w = Math.sqrt(c.plate * c.aspect), d = c.plate / w;
  const fps = placeRow(base, c.k, w, d, c.t, c.sep);
  if (!fps) return { why: `${c.k} tower${c.k > 1 ? "s" : ""} of ${Math.round(c.plate)} m² do not fit ${c.sep} m apart` };
  const podH = pg.reduce((s, g) => s + (g.below ? 0 : g.n * g.h), 0) + (ground ? ground.n * ground.h : 0);
  const podStoreys = pg.reduce((s, g) => s + ((M.USES[g.use] || {}).storey === false ? 0 : g.n), 0) + (ground ? ground.n : 0);
  // how tall: the storeys, the height and the GFA left
  const lim = { gfa: limOf(ctx.lim, "gfa"), dgfa: limOf(ctx.lim, "dgfa"), bh: limOf(ctx.lim, "bh"), storeys: limOf(ctx.lim, "storeys"), sc: limOf(ctx.lim, "sc") };
  const accD = Math.max(1, n(T.dom.acc, 100)) / 100, plate = area(fps[0]);
  const podGfa = (c.podium > 0 ? pg : []).reduce((s, g) => { const u = M.USES[g.use] || M.USES.dom, acc = g.acc == null ? u.acc : n(g.acc); return s + (g.below ? 0 : g.n * area(pfp) * acc / 100); }, 0) + (ground ? plate * c.k * (M.USES.lobby.acc / 100) : 0);
  const podDom = (c.podium > 0 ? pg : []).reduce((s, g) => { const u = M.USES[g.use] || M.USES.dom, acc = g.acc == null ? u.acc : n(g.acc); return s + (!g.below && u.cls === "dom" ? g.n * area(pfp) * acc / 100 : 0); }, 0) + (ground ? plate * c.k : 0);
  const caps = [];
  if (lim.storeys != null) caps.push(lim.storeys - podStoreys);
  if (lim.bh != null && level != null) caps.push(Math.floor((lim.bh - level - podH) / T.dom.h + 1e-6));
  const per = plate * accD * c.k;
  if (lim.gfa != null) caps.push(Math.floor((lim.gfa - podGfa) / per + 1e-6));
  if (lim.dgfa != null) caps.push(Math.floor((lim.dgfa - podDom) / per + 1e-6));
  let N = caps.length ? Math.min(...caps) : 40;
  N = Math.min(N, 80);
  if (N < 3) return { why: "too little left for the towers (GFA, height or storeys)" };
  const mix = mixFor(T.dom, T.plate, plate, ctx.unit || (() => null));
  for (let tries = 0; tries < 12 && N >= 3; tries++, N--) {
    // refuge floors where B18 puts them (over 40 counted storeys; 26-40: on the roof)
    const counted = podStoreys + N, at = counted > M.REFUGE.roofUpTo ? M.refugeAt(counted, ctx.uc6) : [];
    const groups = []; let run = 0, k = podStoreys;
    const push = () => { if (run > 0) groups.push({ use: "dom", n: run, h: T.dom.h, acc: T.dom.acc, extra: T.dom.extra, mix: mix.map((q) => Object.assign({}, q)) }); run = 0; };
    const refSet = new Set(at), total = counted + at.length;
    for (let s = podStoreys + 1; s <= total; s++) { if (refSet.has(s)) { push(); groups.push({ use: "refuge", n: 1, h: T.refugeH }); } else run++; k++; }
    push();
    const blocks = [];
    const pid = "opod";
    if (c.podium > 0) blocks.push({ id: pid, name: "Podium", fp: pfp, setback: c.setback, fromSite: true, groups: [...T.below.map((g) => Object.assign({}, g)), ...pg] });
    fps.forEach((fp, i) => blocks.push({ id: "otw" + (i + 1), name: "Tower " + (i + 1), on: c.podium > 0 ? pid : "", fp, w: R3(w), d: R3(d), groups: ground ? [Object.assign({}, ground), ...groups.map((g) => Object.assign({}, g))] : groups.map((g) => Object.assign({}, g)) }));
    const md = { blocks };
    const f = M.figures(md, ctx.siteArea, level, ctx.uc6, ctx.fast ? 0.5 : undefined);
    const over = M.against(f, ctx.lim).filter((r) => r.status === "over");
    if (over.length) { if (over.some((r) => r.key === "sc")) return { why: "over the site coverage" }; continue; }
    if (f.buildings.some((b) => !b.refuge.ok)) continue;
    const st = M.stacks(md).flatMap((x) => x.storeys);
    const sb = M.streetSetback(st, site, ctx.edges || []).filter((r) => r.applies && !r.ok);
    if (sb.length) return { why: "the street setback (APP-152)" };
    // the concessions over the 10% cap: said, not dropped (the template's GFA % and extras give them)
    const capOver = !!(f.gfa && f.capConc / f.gfa > 0.1 + 1e-9);
    return { md, f, N, mix, plate, podStoreys, capOver };
  }
  return { why: "over a limit at any height" };
}
/* an option's scores: flats, the parking needed (HKPSG Ch. 8) and the room for it */
export function score(ctx, b) {
  const unit = ctx.unit || (() => null), st = M.stacks(b.md).flatMap((x) => x.storeys);
  let flats = 0, sale = 0; const fl = [];
  for (const blk of b.md.blocks) for (const g of blk.groups || []) if (g.use === "dom" && g.mix) for (const q of g.mix) { const u = unit(q.u); if (!u) continue; flats += q.n * g.n; sale += q.n * g.n * (u.saleable || 0); fl.push({ gfa: u.gfa, n: q.n * g.n }); }
  let retail = 0, office = 0, carA = 0; for (const s of st) { if (s.use === "retail" || s.use === "fnb") retail += s.gfa; if (s.use === "non") office += s.gfa; if (s.use === "car") carA += s.area; }
  const pv = P.provision(Object.assign({ gps: 5.5, rail: false, mcPct: 5 }, ctx.prov || {}, { flats: fl, dpr: b.f.dpr || 0, blocks: b.md.blocks.filter((x) => (x.groups || []).some((g) => g.use === "dom")).length || 1, retail, office }));
  const need = pv.cars + pv.mc + pv.lul, room = Math.floor(carA / STALL_M2);
  const gmax = limOf(ctx.lim, "gfa");
  return { flats, sale: R3(sale), park: need, cars: pv.cars, parkRoom: room, parkOk: room >= need, gfaPct: gmax ? R3(b.f.gfa / gmax * 100) : null, open: R3(n(ctx.siteArea) - b.f.covered) };
}
const ORDER = {
  gfa: (a, b) => b.f.gfa - a.f.gfa || b.s.flats - a.s.flats,
  flats: (a, b) => b.s.flats - a.s.flats || b.f.gfa - a.f.gfa,
  low: (a, b) => a.f.height - b.f.height || b.f.gfa - a.f.gfa,
  open: (a, b) => b.s.open - a.s.open || b.f.gfa - a.f.gfa,
};
/* the options, a slice at a time (yield between candidates) */
export function* generate(ctx, o0) {
  const o = Object.assign({}, DEF, o0 || {});
  const towers = range(n(o.towers[0], 1), n(o.towers[1], n(o.towers[0], 1)), 1).map(Math.round).filter((k) => k >= 1 && k <= 4);
  const plates = range(n(o.plate[0], 600), n(o.plate[1], n(o.plate[0], 600)), Math.max(25, Math.abs(n(o.plate[1]) - n(o.plate[0])) / 4 || 50));
  const asp = range(n(o.aspect[0], 1.6), n(o.aspect[1], n(o.aspect[0], 1.6)), Math.max(0.1, Math.abs(n(o.aspect[1]) - n(o.aspect[0])) / 2 || 0.2));
  const pods = range(n(o.podium[0], 1), n(o.podium[1], n(o.podium[0], 1)), 1).map(Math.round).filter((k) => k >= 0);
  const angs = anglesOf(ctx.site, ctx.edges);
  const kept = [], why = {}, seen = new Set(); let tried = 0;
  const c2 = Object.assign({}, ctx, { fast: true });
  for (const k of towers) for (const pl of plates) for (const a of asp) for (const t of angs) for (const pd of pods) {
    tried++;
    const b = build(c2, { k, plate: pl, aspect: a, t, sep: n(o.sep, 15), setback: n(o.setback, 3), podium: pd });
    if (!b.md) { why[b.why] = (why[b.why] || 0) + 1; yield { tried }; continue; }
    const s = score(ctx, b), key = [k, Math.round(b.f.gfa / 20), Math.round(b.f.height * 2), Math.round((b.f.sc || 0)), Math.round(t * 20)].join("|");
    if (!seen.has(key)) { seen.add(key); kept.push({ md: b.md, f: b.f, s: Object.assign(s, { capOver: b.capOver }), c: { k, plate: R3(b.plate), aspect: a, t: R3(t), podium: pd, N: b.N } }); }
    yield { tried };
  }
  kept.sort(ORDER[o.rank] || ORDER.gfa);
  // one of each layout (towers, plate, shape, angle): the best of its podiums; then the rest, so that the first are different
  const lay = (x) => [x.c.k, x.c.plate, x.c.aspect, x.c.t].join("|"), first = new Set(), A = [], B = [];
  for (const x of kept) { if (first.has(lay(x))) B.push(x); else { first.add(lay(x)); A.push(x); } }
  // the best, at most `keep`; then their figures exact
  const out = [...A, ...B].slice(0, n(o.keep, 12)).map((x) => Object.assign(x, { f: M.figures(x.md, ctx.siteArea, ctx.level, ctx.uc6) }));
  return { options: out, tried, kept: kept.length, why };
}
export function run(ctx, o) { const it = generate(ctx, o); let r; do { r = it.next(); } while (!r.done); return r.value; }
/* a line about an option: what it is */
export function label(x) {
  const deg = Math.round(x.c.t * 180 / Math.PI);
  return `${x.c.k} tower${x.c.k > 1 ? "s" : ""} × ${Math.round(x.c.plate)} m² (${x.c.aspect.toFixed(1)}:1, ${deg}°) · ${x.c.N} storeys · ${x.c.podium ? `podium with ${x.c.podium} car park storey${x.c.podium > 1 ? "s" : ""}` : "no podium"}`;
}
