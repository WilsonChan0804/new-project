// node tests/ifc.test.mjs - the massing as IFC (2 · Massing's Export)
import * as I from "../ifccore.js";
import * as M from "../massingcore.js";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
let fails = 0;
const ok = (c, m) => { if (c) console.log("PASS " + m); else { fails++; console.log("FAIL " + m); } };

const site = [[-30, -20], [30, -20], [30, 20], [-30, 20]];
const md = { blocks: [
  { id: "p", name: "Podium", fp: M.inset(site, 3), groups: [{ use: "car", n: 1, h: 3.6, below: true }, { use: "lobby", n: 1, h: 6 }, { use: "car", n: 2, h: 4.5 }, { use: "transfer", n: 1, h: 2.5 }] },
  { id: "t", name: "Tower 1 – 塔", on: "p", fp: [[-17.5, -11], [17.5, -11], [17.5, 11], [-17.5, 11]], groups: [{ use: "dom", n: 10, h: 3.15, acc: 92 }] },
  { id: "u", name: "Tower 2", on: "p", fp: [[20, -5], [26, -5], [26, 5], [20, 5]], groups: [{ use: "dom", n: 10, h: 3.15 }] },
] };
const R = I.ifcOf(md, { name: "Test's massing", author: "Tester", level: 5.2, ll: [22.3, 114.17], site, roads: [{ name: "Road 1", kind: "veh", outline: [[-30, -20], [-22, -20], [-22, 20], [-30, 20]] }], now: Date.UTC(2026, 11, 4) });
const T = R.text;
ok(T.startsWith("ISO-10303-21;") && /FILE_SCHEMA\(\('IFC4'\)\)/.test(T) && T.trim().endsWith("END-ISO-10303-21;"), "a STEP file, IFC4");
const st = M.stacks(md).flatMap((x) => x.storeys), heights = new Set(st.map((q) => Math.round(q.z0 * 1000)));
const count = (k) => (T.match(new RegExp("=" + k + "\\(", "g")) || []).length;
ok(count("IFCBUILDINGSTOREY") === heights.size && R.counts.storey === heights.size, `a level a height: ${count("IFCBUILDINGSTOREY")} (${heights.size})`);
ok(count("IFCSLAB") === st.length && count("IFCSPACE") === st.length, `a slab and a space for each storey of each block: ${count("IFCSLAB")} / ${count("IFCSPACE")} (${st.length})`);
ok(count("IFCBUILDINGELEMENTPROXY") === 1, "the road");
ok(/IFCBUILDINGSTOREY\('[^']+',#\d+,'B1',\$,\$,#\d+,\$,'B1 \(-3\.600 m\)',\.ELEMENT\.,-3\.6\)/.test(T), "the basement level at -3.6 m");
ok(/IFCBUILDINGSTOREY\('[^']+',#\d+,'G\/F'/.test(T) && /'3\/F'/.test(T), "levels named G/F, 3/F ...");
// every reference defined, once
const defs = new Set(), refs = new Set();
for (const ln of T.split("\n")) { const m = ln.match(/^#(\d+)=/); if (m) { ok.d = defs.has(m[1]) ? (ok.d || 0) + 1 : ok.d; defs.add(m[1]); } for (const r of ln.replace(/^#\d+=/, "").replace(/'[^']*'/g, "").matchAll(/#(\d+)/g)) refs.add(r[1]); }
ok(!ok.d && [...refs].every((r) => defs.has(r)), `every #reference defined (${defs.size} entities)`);
const ids = [...T.matchAll(/\('([0-9A-Za-z_$]{22})',#/g)].map((m) => m[1]);
ok(ids.length > 50 && new Set(ids).size === ids.length && ids.every((g) => /^[0-3]/.test(g)), `GlobalIds 22 characters and unique (${ids.length})`);
ok(/IFCSITE\('[^']+',#\d+,'Site',\$,\$,#\d+,#\d+,\$,\.ELEMENT\.,\(22,18,0,0\),\(114,10,12,0\),5\.2,\$,\$\)/.test(T), "the site: its latitude, longitude (22°18', 114°10'12\") and level");
ok(/'Test''s massing'/.test(T) && /Tower 1 \\X2\\2013\\X0\\ \\X2\\5854\\X0\\/.test(T), "text escaped: a quote doubled, others as \\X2\\");
ok(/IFCPROPERTYSINGLEVALUE\('GFAPercent',\$,IFCREAL\(92\.\),\$\)/.test(T) && /'LWK_Massing'/.test(T), "LWK_Massing: GFA % 92 on the tower");
ok(I.dms(-22.5) === "(-22,-30,0,0)", "angles as degrees, minutes, seconds, millionths");
// opened by web-ifc (the server's converter: IFC -> fragments), where it is there
const HERE = path.dirname(fileURLToPath(import.meta.url)), conv = path.join(HERE, "..", "..", "server", "tools", "ifc2frag.mjs");
if (fs.existsSync(path.join(HERE, "..", "..", "server", "tools", "ifc", "frags.bundle.cjs"))) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ifct-")), src = path.join(dir, "m.ifc"), out = path.join(dir, "m.frag");
  fs.writeFileSync(src, T);
  const r = spawnSync(process.execPath, [conv, src, out], { encoding: "utf8", timeout: 120000 });
  const last = (r.stdout || "").trim().split("\n").pop();
  ok(r.status === 0 && /"ok":true/.test(last) && fs.statSync(out).size > 1000, "web-ifc reads it and converts it to fragments: " + (r.status === 0 ? last : (r.stderr || "").trim().split("\n").pop()));
  fs.rmSync(dir, { recursive: true, force: true });
} else console.log("SKIP web-ifc: server/tools/ifc not here");
console.log(fails ? fails + " FAILED" : "all passed");
process.exit(fails ? 1 : 0);
