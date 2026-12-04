/* The massing as an IFC file (IFC4, metres), for Revit or Archicad: as Nemetschek Creator hands its massing to Archicad.
 * Pure: tested in tests/ifc.test.mjs. The same writing as server/sbd/ifcwrite.py (GlobalIds, text, the header), with
 * the storeys as levels, a slab and a space on each storey of each block, and the site.
 *
 *   ifcOf(md, o) -> {text (the IFC file), counts: {storey, slab, space, proxy}}
 *     md: the massing in metres about the site's centre (x east, y north; sitemass model())
 *     o:  {name, author, level (mPD of the site), ll ([lat, lng] of the centre), site ([[x, y]]),
 *          roads: [{name, kind, outline: [[x, y]]}], slab (m, 0.2)}
 *   Levels: one IfcBuildingStorey a height (every block's storeys at that height on it), Elevation above the site;
 *   on each: an IfcSlab (.FLOOR.) of the plate, an IfcSpace of the storey over it with LWK_Massing (use, class, GFA,
 *   GFA %, concession, storey height); the site's boundary its footprint, its latitude, longitude and level.
 */
import * as M from "./massingcore.js";

const CH = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";
/* an IFC GlobalId: 22 characters, 128 random bits in base 64 */
export function guid(rand = Math.random) {
  let out = CH[Math.floor(rand() * 4)];
  for (let i = 1; i < 22; i++) out += CH[Math.floor(rand() * 64)];
  return out;
}
/* IFC text: ASCII, quotes doubled, anything else as \X2\ escapes */
export function s(t) {
  let out = "";
  for (const c of String(t == null ? "" : t)) {
    const k = c.codePointAt(0);
    if (c === "'") out += "''"; else if (c === "\\") out += "\\\\"; else if (k >= 32 && k < 127) out += c;
    else if (k > 0xffff) { const u = c.charCodeAt(0), l = c.charCodeAt(1); out += `\\X2\\${u.toString(16).toUpperCase().padStart(4, "0")}${l.toString(16).toUpperCase().padStart(4, "0")}\\X0\\`; }
    else out += `\\X2\\${k.toString(16).toUpperCase().padStart(4, "0")}\\X0\\`;
  }
  return out;
}
const f = (v) => { const x = Math.round(Number(v) * 10000) / 10000; const t = String(x === 0 ? 0 : x); return /[.eE]/.test(t) ? t : t + "."; };
/* degrees as an IFC compound plane angle: (degrees, minutes, seconds, millionths of a second) */
export function dms(deg) {
  const sg = deg < 0 ? -1 : 1, a = Math.abs(deg), d = Math.floor(a), m = Math.floor((a - d) * 60), sec = (a - d - m / 60) * 3600, si = Math.floor(sec), mi = Math.round((sec - si) * 1e6);
  return `(${sg * d},${sg * m},${sg * si},${sg * mi})`;
}
const signed = (P) => { let a = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; };
const levelName = (st) => (st.below ? st.no : st.no == null ? "Transfer" : st.no === 1 ? "G/F" : `${st.no - 1}/F`);

