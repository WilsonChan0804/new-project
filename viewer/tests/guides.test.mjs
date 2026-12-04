// node tests/guides.test.mjs - reference lines (guides) and the snapping that uses them
import * as G from "../guides.js";
import * as SN from "../snapper.js";
let fails = 0;
const ok = (c, m) => { if (c) console.log("PASS " + m); else { fails++; console.log("FAIL " + m); } };
const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;

// an offset line: 5 m from the edge (0,0)-(10,0), on the side of the point clicked
const g = G.offsetLine([[0, 0], [10, 0]], 5, [3, 7]);
ok(near(g.a[1], 5) && near(g.b[1], 5) && near(G.distTo(g), 5), "offset 5 m to the side clicked (above)");
const g2 = G.offsetLine([[0, 0], [10, 0]], 5, [3, -1]);
ok(near(g2.a[1], -5) && near(G.distTo(g2), -5), "and below when clicked below");
ok(near(G.setDist(g, 2.4).a[1], 2.4) && near(G.setDist(g2, 2.4).a[1], -2.4), "its distance typed: 2400 mm, on the side it is");
ok(near(G.moveBy(g, 1).a[1], 6), "moved across by 1 m");
// clipped across a box; where guides cross
const c = G.clip(G.through([0, 0], [1, 1]), [-10, -5, 10, 5]);
ok(c && near(c[0][0], -5) && near(c[1][0], 5), "a 45° line clipped to a 20 x 10 box: from (-5, -5) to (5, 5)");
ok(G.clip(G.through([0, 20], [1, 20]), [-10, -5, 10, 5]) === null, "a line missing the box: none");
const X = G.crossings([g, G.through([4, -100], [4, 100])], [[[0, 1], [10, 1]]]);
ok(X.some((p) => near(p[0], 4) && near(p[1], 5)) && X.some((p) => near(p[0], 4) && near(p[1], 1)), "crossings: the two guides, and a guide with an edge");
// snapped to: the guide, where it crosses
const geo = SN.merge(SN.geoOf([], [], []), (() => { const t = G.toSnap([g, G.through([4, -100], [4, 100])], [-20, -20, 20, 20]); return { pts: t.pts, lines: t.lines }; })());
const s1 = SN.snap([4.1, 5.05], geo, 0.3, 0.1);
ok(s1.kind === "point" && near(s1.p[0], 4) && near(s1.p[1], 5), "a point near where the guides cross: snapped to it");
const s2 = SN.snap([7.3, 5.12], geo, 0.3, 0.1);
ok(s2.kind === "line" && near(s2.p[1], 5), "a point near the guide: onto it");
// the middle of an edge, the perpendicular from the point drawn from
const ge = SN.geoOf([[[0, 0], [10, 0], [10, 6], [0, 6]]], [], [], { mid: true });
const s3 = SN.snap([5.1, 0.1], ge, 0.3, 0.1);
ok(s3.kind === "mid" && near(s3.p[0], 5) && near(s3.p[1], 0), "the middle of an edge");
const s4 = SN.snap([3.15, 6.1], SN.geoOf([], [], [[[0, 6], [10, 6]]]), 0.3, 0.1, [3, 20]);
ok(s4.kind === "perp" && near(s4.p[0], 3) && near(s4.p[1], 6), "square to a line from the point drawn from");
ok(near(G.ortho([0, 0], [10, 1])[1], 0) && near(G.ortho([0, 0], [7, 6.5])[0], G.ortho([0, 0], [7, 6.5])[1]), "Shift: held to 0°, 45°");
const ne = G.nearestEdge([[[0, 0], [10, 0], [10, 6], [0, 6]]], [], [9.9, 3], 0.3);
ok(ne && near(ne.seg[0][0], 10) && near(ne.d, 0.1), "the edge nearest a point (for Offset)");
console.log(fails ? fails + " FAILED" : "all passed");
process.exit(fails ? 1 : 0);
