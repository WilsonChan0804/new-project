/* node viewer/tests/planstyle.test.mjs - the plan style: presets, patterns, fills */
import * as PS from "../planstyle.js";
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log("FAIL " + m); } else console.log("PASS " + m); };
const W = PS.styleOf(null);
ok(W.preset === "working" && W.mat.rc.pat === "diag" && W.rooms === "warm", "no style: the working preset");
ok(PS.fill(W, "rc", "hp") === "url(#hp-rc)" && /id="hp-rc"/.test(PS.defs(W, "hp")) && /id="hp-blk"/.test(PS.defs(W, "hp")), "working: hatched walls by pattern");
const B = PS.styleOf({ preset: "brochure" });
ok(PS.fill(B, "rc", "hp") === "#1f2226" && PS.defs(B, "hp") === "", "sales brochure: solid walls, no patterns");
const C = PS.styleOf({ preset: "brochure", mat: { rc: { pat: "conc" } }, rooms: "none" });
ok(C.mat.rc.pat === "conc" && C.mat.rc.color === "#1f2226" && C.mat.blk.pat === "solid", "a change over a preset: that material only");
ok(/polygon/.test(PS.defs(C, "fl")) && PS.fill(C, "rc", "fl") === "url(#fl-rc)" && PS.roomFill(C, "LD") === "#ffffff", "concrete drawn as a pattern; rooms white");
for (const p of Object.keys(PS.PATTERNS)) { const s = PS.styleOf({ mat: { rc: { pat: p, scale: 2 } } }); const d = PS.defs(s, "t"); ok((p === "solid" || p === "none") ? !/id="t-rc"/.test(d) : /id="t-rc"/.test(d), `pattern ${p}: ${p === "solid" || p === "none" ? "a plain fill" : "a <pattern>"}`); }
ok(PS.styleOf({ mat: { rc: { color: "red;}<script>" } } }).mat.rc && !/<script>/.test(PS.defs(PS.styleOf({ mat: { rc: { color: "red;}<script>" } } }), "x")), "a colour cannot break out of the SVG");
ok(PS.roomFill(PS.styleOf({ preset: "rayon" }), "BATH") !== PS.roomFill(PS.styleOf({ preset: "rayon" }), "LD"), "Rayon-like: soft fills by room type");
console.log(fails ? fails + " FAILED" : "all passed");
process.exit(fails ? 1 : 0);