export function ifcOf(md, o = {}) {
  const L = [], add = (txt) => { L.push(`#${L.length + 1}=${txt};`); return `#${L.length}`; };
  const slab = o.slab == null ? 0.2 : Number(o.slab), now = Math.floor((o.now || Date.now()) / 1000);
  const person = add(`IFCPERSON($,'${s(o.author || "LWK")}',$,$,$,$,$,$)`);
  const org = add(`IFCORGANIZATION($,'LWK + PARTNERS',$,$,$)`);
  const po = add(`IFCPERSONANDORGANIZATION(${person},${org},$)`);
  const app = add(`IFCAPPLICATION(${org},'1','LWK Viewer Site study','LWKSITE')`);
  const oh = add(`IFCOWNERHISTORY(${po},${app},$,.ADDED.,$,$,$,${now})`);
  const O0 = add("IFCCARTESIANPOINT((0.,0.,0.))"), Z = add("IFCDIRECTION((0.,0.,1.))"), X = add("IFCDIRECTION((1.,0.,0.))");
  const A3 = add(`IFCAXIS2PLACEMENT3D(${O0},${Z},${X})`);
  const ctx = add(`IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,${A3},$)`);
  const body = add(`IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,${ctx},$,.MODEL_VIEW.,$)`);
  const foot = add(`IFCGEOMETRICREPRESENTATIONSUBCONTEXT('FootPrint','Model',*,*,*,*,${ctx},$,.PLAN_VIEW.,$)`);
  const units = add(`IFCUNITASSIGNMENT((${add("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)")},${add("IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)")},${add("IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)")},${add("IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)")}))`);
  const proj = add(`IFCPROJECT('${guid()}',${oh},'${s(o.name || "Site study massing")}',$,$,$,$,(${ctx}),${units})`);
  const plSite = add(`IFCLOCALPLACEMENT($,${A3})`);
  // a closed polyline (its first point again at the end) and a profile of it
  const poly = (P, z) => { const Q = signed(P) < 0 ? P.slice().reverse() : P; const pts = [...Q, Q[0]].map((p) => add(z == null ? `IFCCARTESIANPOINT((${f(p[0])},${f(p[1])}))` : `IFCCARTESIANPOINT((${f(p[0])},${f(p[1])},${f(z)}))`)); return add(`IFCPOLYLINE((${pts.join(",")}))`); };
  const solid = (P, depth) => add(`IFCEXTRUDEDAREASOLID(${add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,${poly(P)})`)},${A3},${Z},${f(depth)})`);
  const shape = (P, depth) => add(`IFCPRODUCTDEFINITIONSHAPE($,$,(${add(`IFCSHAPEREPRESENTATION(${body},'Body','SweptSolid',(${solid(P, depth)}))`)}))`);
  const at = (rel, z) => add(`IFCLOCALPLACEMENT(${rel},${add(`IFCAXIS2PLACEMENT3D(${add(`IFCCARTESIANPOINT((0.,0.,${f(z)}))`)},${Z},${X})`)})`);
  const site = o.site && o.site.length >= 3 ? o.site : null;
  const siteRep = site ? add(`IFCPRODUCTDEFINITIONSHAPE($,$,(${add(`IFCSHAPEREPRESENTATION(${foot},'FootPrint','Curve2D',(${poly(site)}))`)}))`) : "$";
  const ll = o.ll || null, lev = o.level == null || o.level === "" || isNaN(Number(o.level)) ? null : Number(o.level);
  const siteE = add(`IFCSITE('${guid()}',${oh},'Site',$,$,${plSite},${siteRep},$,.ELEMENT.,${ll ? dms(ll[0]) : "$"},${ll ? dms(ll[1]) : "$"},${lev == null ? "$" : f(lev)},$,$)`);
  const plB = add(`IFCLOCALPLACEMENT(${plSite},${A3})`);
  const bld = add(`IFCBUILDING('${guid()}',${oh},'${s(o.name || "Site study massing")}',$,$,${plB},$,$,.ELEMENT.,${lev == null ? "$" : f(lev)},$,$)`);
  add(`IFCRELAGGREGATES('${guid()}',${oh},$,$,${proj},(${siteE}))`);
  add(`IFCRELAGGREGATES('${guid()}',${oh},$,$,${siteE},(${bld}))`);
  // the levels: one a height (mm), named by the first storey there
  const st = M.stacks(md), names = Object.fromEntries((md.blocks || []).map((b) => [b.id, b.name || "Block"]));
  const levels = new Map();
  for (const x of st) for (const q of x.storeys) {
    const k = Math.round(q.z0 * 1000);
    if (!levels.has(k)) levels.set(k, { z: q.z0, name: levelName(q), items: [] });
    levels.get(k).items.push(q);
  }
  const keys = [...levels.keys()].sort((a, b) => a - b), storeyEs = [], counts = { storey: 0, slab: 0, space: 0, proxy: 0 };
  const label = (q) => (M.USES[q.use] || { label: q.use }).label;
  for (const k of keys) {
    const lv = levels.get(k), plS = at(plB, lv.z);
    const se = add(`IFCBUILDINGSTOREY('${guid()}',${oh},'${s(lv.name)}',$,$,${plS},$,'${s(`${lv.name} (${lv.z >= 0 ? "+" : ""}${lv.z.toFixed(3)} m)`)}',.ELEMENT.,${f(lv.z)})`);
    storeyEs.push(se); counts.storey++;
    const els = [], spaces = [];
    for (const q of lv.items) {
      if (!q.fp || q.fp.length < 3) continue;
      const nm = `${names[q.block] || "Block"} · ${lv.name} · ${label(q)}`;
      const sl = add(`IFCSLAB('${guid()}',${oh},'${s(nm)}',$,'Massing slab',${at(plS, 0)},${shape(q.fp, Math.min(slab, Math.max(0.05, q.h)))},$,.FLOOR.)`);
      els.push(sl); counts.slab++;
      const hs = Math.max(0.05, q.h - slab);
      const sp = add(`IFCSPACE('${guid()}',${oh},'${s(label(q))}',$,'${s(q.use)}',${at(plS, Math.min(slab, q.h - 0.05))},${shape(q.fp, hs)},'${s(nm)}',.ELEMENT.,.SPACE.,$)`);
      spaces.push(sp); counts.space++;
      const P = [["Use", `IFCLABEL('${s(label(q))}')`], ["UseKey", `IFCIDENTIFIER('${s(q.use)}')`], ["Class", `IFCLABEL('${q.cls === "dom" ? "Domestic" : "Non-domestic"}')`],
        ["Block", `IFCLABEL('${s(names[q.block] || "")}')`], ["Storey", `IFCLABEL('${s(lv.name)}')`], ["StoreyHeight", `IFCLENGTHMEASURE(${f(q.h)})`],
        ["PlateArea", `IFCAREAMEASURE(${f(q.area)})`], ["GFA", `IFCAREAMEASURE(${f(q.gfa)})`], ["GFAPercent", `IFCREAL(${f(q.area ? q.gfa / q.area * 100 : 0)})`], ["Concession", `IFCAREAMEASURE(${f(q.conc)})`]];
      const props = P.map(([n, v]) => add(`IFCPROPERTYSINGLEVALUE('${n}',$,${v},$)`));
      const ps = add(`IFCPROPERTYSET('${guid()}',${oh},'LWK_Massing',$,(${props.join(",")}))`);
      add(`IFCRELDEFINESBYPROPERTIES('${guid()}',${oh},$,$,(${sp},${sl}),${ps})`);
    }
    if (els.length) add(`IFCRELCONTAINEDINSPATIALSTRUCTURE('${guid()}',${oh},$,$,(${els.join(",")}),${se})`);
    if (spaces.length) add(`IFCRELAGGREGATES('${guid()}',${oh},$,$,${se},(${spaces.join(",")}))`);
  }
  if (storeyEs.length) add(`IFCRELAGGREGATES('${guid()}',${oh},$,$,${bld},(${storeyEs.join(",")}))`);
  // the roads, EVA and footpaths on the site: 0.1 m thick
  const rs = [];
  for (const r of o.roads || []) {
    if (!r.outline || r.outline.length < 3) continue;
    rs.push(add(`IFCBUILDINGELEMENTPROXY('${guid()}',${oh},'${s(r.name || "Road")}',$,'${s(r.kind || "road")}',${at(plSite, 0)},${shape(r.outline, 0.1)},$,.ELEMENT.)`)); counts.proxy++;
  }
  if (rs.length) add(`IFCRELCONTAINEDINSPATIALSTRUCTURE('${guid()}',${oh},$,$,(${rs.join(",")}),${siteE})`);
  const file = s(o.file || "massing.ifc"), when = new Date(now * 1000).toISOString().slice(0, 19);
  const head = `ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION(('ViewDefinition [ReferenceView]'),'2;1');\nFILE_NAME('${file}','${when}',('${s(o.author || "")}'),('LWK + PARTNERS'),'LWK Viewer','LWK Viewer Site study','');\nFILE_SCHEMA(('IFC4'));\nENDSEC;\nDATA;\n`;
  return { text: head + L.join("\n") + "\nENDSEC;\nEND-ISO-10303-21;\n", counts };
}
