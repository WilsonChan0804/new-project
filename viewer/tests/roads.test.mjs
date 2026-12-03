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
console.log(fails ? fails + " FAILED" : "all passed");
process.exit(fails ? 1 : 0);
