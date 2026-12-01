// node tests/sheetreg.test.mjs - the sheet register card's summary of a preview
import assert from "node:assert/strict";
import { summary } from "../sheetreg.js";

const P = (key, status, f, t, why) => ({ key, status, why, from: { number: f[0], name: f[1] }, to: { number: t[0], name: t[1] } });
let r = summary({ mode: "match", rows: 3, sheets: 3, plan: [
  P("a", "ok", ["S-1", "One"], ["S-2", "One"]), P("b", "ok", ["S-2", "Two"], ["S-1", "Two - East"]),
  P("c", "clash", ["S-3", ""], ["A-101", ""], "a sheet from Revit has this number"), P("d", "unchanged", ["S-4", "Four"], ["S-4", "Four"])],
  unmatched: [{ cur: "Z-1", why: "none" }, { cur: "A-102", why: "revit" }] });
assert.equal(r.changes, 2); assert.equal(r.clashes, 1); assert.equal(r.unchanged, 1);
assert.deepEqual(r.lines.map((l) => l.key), ["c", "a", "b"], "clashes first");
assert.equal(r.lines[2].toName, "Two - East"); assert.ok(r.lines[2].numChanged && r.lines[2].nameChanged);
assert.ok(!r.lines[1].nameChanged);
assert.deepEqual(r.notes, ["Z-1: no sheet of this set has this number.", "A-102: a sheet from Revit - rename it in Revit."]);
assert.equal(r.headline, "2 sheet(s) to rename, 1 with a number already used, 1 unchanged.");
// order mode: more and fewer rows than sheets
r = summary({ mode: "order", rows: 5, sheets: 4, extra_rows: 1, plan: [P("a", "ok", ["S-1", ""], ["P-1", ""])], unmatched: [] });
assert.match(r.notes[0], /1 row\(s\) more/);
r = summary({ mode: "order", rows: 2, sheets: 4, extra_rows: 0, plan: [P("a", "ok", ["S-1", ""], ["P-1", ""])], unmatched: [] });
assert.match(r.notes[0], /the last 2 keep/);
assert.equal(summary({ plan: [] }).headline, "No sheets in this set.");
console.log("all passed");
