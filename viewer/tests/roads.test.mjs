// node tests/roads.test.mjs - internal roads, EVA and footpaths
import * as R from "../roadcore.js";
let fails = 0;
const ok = (c, m) => { if (c) console.log("PASS " + m); else { fails++; console.log("FAIL " + m); } };
const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;

// a 60 × 40 m site, its south edge (0) on a street
const site = [[-30, -20], [30, -20], [30, 20], [-30, 20]];
const tower = { name: "Tower 1", fp: [[-10, -5], [10, -5], [10, 5], [-10, 5]], ground: true, top: true, h0: 6 };
const road = { id: "r1", kind: "veh", w: 7.3, path: [[-25, -20], [-25, 15]] };
ok(near(R.lengthOf(road), 35) && near(R.areaOf(road), 35 * 7.3, 1e-6), "a straight road: 35 m long, 7.3 m wide");
const L = { id: "r2", kind: "veh", w: 6, path: [[0, 0], [10, 0], [10, 10]] };
ok(near(R.areaOf(L), 6 * 20, 1e-6), "a road with a right-angle bend: its area is its length × width (the mitre counted once)");
ok(R.turns(L).length === 1 && near(R.turns(L)[0].deg, 90), "its bend: 90°");
ok(R.ends(road, [road], site, [0])[0].to === "street" && R.ends(road, [road], site, [0])[1].to === null, "the road starts on the street (a run-in) and ends nowhere");
// widths against APP-111 Table 2
const c1 = R.checks([{ id: "a", kind: "veh", w: 5.2, path: [[-25, -20], [-25, 10]] }], { site, streets: [0], blocks: [] });
ok(c1.some((c) => c.lvl === "warn" && /under the two-way minimum/.test(c.msg)), "a two-way road 5.2 m wide: under the 5.5 m minimum");
const c2 = R.checks([{ id: "a", kind: "veh", w: 4.5, oneWay: true, path: [[-25, -20], [-25, 10]] }], { site, streets: [0], blocks: [] });
ok(!c2.some((c) => /minimum/.test(c.msg)), "one-way 4.5 m: over the 4.0 m minimum");
ok(R.checks([{ id: "a", kind: "veh", w: 7.3, rise: 6, path: [[-25, -20], [-25, 10]] }], { site, streets: [0] }).some((c) => c.lvl === "bad" && /1:5\.0/.test(c.msg)), "a ramp 1:5: steeper than 1:6");
ok(R.widening(6, 15) === 1.2 && R.widening(7.3, 30) === 0.3, "the widening on bends (APP-111 Table 2)");
// a road under the tower
const under = R.checks([{ id: "a", kind: "veh", w: 7.3, path: [[-30, 0], [30, 0]] }], { site, streets: [1], blocks: [tower] });
ok(under.some((c) => c.lvl === "bad" && /runs under Tower 1/.test(c.msg)), "a road through the tower's footprint: flagged");
const cov = R.checks([{ id: "a", kind: "veh", w: 7.3, covered: true, path: [[-30, 0], [30, 0]] }], { site, streets: [1], blocks: [Object.assign({}, tower, { h0: 4.5 })] });
ok(cov.some((c) => /under the 5\.1 m clear/.test(c.msg)), "covered, but the ground storey 4.5 m: under 5.1 m clear");
// the EVA
const eva = { id: "e", kind: "eva", w: 7.3, path: [[-30, -12], [30, -12]] };
const s1 = R.evaServes([eva], tower.fp);
ok(near(s1.perim, 60) && near(s1.served, 20 + 2 * 6.65, 0.6) && s1.ok, `an EVA 7 m south of the tower: serves its south face (${s1.served.toFixed(1)} of ${s1.perim} m) - a quarter`);
const far = R.evaServes([{ id: "e", kind: "eva", w: 7.3, path: [[-30, -19], [30, -19]] }], tower.fp);
ok(!far.ok && far.served === 0, "an EVA 14 m off the facade (its near edge 10.35 m): serves none of it");
ok(!R.evaServes([Object.assign({}, eva, { covered: true })], tower.fp).ok, "a covered EVA does not serve the facade");
const ce = R.checks([Object.assign({}, eva, { w: 6 })], { site, streets: [1], blocks: [tower] });
ok(ce.some((c) => c.lvl === "bad" && /under 7\.3 m/.test(c.msg)), "an EVA carriageway 6 m: under 7.3 m");
ok(!R.checks([Object.assign({}, eva, { w: 6, paved: true })], { site, streets: [1], blocks: [tower] }).some((c) => /under 6/.test(c.msg)), "hard-paved, not a carriageway: 6 m will do");
const dead = R.checks([{ id: "e", kind: "eva", w: 7.3, path: [[30, -12], [-15, -12]] }], { site, streets: [1], blocks: [tower] });
ok(dead.some((c) => /dead end/.test(c.msg)), "an EVA ending inside the site: turning space for a fire appliance");
ok(R.checks([], { site, blocks: [tower] }).some((c) => /No EVA drawn/.test(c.msg)), "no EVA: said");
const T = R.totals([road, L, { id: "p", kind: "ped", w: 2, path: [[0, 0], [0, 10]] }]);
ok(T.veh.n === 2 && near(T.ped.area, 20), "totals by kind");
// bends with a radius (fillet): the road runs on the arc, shorter than its corner; the widening for that radius; an EVA bend tighter than 13 m outside
{
  const rc = { id: "c", kind: "veh", w: 7.3, path: [[0, 0], [30, 0], [30, 30]], rad: [0, 15, 0] };
  const L0 = R.lengthOf({ id: "s", kind: "veh", w: 7.3, path: rc.path }), L1 = R.lengthOf(rc);
  ok(near(L0, 60) && near(L1, 30 + Math.PI * 15 / 2, 0.05), `a 15 m fillet: ${L1.toFixed(2)} m along the arc (sharp: 60 m)`);
  const S = R.centre(rc), mid = S[Math.floor(S.length / 2)];
  ok(near(Math.hypot(mid[0] - 15, mid[1] - 15), 15, 0.05), "the centre line on a 15 m arc about (15, 15)");
  const c1 = R.checks([rc], { site: [[-10, -10], [50, -10], [50, 50], [-10, 50]] });
  ok(c1.some((c) => /widen it by 1 m on its bend at point 2 \(centre-line radius 15\.0 m\)/.test(c.msg)), "the widening for its radius: 1.0 m (7.3 m wide, under 18 m)");
  ok(R.checks([Object.assign({}, rc, { rad: [] })], {}).some((c) => /sharp corner at point 2/.test(c.msg)), "a sharp 90° corner: give it a radius");
  ok(near(R.madeRadii({ path: [[0, 0], [5, 0], [5, 5]], rad: [0, 20, 0] })[1], 5, 1e-3), "a radius too big for its legs: made 5 m");
  const ev = Object.assign({}, rc, { id: "e", kind: "eva", rad: [0, 8, 0] }), ce = R.checks([ev], {});
  ok(ce.some((c) => /11\.7 m outside radius - under 13 m/.test(c.msg)), "an EVA bend of 8 m: 11.7 m outside, under 13 m");
  ok(!R.checks([Object.assign({}, ev, { rad: [0, 12, 0] })], {}).some((c) => /outside radius/.test(c.msg)), "an EVA bend of 12 m: 15.65 m outside, enough");
  // the cross-section: a 2 m footpath each side, counted with the footpaths
  const rp = { id: "p2", kind: "veh", w: 7.3, path: [[0, 0], [40, 0]], profile: R.PROFILES.fp2 };
  const Ly = R.layers(rp);
  ok(Ly.length === 2 && near(Ly[0].o, 4.65) && near(Ly[1].o, -4.65) && near(Ly[0].area, 80), "a footpath each side: 2 m, its middle 4.65 m off the centre");
  const T2 = R.totals([rp]);
  ok(near(T2.veh.area, 292) && near(T2.ped.area, 160) && T2.ped.n === 0, "the totals: the footpaths with the footpaths (160 m²)");
  ok(near(R.fullWidth(rp), 11.3), "its whole width 11.3 m");
}
// a section of its own: a 2.5 m footpath on the left, 1.5 m on the right - its bands, totals, and the narrow one flagged
{
  const rq = { id: "q", kind: "eva", w: 7.3, path: [[0, 0], [50, 0]], profile: { l: [{ kind: "ped", w: 2.5 }], r: [{ kind: "verge", w: 1 }, { kind: "ped", w: 1.5 }] } };
  const Ly = R.layers(rq), T3 = R.totals([rq]);
  ok(Ly.length === 3 && near(Ly[0].o, 3.65 + 1.25) && near(Ly[2].o, -(3.65 + 1 + 0.75)), "the layers out from the carriageway: 2.5 m left; 1.0 m verge then 1.5 m right");
  ok(near(T3.ped.area, 50 * 4) && near(T3.verge.area, 50) && near(R.fullWidth(rq), 12.3), "the totals: 200 m² of footpath, 50 m² of verge; 12.3 m overall");
  ok(R.checks([rq], {}).some((c) => /footpath \(right\) is 1\.50 m, under 2\.0 m/.test(c.msg)) && !R.checks([rq], {}).some((c) => /footpath \(left\)/.test(c.msg)), "the 1.5 m footpath flagged, the 2.5 m one not");
}
console.log(fails ? fails + " FAILED" : "all passed");
process.exit(fails ? 1 : 0);
