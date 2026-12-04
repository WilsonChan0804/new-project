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
// ---- the aisle-driven car park (2027-04-26)
{
  const L = [[0, 0], [60, 0], [60, 25], [30, 25], [30, 45], [0, 45]];
  ok(P.parseSpacings("8.1x3, 7.5").join() === "8.1,8.1,8.1,7.5", "grid spacings: 8.1x3, 7.5");
  const g = { on: true, o: [0, 0], ang: 0, xs: [8.1, 8.1], ys: [8.1], col: [0.6, 0.6], colsOff: ["1,1"] };
  const C = P.columns(g, [{ at: [20, 20] }]);
  ok(C.length === 3 * 2 - 1 + 1 && C.some((c) => c.extra), "columns at the grid's crossings, one omitted, one extra");
  const g2 = Object.assign({}, g, { o: [1, 2] });
  ok(P.columns(g2)[0].at[0] === 1 && P.columns(g2)[0].at[1] === 2, "the setting-out point moved: the columns with it");
  const E = P.extentFromPlate([[0, 0], [40, 0], [40, 30], [0, 30]], 0.5);
  ok(Math.abs(P.area(E) - 39 * 29) < 1e-6, "the area from the plate, 0.5 m in");
  const grid = { on: true, o: [0, 0], ang: 0, xs: P.parseSpacings("8.1x8"), ys: P.parseSpacings("8.1x6"), col: [0.6, 0.6] }, cols = P.columns(grid).map((c) => c.pts);
  const A = P.autoAisles([L], { angle: 0, way: 1, obstacles: cols, entries: [{ at: [60, 12] }], grid });
  const rows = P.layoutRows({ extents: [L], obstacles: cols, aisles: A.aisles });
  const per = P.area(L) / rows.stalls.length;
  ok(rows.stalls.length > 40 && per > 22 && per < 40, `an L-shaped area with a grid: ${rows.stalls.length} stalls, ${per.toFixed(1)} m² a stall`);
  ok(!rows.stalls.some((s) => cols.some((c) => P.convexOverlap(c, s.pts, 0.01))), "no stall on a column");
  ok(P.reach({ bays: rows.stalls, aisles: rows.bands.map((b) => ({ pts: b })), entries: [[[59.5, 10], [61, 10], [61, 14], [59.5, 14]]] }).lost.length === 0, "every stall reached from the entry");
  // reflow: a motorcycle in place of the first car, the next cars move up 1.5 m
  const a0 = JSON.parse(JSON.stringify(A.aisles[0])), one = (x) => P.layoutRows({ extents: [L], aisles: [x] }).stalls.filter((q) => q.side === "l");
  const r0 = one(a0); a0.sides.l.items = [{ type: "mc" }, { type: "car" }];
  const r1 = one(a0), d0 = Math.hypot(r0[1].pts[0][0] - r0[0].pts[0][0], r0[1].pts[0][1] - r0[0].pts[0][1]), d1 = Math.hypot(r1[1].pts[0][0] - r1[0].pts[0][0], r1[1].pts[0][1] - r1[0].pts[0][1]);
  ok(r1[0].type === "mc" && Math.abs(d0 - 2.5) < 1e-6 && Math.abs(d1 - 1) < 1e-6, "a motorcycle in place of a car: the next car 1.0 m on, not 2.5");
  a0.sides.l.items = [{ gap: 2.5 }]; const r2 = one(a0);
  ok(Math.abs(Math.hypot(r2[0].pts[0][0] - r0[0].pts[0][0], r2[0].pts[0][1] - r0[0].pts[0][1]) - 2.5) < 0.06, "a gap: the row starts one stall on");
  // angled stalls: 60°, a 4.2 m aisle (APP-111 Table 1)
  ok(Math.abs(P.aisleFor(60).want - 4.2) < 1e-9 && Math.abs(P.aisleFor(90, 2).want - 7.5) < 1e-9, "the aisle for 60° 4.2 m, two-way 90° 7.5 m");
  const z = P.stallSize("car", 60);
  ok(Math.abs(z.pitch - 2.5 / Math.sin(Math.PI / 3)) < 1e-9 && Math.abs(z.depth - (5 * Math.sin(Math.PI / 3) + 2.5 * 0.5)) < 1e-9, "a 60° stall: pitch 2.89 m, depth 5.58 m");
  // ramps with arcs: length, the inner radius, a fitted gradient
  const rp = { kind: "straight", dz: 3.6, w: 3.5, path: [{ p: [0, 0], b: 0 }, { p: [10, 0], b: Math.tan(Math.PI / 8) }, { p: [16, 6], b: 0 }, { p: [16, 12], b: 0 }] };
  const rg = P.rampChecks2(rp);
  ok(rg.geom.arcs.length === 1 && Math.abs(rg.geom.arcs[0].r - 6) < 1e-6 && rg.checks.some((c) => /inner radius 4\.3/.test(c.msg)), "a ramp turning on a 6 m arc: inner radius 4.25 m, under 5.5 m");
  const ft = P.fitToGradient(rp, 7);
  ok(Math.abs(P.rampGeom(ft).len - 25.2) < 5e-3, "fitted to 1:7: 25.2 m long (" + P.rampGeom(ft).len.toFixed(2) + ")");
  const rq = { kind: "straight", dz: 3.6, w: 3.5, path: [{ p: [0, 0], b: 0 }, { p: [20, 0], b: Math.tan(Math.PI / 8) }, { p: [32, 12], b: 0 }] }, fq = P.fitToGradient(rq, 7);
  ok(Math.abs(P.rampGeom(fq).len - 25.2) < 5e-3 && P.rampGeom(fq).arcs.length === 1 && Math.abs(P.rampGeom(fq).arcs[0].r - 12) < 0.01, "too long, ending on an arc: the arc shortened, its radius kept (" + P.rampGeom(fq).len.toFixed(2) + " m)");
  // the dashboard
  const db = P.dashboard([{ key: "a", name: "B1", stalls: [{ type: "car" }, { type: "dis" }, { type: "car", ev: false }], area: 300 }, { key: "b", name: "G/F", stalls: [{ type: "mc" }], area: 100 }]);
  ok(db.tot.total === 4 && db.tot.car === 2 && db.tot.ev === 3 && Math.abs(db.per - 100) < 1e-9 && db.rows[0].c.dis === 1, "the dashboard: 4 stalls, 2 cars, 3 EV-enabled, 100 m² a stall");
}
// the grid edited as Revit's: a line moved (only its neighbours' spacings change), added, deleted, a spacing typed, turned, fitted
{
  const g = { on: true, o: [0, 0], ang: 0, xs: "8.1x4", ys: "8x2", col: [0.6, 0.6], colsOff: ["3,1"], colSize: { "4,2": [0.8, 0.8] } };
  const m = P.gridMoveLine(g, "u", 2, 1);
  ok(m.xs.join() === "8.1,9.1,7.1,8.1" && Math.abs(P.gridLines(m).u[3] - 24.3) < 1e-9, "line 3 moved 1 m: the spacings either side 9.1 and 7.1, line 4 where it was");
  const m0 = P.gridMoveLine(g, "u", 0, 1);
  ok(Math.abs(m0.o[0] - 1) < 1e-9 && m0.xs[0] === 7.1 && P.gridLines(m0).u[1] + 1 === 8.1, "line 1 moved: the setting-out point with it, line 2 stays");
  ok(P.gridSpacing(g, "u", 1, 7.5).xs.join() === "8.1,7.5,8.1,8.1", "a spacing typed: 7.5 m");
  const a = P.gridAddLine(g, "u", "end"), b = P.gridAddLine(g, "u", "start"), h = P.gridAddLine(g, "u", 1);
  ok(a.xs.length === 5 && b.xs.length === 5 && b.o[0] === -8.1 && b.colsOff[0] === "4,1" && b.colSize["5,2"], "a bay added at the end, and at the start (the crossings re-numbered)");
  ok(h.xs.join() === "8.1,4.05,4.05,8.1,8.1" && h.colsOff[0] === "4,1", "a line half-way: 4.05 m either side");
  const dl = P.gridDelLine(g, "u", 3);
  ok(dl.xs.join() === "8.1,8.1,16.2" && !dl.colsOff.length && dl.colSize["3,2"], "line 4 deleted: its spacings one 16.2 m, its omitted column gone");
  const r = P.gridRotate(Object.assign({}, g, { o: [10, 0] }), 90, [0, 0]);
  ok(Math.abs(r.ang - 90) < 1e-9 && Math.abs(r.o[0]) < 1e-9 && Math.abs(r.o[1] - 10) < 1e-9, "turned 90° about (0, 0): its setting-out point to (0, 10)");
  const C = P.columns(g), own = C.find((c) => c.key === "4,2");
  ok(own && own.w === 0.8 && C.find((c) => c.key === "0,0").w === 0.6 && !C.find((c) => c.key === "3,1"), "a column of its own size (0.8 m), one omitted");
  const f = P.gridFit({ ang: 0 }, [[[0, 0], [60, 0], [60, 25], [30, 25], [30, 45], [0, 45]]]);
  ok(f.on && f.xs.length === 8 && f.ys.length === 6 && f.o[0] === 0 && f.o[1] === 0, "fitted to the L-shaped area: 8 x 6 bays of 8.1 m from its corner");
  // the level turned: the grid, the aisles (their rows with them), the free stalls, the extra columns, the fill's angle
  const d = { grid: g, aisles: [{ path: [[0, 10], [40, 10]], w: 6, way: 1, sides: { l: { angle: 90, stall: "car", items: [], fill: true }, r: { angle: 90, stall: "car", items: [], fill: true } } }], free: [{ pts: [[50, 0], [52.5, 0], [52.5, 5], [50, 5]], type: "car" }], cols: [{ at: [5, 5] }], fill: { angle: 0 } };
  const t = P.rotateLevel(d, 90, [0, 0]);
  ok(Math.abs(t.grid.ang - 90) < 1e-9 && Math.abs(t.aisles[0].path[1][0] + 10) < 1e-9 && Math.abs(t.aisles[0].path[1][1] - 40) < 1e-9 && t.fill.angle === 90, "turned 90°: the grid and the aisle with it, the fill's angle 90°");
  const s0 = P.layoutRows({ aisles: d.aisles }).stalls[0].pts[0], s1 = P.layoutRows({ aisles: t.aisles }).stalls[0].pts[0];
  ok(Math.abs(s1[0] + s0[1]) < 1e-6 && Math.abs(s1[1] - s0[0]) < 1e-6, "its first stall turned with it (x, y) -> (-y, x)");
  ok(Math.abs(t.free[0].pts[0][1] - 50) < 1e-9 && Math.abs(t.cols[0].at[0] + 5) < 1e-9 && t.cols[0].ang === 90, "the free stall and the extra column turned");
}
console.log(fails ? fails + " FAILED" : "all passed");
process.exit(fails ? 1 : 0);
