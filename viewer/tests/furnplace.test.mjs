// node tests/furnplace.test.mjs - furniture clear of the doors, a way through
import * as U from "../unitcore.js";
import * as FP from "../furnplace.js";
import { TEMPLATES } from "../unittables.js";
import { REFS } from "../unitrefs.js";
let fails = 0;
const ok = (c, m) => { if (c) console.log("PASS " + m); else { fails++; console.log("FAIL " + m); } };
const R = (id, kind, x, y, w, h, o) => Object.assign({ id, kind, name: id, x, y, w, h }, o || {});

// a one-bedroom: the living room with the entrance, the bedroom and bath off it; the sofa dropped across the bedroom door
const u = { wall: 0.15, party: 0.15, part: 0.1, facade: "n", partySides: [], extras: [],
  rooms: [R("l", "LD", 0, 0, 4, 3.4), R("m", "MBR", 4, 0, 3, 3.4), R("b", "BATH", 0, 3.4, 1.8, 1.6), R("h", "LOBBY", 1.8, 3.4, 1.2, 1.6, { space: "l" })],
  doors: [{ room: "h", side: "s", at: 0.2, w: 0.9, entry: true }, { room: "m", side: "w", at: 2.3, w: 0.8, hinge: "end" }, { room: "b", side: "e", at: 0.05, w: 0.7 }],
  fixtures: [{ kind: "sofa", x: 3.0, y: 2.4, w: 0.85, h: 2.0, rot: 90 }, { kind: "bed", x: 4.1, y: 1.9, w: 1.9, h: 1.5, rot: 270 }, { kind: "dining", x: 0.4, y: 0.4, w: 1.2, h: 0.8, rot: 0 },
    { kind: "wc", x: 1.3, y: 4.3, w: 0.4, h: 0.65, rot: 180 }, { kind: "shower", x: 0.1, y: 3.5, w: 0.9, h: 0.9, rot: 0 }] };
const before = U.layoutChecks(u).filter((c) => c.k === "door").length + FP.routeChecks(u).length;
ok(before > 0, `the sofa across the bedroom door: the checks say so (${before})`);
const r = FP.placeFurniture(u);
const v = Object.assign({}, u, { fixtures: r.fixtures });
const doorC = U.layoutChecks(v).filter((c) => c.k === "door"), routeC = FP.routeChecks(v);
ok(doorC.length === 0, "re-arranged: no door swings into furniture, 600 mm in front of each door: " + doorC.map((c) => c.msg).join(" | "));
ok(routeC.length === 0, "re-arranged: a 600 mm way from the entrance to every door and a side of the bed: " + routeC.map((c) => c.msg).join(" | "));
ok(r.fixtures.filter((f) => f.kind === "wc" || f.kind === "shower").every((f) => u.fixtures.some((g) => g.kind === f.kind && g.x === f.x && g.y === f.y)), "the fittings stay where they were");
ok(r.fixtures.length === u.fixtures.length, "nothing lost");
const CB = FP.clearBoxes(u);
ok(r.fixtures.filter((f) => f.kind === "bed").every((f) => { const b = CB.get("m"); return f.x >= b.x0 - 1e-6 && f.x + f.w <= b.x1 + 1e-6 && f.y >= b.y0 - 1e-6 && f.y + f.h <= b.y1 + 1e-6; }), "the bed inside the bedroom's walls");
// a piece kept by hand stays
const kept = JSON.parse(JSON.stringify(u)); kept.fixtures[0].fixed = true;
ok(FP.placeFurniture(kept).fixtures.some((f) => f.kind === "sofa" && f.x === 3.0 && f.y === 2.4), "a piece marked kept is not moved");
// fresh: a bedroom with nothing gets a bed and wardrobe, clear of its door
const fresh = Object.assign({}, u, { fixtures: u.fixtures.filter((f) => f.kind === "wc" || f.kind === "shower") });
const rf = FP.placeFurniture(fresh, { fresh: true });
ok(rf.fixtures.some((f) => /^bed/.test(f.kind)) && rf.fixtures.some((f) => f.kind === "sofa"), "fresh: a bed in the bedroom, a sofa in the living room");
ok(FP.routeChecks(Object.assign({}, fresh, { fixtures: rf.fixtures })).length === 0, "fresh: a way through");
// the templates: re-arranging never makes it worse, and quick
for (const [k, t0] of Object.entries(Object.assign({}, TEMPLATES, REFS))) {
  const t = JSON.parse(JSON.stringify(t0)); if (!t.fixtures) continue;
  const b0 = U.layoutChecks(t).filter((c) => c.k === "door").length + FP.routeChecks(t).length;
  const t1 = Date.now(), q = FP.placeFurniture(t), ms = Date.now() - t1, w = Object.assign({}, t, { fixtures: q.fixtures });
  const b1 = U.layoutChecks(w).filter((c) => c.k === "door").length + FP.routeChecks(w).length;
  ok(b1 <= b0 && ms < 1500 && q.fixtures.length === t.fixtures.length, `${k}: ${b0} → ${b1} door / way checks, ${ms} ms`);
}
console.log(fails ? fails + " FAILED" : "all passed");
process.exit(fails ? 1 : 0);
