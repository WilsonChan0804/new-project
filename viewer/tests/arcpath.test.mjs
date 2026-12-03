// node tests/arcpath.test.mjs - arcs and fillets for ramps and roads
import * as A from "../arcpath.js";
let fails = 0;
const ok = (c, m) => { if (c) console.log("PASS " + m); else { fails++; console.log("FAIL " + m); } };
const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
// a half circle of radius 5 from (0,0) to (10,0), anticlockwise: bulge 1, through (5,-5)
const semi = [{ p: [0, 0], b: 1 }, { p: [10, 0], b: 0 }];
ok(near(A.length(semi), Math.PI * 5, 1e-9), "a half circle r 5: length 5π");
const S = A.sample(semi, 0.2);
ok(S.every((q) => near(Math.hypot(q[0] - 5, q[1]), 5, 1e-6)) && S.some((q) => near(q[1], -5, 0.05)), "its points on the circle, through (5, -5)");
const m = A.midOf([0, 0], [10, 0], 1);
ok(near(m[0], 5) && near(m[1], -5), "the handle at the arc's middle");
ok(near(A.bulgeThrough([0, 0], [10, 0], [5, -5]), 1) && near(A.bulgeThrough([0, 0], [10, 0], [5, 2.5]), -0.5), "the bulge through a dragged handle");
// an L: (0,0) -> (20,0) -> (20,20), a 6 m fillet at the corner
const f = A.fillet([[0, 0], [20, 0], [20, 20]], [0, 6, 0]);
ok(f.path.length === 4 && near(f.radii[1], 6) && near(f.path[1].p[0], 14) && near(f.path[2].p[1], 6), "an L filleted at 6 m: the arc from (14, 0) to (20, 6)");
ok(near(A.length(f.path), 14 + Math.PI * 6 / 2 + 14, 1e-9), "its length: 14 + a quarter circle + 14");
const arc = A.arcs(f.path)[0];
ok(near(arc.r, 6, 1e-9) && near(arc.c[0], 14) && near(arc.c[1], 6), "the arc's centre (14, 6), radius 6");
const tight = A.fillet([[0, 0], [4, 0], [4, 4]], [0, 10, 0]);
ok(tight.radii[1] < 4.01 && tight.radii[1] > 3.9, "a 10 m radius on 4 m legs: made smaller (" + tight.radii[1].toFixed(2) + ")");
const B = A.band(A.sample(f.path, 0.5), 6);
ok(B.length > 10, "a band round it");
ok(near(A.nearest(A.sample(semi, 0.1), [5, -8]).d, 3, 0.02), "the nearest point on the arc");
console.log(fails ? fails + " FAILED" : "all passed");
process.exit(fails ? 1 : 0);
