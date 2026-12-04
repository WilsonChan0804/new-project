// node tests/options.test.mjs - options generated within the limits (2 · Massing)
import * as O from "../optioncore.js";
import * as M from "../massingcore.js";
import { potential } from "../sitecore.js";
let fails = 0;
const ok = (c, m) => { if (c) console.log("PASS " + m); else { fails++; console.log("FAIL " + m); } };

// a 60 x 40 m site (2,400 m²), its south edge on a 12 m street; plot ratio 6.5, coverage 65%, 120 mPD, the site at 5 mPD
const site = [[-30, -20], [30, -20], [30, 20], [-30, 20]];
const lim = potential({ area: 2400, ozp: { pr: 6.5, sc: 65, bh: 120 } });
const U = { A1: { gfa: 40, saleable: 32 }, C2: { gfa: 62, saleable: 50 } };
const tplMd = { blocks: [
  { id: "p", fp: M.inset(site, 3), groups: [{ use: "lobby", n: 1, h: 6 }, { use: "car", n: 2, h: 4.5 }, { use: "club", n: 1, h: 5 }, { use: "transfer", n: 1, h: 2.5 }] },
  { id: "t", on: "p", fp: [[-17.5, -11], [17.5, -11], [17.5, 11], [-17.5, 11]], groups: [{ use: "dom", n: 21, h: 3.15, acc: 92, extra: 20, mix: [{ u: "A1", n: 4 }, { u: "C2", n: 4 }] }, { use: "refuge", n: 1, h: 4.5 }, { use: "dom", n: 18, h: 3.15, acc: 92, extra: 20, mix: [{ u: "A1", n: 4 }, { u: "C2", n: 4 }] }] },
] };
const tpl = O.templateOf(tplMd);
ok(tpl.podium.length === 4 && tpl.dom.h === 3.15 && tpl.dom.mix.length === 2 && Math.abs(tpl.plate - 770) < 1e-6, "the template: the podium's groups, the tower's floors and mix, its 770 m² plate");
const ctx = { site, siteArea: 2400, level: 5, uc6: false, lim, edges: M.streetEdges(site, { 0: "s" }, { s: { width: 12 } }), tpl, unit: (u) => U[u] || null, prov: {} };

const R = O.run(ctx, { towers: [1, 2], plate: [550, 850], aspect: [1.4, 2.0], sep: 15, setback: 3, podium: [1, 3], rank: "gfa" });
ok(R.options.length >= 3, `options kept: ${R.options.length} of ${R.kept} (${R.tried} tried)`);
const gmax = 2400 * 6.5;
ok(R.options.every((x) => M.against(x.f, lim).every((r) => r.status !== "over")), "every option within the limits (GFA, coverage, height, storeys)");
ok(R.options.every((x) => x.f.buildings.every((b) => b.refuge.ok)), "every option's refuge floors placed");
ok(R.options.every((x) => x.s.capOver === !!(x.f.gfa && x.f.capConc / x.f.gfa > 0.1 + 1e-9)), "concessions over the 10% cap flagged");
ok(R.options[0].f.gfa >= 0.95 * gmax, `most GFA: the first ${Math.round(R.options[0].f.gfa)} m² (${(R.options[0].f.gfa / gmax * 100).toFixed(1)}% of ${gmax})`);
{ const L = (x) => [x.c.k, x.c.plate, x.c.aspect, x.c.t].join("|"), u = R.options.filter((x, i, a) => a.findIndex((y) => L(y) === L(x)) === i), lead = R.options.slice(0, u.length);
  ok(new Set(lead.map(L)).size === lead.length, `the first ${lead.length} each a different layout (the best of its podiums)`);
  ok(lead.every((x, i) => !i || x.f.gfa <= lead[i - 1].f.gfa + 1), "ranked by GFA"); }
