// node tests/park.test.mjs - the podium's car park: stalls, aisles, ramps, provision, GFA
import * as P from "../parkcore.js";
import * as M from "../massingcore.js";
let fails = 0;
const ok = (c, m) => { if (c) console.log("PASS " + m); else { fails++; console.log("FAIL " + m); } };
const R = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

// a 40 × 30 m basement, aisles along x, two-way
const f = P.autoFill(R(0, 0, 40, 30), { angle: 0, aisle: 6, cross: "start" });
ok(f.n >= 30 && f.n <= 60 && f.per > 18 && f.per < 40, `a 40 × 30 m basement: ${f.n} spaces, ${f.per.toFixed(1)} m² a space`);
ok(f.bays.every((b) => b.pts.every(([x, y]) => x >= -1e-6 && x <= 40 + 1e-6 && y >= -1e-6 && y <= 30 + 1e-6)), "every space inside the plate");
const overlap = f.bays.some((a, i) => f.bays.some((b, j) => j > i && Math.min(...a.pts.map((p) => p[0])) < Math.max(...b.pts.map((p) => p[0])) - 1e-6 && Math.min(...b.pts.map((p) => p[0])) < Math.max(...a.pts.map((p) => p[0])) - 1e-6 && Math.min(...a.pts.map((p) => p[1])) < Math.max(...b.pts.map((p) => p[1])) - 1e-6 && Math.min(...b.pts.map((p) => p[1])) < Math.max(...a.pts.map((p) => p[1])) - 1e-6));
ok(!overlap, "no two spaces overlap");
ok(f.aisles.some((a) => a.cross), "a cross aisle joins the aisles");
// a core in the middle: fewer spaces, none on it
const core = R(17, 12, 23, 18);
const f2 = P.autoFill(R(0, 0, 40, 30), { angle: 0, aisle: 7.5, obstacles: [core] });
ok(f2.n < f.n && !f2.bays.some((b) => { const c = [b.pts.reduce((s, p) => s + p[0], 0) / 4, b.pts.reduce((s, p) => s + p[1], 0) / 4]; return c[0] > 17 && c[0] < 23 && c[1] > 12 && c[1] < 18; }), `a core in the middle: ${f2.n} spaces, none on it`);
// turned 90°: about as many
const f3 = P.autoFill(R(0, 0, 40, 30), { angle: 90, aisle: 6, cross: "start" });
ok(f3.n > 25, `aisles along y, one-way: ${f3.n}`);
// reach: an entry ramp touching the cross aisle reaches all
const entry = R(-6, 0, 0.3, 3.5);
const rc = P.reach({ bays: f.bays, aisles: f.aisles, entries: [entry] });
ok(rc.lost.length === 0, "a ramp at the cross aisle reaches every space (" + rc.lost.length + " lost)");
const rc2 = P.reach({ bays: f.bays, aisles: f.aisles, entries: [R(60, 60, 61, 61)] });
ok(rc2.lost.length === f.n, "a ramp nowhere near: none reached");
// ramps (APP-111 Tables 2, 3)
ok(P.rampChecks({ kind: "straight", dz: 3.6, len: 25.2, w: 3.5 }).checks.filter((c) => c.lvl !== "note").length === 0, "1:7, 3.5 m one-way: within");
ok(P.rampChecks({ kind: "straight", dz: 3.6, len: 18, w: 3.5 }).checks.some((c) => c.lvl === "bad"), "1:5: steeper than 1:6");
ok(P.rampChecks({ kind: "straight", dz: 3.6, len: 23.4, w: 3.5 }).checks.some((c) => c.lvl === "warn"), "1:6.5: steeper than the 1:7 maximum");
ok(P.rampChecks({ kind: "helical", dz: 3.6, len: 36, w: 3.2 }).checks.some((c) => /3\.65/.test(c.msg)), "a helical ramp 3.2 m: under 3.65 m");
ok(Math.abs(P.rampLength(3.6).want - 36) < 1e-9 && Math.abs(P.rampLength(3.6).min - 21.6) < 1e-9, "a 3.6 m rise: 36 m at 1:10, 21.6 m at 1:6");
// provision (HKPSG Table 1)
ok(P.accessibleFor(40) === 1 && P.accessibleFor(51) === 2 && P.accessibleFor(451) === 6 && P.accessibleFor(0) === 0, "accessible spaces: BFA 2008 para 8(2)");
const pv = P.provision({ flats: [{ gfa: 35, n: 80 }, { gfa: 55, n: 80 }], gps: 5.5, dpr: 6, rail: true, blocks: 1 });
// 80/5.5*0.5*0.75*0.9 + 80/5.5*1.2*0.75*0.9 = 4.909 + 11.782 = 16.69 -> 17
ok(pv.cars === 17 && pv.dis === 1 && pv.lul === 1 && pv.flats === 160, `160 flats (80 ≤ 40 m², 80 ≤ 70 m²), PR 6, near rail: ${pv.cars} cars, ${pv.dis} accessible, ${pv.lul} L/UL`);
ok(P.provision({ flats: [{ gfa: 120, n: 100 }], gps: 4, dpr: 3 }).cars === Math.ceil(100 / 4 * 4.1), "100 flats of 120 m², 1 per 4: 103");
ok(P.provision({ flats: [{ gfa: 50, n: 900 }], blocks: 1 }).lul === 2, "900 flats: 2 L/UL bays (1 per 800 or part)");
// GFA (APP-2 para 18)
ok(P.disregard({ below: true }) === 1 && P.disregard({ above: 2 }) === 1 && P.disregard({ above: 3 }) === 0.5 && P.disregard({ above: 3, constraint: true }) === 1 && P.disregard({ below: true, ev: false }) === 0, "car parks: below 100%, two floors above 100%, others 50%, not EV-enabled none");
ok(P.disregard({ kind: "load", ground: true }) === 1 && P.disregard({ kind: "load", above: 1 }) === 0.5, "L/UL: ground 100%, above 50%");
// the levels of a podium with a basement
const md = { blocks: [{ id: "p", name: "Podium", fp: R(0, 0, 40, 30), groups: [{ use: "car", n: 2, h: 3.6, below: true }, { use: "lobby", n: 1, h: 6 }, { use: "car", n: 3, h: 3.5 }] }, { id: "t", on: "p", fp: R(5, 5, 25, 20), groups: [{ use: "dom", n: 10, h: 3 }] }] };
const L = P.levelsOf(md, M.stacks(md));
ok(L.length === 6 && L[0].no === "B2" && L[2].ground && L.filter((l) => l.carAbove).map((l) => l.carAbove).join() === "1,2,3", "the podium's levels: B2, B1, G/F, three car park floors above (1, 2, 3)");
// level checks: headroom, reach, loading
const lc = P.levelChecks({ h: 2.8, slab: 0.6, bays: f.bays, aisles: f.aisles, entries: [] });
ok(lc.some((c) => /Headroom 2\.20/.test(c.msg)) && lc.some((c) => /No way in/.test(c.msg)), "a 2.8 m storey: headroom 2.2 m under 2.4 m; no way in");
const cnt = P.counts([{ type: "car" }, { type: "car", ev: false }, { type: "dis" }]);
ok(cnt.car === 2 && cnt.dis === 1 && cnt.ev === 2 && cnt.total === 3, "counts by type");
{ const z = P.provision({ flats: [] }); ok(Object.is(z.cars, 0) && Object.is(z.mc, 0) && z.lul === 0, "no flats: 0 cars (not -0)"); }
console.log(fails ? fails + " FAILED" : "all passed");
process.exit(fails ? 1 : 0);
