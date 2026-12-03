// node tests/tempdims.test.mjs - temporary dimensions and snapping
import * as T from "../tempdims.js";
import * as SN from "../snapper.js";
let fails = 0;
const ok = (c, m) => { if (c) console.log("PASS " + m); else { fails++; console.log("FAIL " + m); } };
const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const R = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const edges = (P) => P.map((p, i) => [p, P[(i + 1) % P.length]]);
// a 2 × 3 core in a 20 × 10 plate, 4 m from the west edge
const core = R(4, 2, 6, 5), plate = R(0, 0, 20, 10);
const D = T.dims(core, { ang: 0 }, edges(plate));
const by = Object.fromEntries(D.map((d) => [d.side, d]));
ok(near(by["u-"].len, 4) && near(by["u+"].len, 14) && near(by["v-"].len, 2) && near(by["v+"].len, 5), "the core's four distances: 4, 14, 2, 5");
const mv = T.moveFor(by["u-"], 3);
ok(near(mv[0], -1) && near(mv[1], 0), "typed 3 m to the west edge: moves it 1 m west (toward it)");
// turned 30°: the distances along its frame
const a = Math.PI / 6, rot = ([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const D2 = T.dims(core.map(rot), { ang: a }, edges(plate.map(rot)));
ok(near(D2.find((d) => d.side === "u-").len, 4, 1e-9), "the same in a frame turned 30°");
// another object in between: the nearer face
const D3 = T.dims(core, { ang: 0 }, edges(plate).concat(edges(R(1, 3, 2, 4))));
ok(near(D3.find((d) => d.side === "u-").len, 2), "a column between: 2 m to it");
// snapping
const geo = SN.geoOf([plate], [[7.5, 7.5]], [[[0, 5], [20, 5]]]);
ok(SN.snap([7.4, 7.6], geo, 0.3).kind === "point", "near a point: on it");
const c = SN.snap([0.1, 5.1], geo, 0.3);
ok(c.kind === "point" || (c.kind === "cross" && near(c.p[0], 0) && near(c.p[1], 5)), "where two lines cross: there");
const l = SN.snap([10, 5.2], geo, 0.3);
ok(l.kind === "line" && near(l.p[1], 5), "near a line: on it");
ok(SN.snap([10.23, 7.07], geo, 0.3).kind === "grid", "nothing near: the 0.1 m grid");
const sm = SN.snapMove(core, [-3.85, 0], SN.geoOf([plate]), 0.3);
ok(near(sm.d[0], -4) && near(sm.d[1], 0), "a shape moved near the edge: its corner on it");
console.log(fails ? fails + " FAILED" : "all passed");
process.exit(fails ? 1 : 0);