// two towers: none on 2,400 m² (the podium kept to 65% coverage); on a 100 x 60 m site, apart and on the podium
ok(!R.options.some((x) => x.c.k === 2), "two towers 15 m apart do not fit this site's podium");
const big = [[-50, -30], [50, -30], [50, 30], [-50, 30]], limB = potential({ area: 6000, ozp: { pr: 6.5, sc: 65, bh: 120 } });
const RB = O.run(Object.assign({}, ctx, { site: big, siteArea: 6000, lim: limB, edges: M.streetEdges(big, { 0: "s" }, { s: { width: 12 } }) }), { towers: [2, 2], plate: [700, 800], aspect: [1.6, 1.8], podium: [2, 2] });
const two = RB.options[0];
ok(!!two, "a two-tower option among them");
if (two) {
  const [a, b] = two.md.blocks.filter((q) => q.on), pod = two.md.blocks.find((q) => !q.on);
  const dist = Math.min(...a.fp.flatMap((p) => b.fp.map((q) => Math.hypot(p[0] - q[0], p[1] - q[1]))));
  ok(dist >= 15 - 1e-3, `two towers ${dist.toFixed(1)} m apart (15 m asked)`);
  const on = (P, p) => M.inside(P, p[0], p[1]) || P.some((q, i) => { const r = P[(i + 1) % P.length], dx = r[0] - q[0], dy = r[1] - q[1], t = Math.max(0, Math.min(1, ((p[0] - q[0]) * dx + (p[1] - q[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(q[0] + dx * t - p[0], q[1] + dy * t - p[1]) < 1e-2; });
  ok([a, b].every((t) => t.fp.every((p) => on(pod.fp, p))), "the towers on the podium");
  ok(M.against(two.f, limB).every((r) => r.status !== "over") && two.f.gfa >= 0.9 * 6000 * 6.5, `two towers: within the limits, ${Math.round(two.f.gfa)} m² (${(two.f.gfa / 39000 * 100).toFixed(1)}%)`);
}
// the street setback: the podium 7.5 m from the 12 m street's centre line (the boundary 1.5 m + 3 m set in: 4.5 m)
{
  const x = R.options[0], pod = x.md.blocks.find((q) => !q.on), ymin = Math.min(...pod.fp.map((p) => p[1]));
  ok(ymin + 20 >= 3 - 1e-3 && M.figures(x.md, 2400, 5).sc <= 65 + 0.5, `the podium set in at least 3 m (${(ymin + 20).toFixed(2)} m), kept to the 65% coverage (${M.figures(x.md, 2400, 5).sc.toFixed(1)}%)`);
  const narrow = Object.assign({}, ctx, { edges: M.streetEdges(site, { 0: "s" }, { s: { width: 6 } }) });
  const x2 = O.run(narrow, { towers: [1, 1], plate: [700, 700], aspect: [1.6, 1.6], podium: [2, 2] }).options[0];
  const y2 = Math.min(...x2.md.blocks.find((q) => !q.on).fp.map((p) => p[1]));
  ok(y2 + 20 + 3 >= 7.5 - 1e-3, `on a 6 m street the podium set in to 7.5 m from its centre line (${(y2 + 20 + 3).toFixed(2)} m)`);
}
// flats scale with the plate; the parking needed against the room for it
{
  const small = O.mixFor(tpl.dom, tpl.plate, 550, (u) => U[u]), big = O.mixFor(tpl.dom, tpl.plate, 850, (u) => U[u]);
  const cnt = (m) => m.reduce((s, q) => s + q.n, 0);
  ok(cnt(small) < cnt(big) && cnt(small) >= 4 && cnt(big) <= 10, `flats a floor scale with the plate: ${cnt(small)} on 550 m², ${cnt(big)} on 850 m²`);
  const x = R.options[0];
  ok(x.s.flats > 0 && x.s.park > 0 && typeof x.s.parkOk === "boolean" && x.s.parkRoom >= 0, `scored: ${x.s.flats} flats, ${x.s.park} spaces needed, room for about ${x.s.parkRoom}`);
}
// no podium; ranked lowest
{
  const R2 = O.run(ctx, { towers: [1, 1], plate: [700, 700], aspect: [1.6, 1.6], podium: [0, 0], rank: "low" });
  ok(R2.options.length >= 1 && R2.options.every((x) => x.md.blocks.every((b) => !b.on)), "no podium: the towers on the ground");
  ok(R2.options.every((x) => x.md.blocks.every((b) => b.groups[0].use === "lobby")), "each with its lobby on the ground");
}
// three towers on a site too small for them: none, and why
{
  const R3 = O.run(ctx, { towers: [3, 3], plate: [850, 850], aspect: [1.4, 1.4], podium: [1, 1] });
  ok(R3.options.length === 0 && Object.keys(R3.why).some((k) => /do not fit/.test(k)), "three 850 m² towers: none fit (" + Object.keys(R3.why).join("; ") + ")");
}
// placeRow: a row along an angle inside the base
{
  const fps = O.placeRow(M.inset(site, 3), 2, 18, 15, 0, 15);
  ok(fps && fps.length === 2 && fps.every((Q) => Q.every((p) => Math.abs(p[0]) <= 27 + 1e-6 && Math.abs(p[1]) <= 17 + 1e-6)) && fps[1][0][0] - fps[0][1][0] >= 15 - 1e-6, "two 18 x 15 m rectangles in a row inside the podium, 15 m apart or more");
  ok(O.placeRow(M.inset(site, 3), 2, 30, 20, 0, 15) === null, "two 30 m ones do not fit 54 m with 15 m between");
}
console.log(fails ? fails + " FAILED" : "all passed");
process.exit(fails ? 1 : 0);
