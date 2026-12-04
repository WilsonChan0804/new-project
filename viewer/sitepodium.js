/* Site study, stage 5: the podium and its car park. Each level of the blocks
 * on the ground (the basement, the ground, the podium floors) and the open
 * site at ground level: the car park's areas (any polygon, from the plate or
 * traced), its entries, the cores (the tower's carried down, or drawn), the
 * structural grid and its columns, the aisles (each side a row of stalls,
 * re-laid on every edit), ramps on a centre line with arcs, and the checks
 * (APP-111, BFA 2008), the provision (HKPSG Ch. 8) and the GFA disregarded
 * (APP-2 para 18). The geometry and the rules: parkcore.js, arcpath.js,
 * snapper.js, tempdims.js.
 */
import * as P from "./parkcore.js";
import * as M from "./massingcore.js";
import * as RC from "./roadcore.js";
import * as UC from "./unitcore.js";
import * as FL from "./sitefloor.js";
import * as PZ from "./planzoom.js";
import * as AP from "./arcpath.js";
import * as SN from "./snapper.js";
import * as TD from "./tempdims.js";
import * as GD from "./guides.js";
import * as PT from "./plantools.js";
import { toast } from "./tasks-util.js";

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const f0 = (x) => (x == null || isNaN(x) ? "–" : Math.round(x).toLocaleString("en-GB"));
const f1 = (x) => (x == null || isNaN(x) ? "–" : Number(x).toLocaleString("en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
const f2 = (x) => (x == null || isNaN(x) ? "–" : Number(x).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const R3 = (v) => Math.round(v * 1000) / 1000;
const RP = (p) => [R3(p[0]), R3(p[1])];
let C = null, ON = false, TOOL = "select", DRAG = null, DRAW = null, HIST = [], HI = -1, SNAPON = true;
let OFFS = null;           // the Offset tool: the edge picked {seg, at}, waiting for its distance
let OFFV = 5000;           // the last offset typed (mm)
let MOUSE = null;          // where the pointer is on the plan (metres)
let SEL = [];              // [{t, i}] - t: stall | aisle | core | col | gcol | obst | ramp | ext | entry | grid
let LAST = null;           // the last drawn level's derived figures: {l, d, rows, cols, obs, ...}
const ZM = PZ.create();
let SC = 4, OX = 0, OY = 0, VIEWKEY = "";

export function init(ctx) {
  C = ctx;
  const host = $("#st-pplan");
  for (const el of [$("#st-ppanel"), $("#st-pright"), host]) if (el) { el.addEventListener("change", onChange); el.addEventListener("click", onClick); }
  wirePlan(host);
  document.addEventListener("keydown", (ev) => {
    if (!ON || ev.target.closest("input,select,textarea")) return;
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "z") { ev.preventDefault(); return undo(ev.shiftKey ? 1 : -1); }
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "y") { ev.preventDefault(); return undo(1); }
    if (ev.key === "Escape") { if (DRAW && DRAW.pts.length) { DRAW.pts = []; DRAW.hover = null; return draw(); } DRAW = null; OFFS = null; TOOL = "select"; SEL = []; DRAG = null; return render(); }
    if (ev.key === "Enter" && DRAW) { ev.preventDefault(); return finishDraw(); }
    if ((ev.key === "Delete" || ev.key === "Backspace") && SEL.length && C.can()) { ev.preventDefault(); return delSel(); }
    const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[ev.key];
    if (k && SEL.length && C.can()) { ev.preventDefault(); const s = ev.shiftKey ? 1 : 0.1; moveSel([k[0] * s, k[1] * s]); return changed(); }
  });
}
export function show(on) {
  ON = on;
  $("#st-ppanel").hidden = !on; $("#st-pplan").hidden = !on;
  document.body.classList.toggle("st-podium", on);
  if (on) { if (!HIST.length) snap(); render(); }
}
export function refresh() { if (ON) render(); }

/* ---------- the data: study.podium = {levels: {key: Level}, prov, slab, sel} */
function store() {
  const s = C.study();
  const p = s.podium = s.podium && typeof s.podium === "object" ? s.podium : {};
  p.levels = p.levels && typeof p.levels === "object" ? p.levels : {};
  p.prov = Object.assign({ gps: 5.5, rail: false, mcPct: 5, retailPer: 200, officePer: 175 }, p.prov || {});
  if (p.slab == null) p.slab = 0.6;
  p.guides = Array.isArray(p.guides) ? p.guides : [];   // the reference lines: the site's metres, all levels
  if (p.guidesOn == null) p.guidesOn = true;
  return p;
}
function lvData(key) {
  const p = store(), d = p.levels[key] = p.levels[key] || {};
  for (const k of ["extents", "entries", "cores", "cols", "aisles", "free", "ramps", "obst"]) if (!Array.isArray(d[k])) d[k] = [];
  d.fill = Object.assign({ angle: 0, way: 1, th: 90, stall: "car", cross: "start" }, d.fill || {});
  d.grid = Object.assign({ on: false, o: [0, 0], ang: 0, xs: "8.1x6", ys: "8.1x4", col: [0.6, 0.6], colsOff: [] }, d.grid || {});
  migrate(d);
  return d;
}
/* the first form (rectangles and stalls placed): areas, stalls left where they were, aisles with no rows, ramps on a centre line */
function migrate(d) {
  if (Array.isArray(d.zones) && d.zones.length) { for (const z of d.zones) d.extents.push({ pts: z.pts, src: "draw" }); }
  delete d.zones;
  if (Array.isArray(d.bays) && d.bays.length) { for (const b of d.bays) d.free.push({ pts: b.pts, type: b.type || "car", ev: b.ev }); }
  delete d.bays;
  d.aisles = d.aisles.map((a) => (a.path ? a : rectAisle(a.pts))).filter(Boolean);
  d.ramps = d.ramps.map((r) => (r.path ? r : Object.assign(rectRamp(r.pts), { to: r.to || "up", kind: r.kind || "straight", dz: r.dz, twoWay: r.twoWay })));
}
function longAxis(Q) {
  const e1 = [Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]], e2 = [Q[3][0] - Q[0][0], Q[3][1] - Q[0][1]], l1 = Math.hypot(...e1), l2 = Math.hypot(...e2);
  const c = cen(Q), [e, L, w] = l1 >= l2 ? [e1, l1, l2] : [e2, l2, l1], u = [e[0] / (L || 1), e[1] / (L || 1)];
  return { a: RP([c[0] - u[0] * L / 2, c[1] - u[1] * L / 2]), b: RP([c[0] + u[0] * L / 2, c[1] + u[1] * L / 2]), w: R3(w) };
}
function rectAisle(Q) { if (!Q || Q.length < 4) return null; const g = longAxis(Q); return { path: [g.a, g.b], w: g.w, way: 1, sides: { l: { angle: 90, stall: "car", items: [], fill: false }, r: { angle: 90, stall: "car", items: [], fill: false } } }; }
function rectRamp(Q) { const g = longAxis(Q); return { path: [{ p: g.a, b: 0 }, { p: g.b, b: 0 }], w: g.w }; }
function snap() { const j = JSON.stringify(store()); if (HIST[HI] === j) return; HIST = HIST.slice(0, HI + 1); HIST.push(j); if (HIST.length > 80) HIST.shift(); HI = HIST.length - 1; }
function changed() { snap(); C.save(); render(); }
function undo(dd) { const i = HI + dd; if (i < 0 || i >= HIST.length) return; HI = i; C.study().podium = JSON.parse(HIST[i]); SEL = []; C.save(); render(); }

/* the model in metres about the site's centre; the levels; the open site */
function model() {
  const s = C.study(), m = s.massing || {};
  if (!s.pts || s.pts.length < 3) return null;
  const o = C.S.centroid(s.pts), xy = (fp) => (fp && fp.length >= 3 ? C.S.toXY(fp, o) : null);
  return { o, site: C.S.toXY(s.pts, o), roads: ((m.access && m.access.roads) || []).map((r) => Object.assign({}, r, { path: C.S.toXY(r.path || [], o) })),
    blocks: (m.blocks || []).map((b) => Object.assign({}, b, { fp: xy(b.fp) || [], groups: (b.groups || []).map((g) => Object.assign({}, g, { fp: xy(g.fp) })) })) };
}
function levels(md) {
  if (!md) return [];
  const L = P.levelsOf(md, M.stacks(md));
  L.push({ key: "site", site: true, block: "The open site", ground: true, z0: 0, h: 99, use: "site", fp: md.site });
  return L;
}
const nameOf = (l) => (l.site ? "Open site (ground)" : `${l.block} · ${l.below ? l.no : l.ground ? "G/F" : typeof l.no === "number" ? `${l.no - 1}/F` : l.no} · ${(M.USES[l.use] || {}).label || l.use}`);
function curLevel(L) { const p = store(); let l = L.find((q) => q.key === p.sel); if (!l) l = L.find((q) => q.use === "car") || L.find((q) => q.below) || L[0]; if (l) p.sel = l.key; return l; }

/* ---------- what a level has, worked out: the areas (those from the plate follow it), the cores (those from a tower follow it),
   the columns, the obstacles, the rows */
let CORES = null;
function towerCores() { if (CORES) return CORES; try { CORES = FL.coresXY(); } catch (e) { CORES = []; } setTimeout(() => { CORES = null; }, 0); return CORES; }
function derive(l, md, L) {
  const d = lvData(l.key);
  // each area as it is now (one from the plate follows it), kept at its index in d.extents (extAt), those with a shape in ext
  const extAt = d.extents.map((e) => (e.src === "plate" && l.fp && l.fp.length >= 3 ? P.extentFromPlate(l.fp, e.off == null ? 0.5 : e.off) : e.pts)).map((q) => (q && q.length >= 3 ? q : null));
  const ext = extAt.filter(Boolean);
  // the tower's cores, as they now are on its floor
  const TC = towerCores();
  for (const c of d.cores) if (c.from) { const [gk, k] = c.from.split(":"), t = TC.find((q) => q.group === gk); if (t && t.pieces[+k]) c.pts = t.pieces[+k].pts; }
  const cols = P.columns(Object.assign({}, d.grid, { xs: P.parseSpacings(d.grid.xs), ys: P.parseSpacings(d.grid.ys) }), d.cols);
  const ramps = d.ramps.map((r) => P.rampChecks2(Object.assign({}, r, { dz: r.dz == null ? l.h : r.dz })));
  const obs = [...cols.map((c) => c.pts), ...d.cores.map((c) => c.pts), ...d.obst.map((q) => q.pts), ...ramps.map((g) => g.geom.band)];
  if (l.site) for (const b of md.blocks) if (!b.on && b.fp.length >= 3) obs.push(b.fp);
  const rows = P.layoutRows({ extents: ext.length ? ext : l.site ? [] : [l.fp], obstacles: obs, aisles: d.aisles, free: d.free });
  // the ways in: the entries (a gate 2 m in), the ramps' bands, a ramp on the level below rising here, the roads on the ground
  const entries = d.entries.map(gateOf);
  entries.push(...ramps.map((g) => g.geom.band));
  const i = L.indexOf(l), below = L[i - 1];
  if (below && !below.site && !l.site && below.bid === l.bid) for (const r of lvData(below.key).ramps) if (r.to !== "down") entries.push(P.rampGeom(r).band);
  if (l.ground) for (const r of md.roads) if (r.kind === "veh" || r.kind === "eva") { const q = RC.outlineOf(r); if (q.length >= 3) entries.push(q); }
  const reach = P.reach({ bays: rows.stalls, aisles: rows.bands.map((b) => ({ pts: b })), entries });
  const area = ext.length ? ext.reduce((s, q) => s + P.area(q), 0) : l.fp && l.fp.length >= 3 && !l.site ? P.area(l.fp) : 0;
  return { l, d, ext, extAt, cols, ramps, obs, rows, entries, reach, area };
}
/* an entry's gate: w wide on the edge, 2 m into the area */
function gateOf(e) {
  const a = (e.ang || 0) * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], nn = [-u[1], u[0]], h = (e.w || 7.3) / 2, at = e.at;
  return [[at[0] - u[0] * h, at[1] - u[1] * h], [at[0] + u[0] * h, at[1] + u[1] * h], [at[0] + u[0] * h + nn[0] * 2, at[1] + u[1] * h + nn[1] * 2], [at[0] - u[0] * h + nn[0] * 2, at[1] - u[1] * h + nn[1] * 2]];
}

/* ---------- the provision: the flats from 4 · Floors (or the mix), the uses from the massing */
function provision(md) {
  const flats = [];
  try {
    for (const o of FL.layouts()) {
      const k = Number(o.x.g.n) || 0;
      if (o.r && (o.r.placed || []).length) for (const q of o.r.placed) flats.push({ gfa: q.fig ? q.fig.gfa : (UC.figures(q.u).gfa || 0), n: k });
      else for (const q of o.mix) flats.push({ gfa: UC.figures(q.u).gfa || 0, n: q.n * k });
    }
  } catch (e) { /* no floors yet */ }
  const st = M.stacks(md), f = M.figures(md, C.siteArea ? C.siteArea() : 0, 0);
  const blocks = M.buildings(md).filter((b) => b.storeys.some((q) => q.cls === "dom")).length;
  let retail = 0, office = 0; for (const x of st) for (const q of x.storeys) { if (q.use === "retail" || q.use === "fnb") retail += q.gfa; if (q.use === "non") office += q.gfa; }
  return P.provision(Object.assign({}, store().prov, { flats, dpr: f.dpr || 0, blocks: Math.max(1, blocks), retail, office }));
}
function allLevels(md, L) { return L.map((l) => { const x = derive(l, md, L); return { key: l.key, name: nameOf(l), stalls: x.rows.stalls, area: x.area, x }; }); }

/* spacings written short: 8.1x4, 7.5 */
export function fmtSp(x) {
  const A = P.parseSpacings(x), out = [];
  for (let i = 0; i < A.length;) { let k = i; while (k + 1 < A.length && Math.abs(A[k + 1] - A[i]) < 1e-9) k++; out.push(k > i ? `${R3(A[i])}x${k - i + 1}` : `${R3(A[i])}`); i = k + 1; }
  return out.join(", ");
}
function gridFields(g, dis) {
  return `<label>Grid along <input type="number" step="0.5" data-pg="ang" value="${esc(R3(g.ang))}" style="width:4.6em"${dis}>° ${dis ? "" : `<button type="button" class="linkbtn" data-pa="gridedge" title="Along the plate's longest edge">to the plate</button>`}</label>
    <label title="Spacings of the lines 1, 2, 3 ...: 8.1, 8.1, 7.5 or 8.1x6">1, 2, 3 … <input data-pg="xs" value="${esc(fmtSp(g.xs))}" style="width:9em"${dis}> m</label>
    <label title="Spacings of the lines A, B, C ...">A, B, C … <input data-pg="ys" value="${esc(fmtSp(g.ys))}" style="width:9em"${dis}> m</label>
    <label>Columns <input type="number" step="0.05" data-pg="cw" value="${esc(g.col[0])}" style="width:4em"${dis}> × <input type="number" step="0.05" data-pg="ch" value="${esc(g.col[1])}" style="width:4em"${dis}> m</label>
    <label>Setting out <input type="number" step="0.1" data-pg="ox" value="${esc(R3(g.o[0]))}" style="width:5em"${dis}> , <input type="number" step="0.1" data-pg="oy" value="${esc(R3(g.o[1]))}" style="width:5em"${dis}></label>`;
}

/* ---------- the panel (left) and the results (right) */
function render() {
  const md = model(), P0 = $("#st-ppanel"), RR = $("#st-pright");
  if (!md) { P0.innerHTML = `<section class="st-card"><p class="st-need">Draw the site boundary first (1 · Site).</p></section>`; if (RR) RR.innerHTML = ""; $("#st-pplan").innerHTML = ""; return; }
  const L = levels(md), l = curLevel(L), can = C.can(), dis = can ? "" : " disabled";
  if (!l) { P0.innerHTML = `<section class="st-card"><p class="st-need">Add a podium or a basement in 2 · Massing first: a block on the ground.</p></section>`; if (RR) RR.innerHTML = ""; return; }
  const X = derive(l, md, L), d = X.d, cn = P.counts(X.rows.stalls), g = d.grid;
  const opt = L.map((q) => `<option value="${esc(q.key)}"${q.key === l.key ? " selected" : ""}>${esc(nameOf(q))}</option>`).join("");
  const towers = towerCores().filter((t) => !l.site && (t.on === l.bid || t.block === l.bid));
  const head = l.site ? null : Math.max(0, l.h - store().slab);
  const ext = d.extents.find((e) => e.src === "plate");
  P0.innerHTML = `
    <section class="st-card">
      <div class="st-head"><b>5 · Podium</b><span class="muted">its floors and the car park</span></div>
      <label class="st-lbl">Level <select data-pk="sel">${opt}</select></label>
      <p class="muted st-note">${l.site ? "The open site at ground level: outdoor parking, lay-bys, along the roads of 2 · Massing." : `${f0(l.fp && l.fp.length >= 3 ? P.area(l.fp) : 0)} m² plate · storey ${f2(l.h)} m · headroom about ${f2(head)} m (less ${f2(store().slab)} m of structure)${l.below ? " · below ground" : ""}`}</p>
    </section>
    <section class="st-card"><div class="st-head"><b>1 · The car park area</b><span class="muted">${d.extents.length ? `${d.extents.length} area${d.extents.length > 1 ? "s" : ""} · ${f0(X.area)} m²` : "none: the whole plate"}</span></div>
      ${can && !l.site ? `<div class="st-row"><label>From the plate, set in <input type="number" step="0.1" min="0" data-pg="poff" value="${esc(ext ? (Array.isArray(ext.off) ? "" : ext.off) : 0.5)}" style="width:4.5em"> m</label><button type="button" class="ghost st-ib" data-pa="fromplate">${ext ? "Update" : "Use"}</button></div>` : ""}
      <p class="muted st-note">Or <b>Area</b> on the plan: click its corners (they snap to the plate's corners and edges, to trace it), Enter or the first corner to close. Select an area to drag its corners; + adds one.</p>
    </section>
    <section class="st-card"><div class="st-head"><b>2 · Entries, cores, columns</b><span class="muted">${d.entries.length} entr${d.entries.length === 1 ? "y" : "ies"} · ${d.cores.length} core${d.cores.length === 1 ? "" : "s"} · ${X.cols.length} column${X.cols.length === 1 ? "" : "s"}</span></div>
      ${can && towers.length ? `<div class="st-row">${towers.map((t) => `<button type="button" class="ghost st-ib" data-pcore="${esc(t.group)}" title="The core of this tower's typical floor (4 · Floors), carried down here: it follows the tower's floor plan (Detach it to change it here)">Copy the core: ${esc(t.label.split(" · ")[0])}</button>`).join("")}</div>` : ""}
      <div class="fl-set">
        ${g.on ? gridFields(g, dis) : `<p class="muted st-note">No structural grid. ${can ? `<button type="button" class="ghost st-ib" data-pa="grid" title="A grid of 8.1 m bays over the car park's area, at the plate's angle: then drag its lines, its ✥ and its turning handle on the plan">+ Grid</button>` : ""}</p>`}
        ${g.on && can ? `<div class="st-row"><button type="button" class="ghost st-ib" data-pa="gridsel">Select the grid</button><button type="button" class="ghost st-ib" data-pa="gridfit" title="Its setting-out point at the area's corner, bays of its first spacing to cover the area">Fit to the area</button><button type="button" class="ghost st-ib" data-pa="griddel">Delete the grid</button></div>` : ""}
      </div>
      <p class="muted st-note"><b>Entry</b>: click an area's edge. <b>Core</b> / <b>Obstacle</b>: drag a rectangle. <b>Column</b>: click anywhere (it snaps to the grid's crossings and lines). The grid, selected: drag a line to move it, its ✥ to move it all, its ↻ to turn it (and the aisles with it); click a figure between lines to type it; + adds a bay; right-click a bubble to delete or add a line. Click a column to give it its own size or omit it.</p>
    </section>
    <section class="st-card"><div class="st-head"><b>3 · Fill</b><span class="muted">${cn.total} stall${cn.total === 1 ? "" : "s"}${cn.total ? ` · ${f1(X.area / cn.total)} m² a stall` : ""}</span></div>
      <div class="fl-set">
        <label>Aisles along <input type="number" step="15" data-pf="angle" value="${esc(d.fill.angle)}" style="width:4.5em"${dis}>° ${can ? `<button type="button" class="linkbtn" data-pa="filledge">along the grid / plate</button>` : ""}</label>
        <label>Stalls at <select data-pf="th"${dis}>${[90, 60, 45, 30, 0].map((v) => `<option value="${v}"${+d.fill.th === v ? " selected" : ""}>${v}°${v === 0 ? " (parallel)" : ""}</option>`).join("")}</select> · aisle <select data-pf="way"${dis}><option value="1"${+d.fill.way !== 2 ? " selected" : ""}>one-way ${f1(P.aisleFor(d.fill.th, 1).want)} m</option><option value="2"${+d.fill.way === 2 ? " selected" : ""}>two-way ${f1(P.aisleFor(d.fill.th, 2).want)} m</option></select></label>
        <label>Stall <select data-pf="stall"${dis}>${["car", "mc", "lgv"].map((k) => `<option value="${k}"${d.fill.stall === k ? " selected" : ""}>${esc(P.STALLS[k].label)}</option>`).join("")}</select> · cross aisle <select data-pf="cross"${dis}>${[["start", "at the start"], ["end", "at the end"], ["none", "none"]].map(([v, t]) => `<option value="${v}"${d.fill.cross === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>
      </div>
      ${can ? `<div class="st-row"><button type="button" class="primary" data-pa="fill" title="Aisles with a row of stalls each side, a cross aisle at the end nearest the entries and an aisle in from each entry, clear of the columns, cores, obstacles and ramps (APP-111)">Fill</button><button type="button" class="ghost" data-pa="clear">Clear the aisles</button><button type="button" class="ghost" data-pa="dis" title="Accessible stalls (3.5 m) up to the number BFA 2008 asks for, nearest the entries">Accessible stalls</button></div>` : ""}
      <p class="muted st-note">Then edit: select an aisle to drag it (its rows follow), its ends, its width and its sides; <b>Aisle</b> draws a new one. Select stalls (Shift + click, or Shift + drag a box) to change their type - the rest of the row moves up or along - or delete them. Arrow keys nudge what is selected.</p>
    </section>
    <section class="st-card"><div class="st-head"><b>4 · Ramps</b><span class="muted">${d.ramps.length || "none"}</span></div>
      ${d.ramps.length ? `<table class="ms-groups"><thead><tr><th></th><th>Rise</th><th>Length</th><th>Gradient</th><th>Target</th></tr></thead><tbody>${d.ramps.map((r, i) => { const G = X.ramps[i]; return `<tr class="${isSel("ramp", i) ? "sel" : ""}"><td><button type="button" class="linkbtn" data-psel="ramp:${i}">${i + 1}</button></td><td>${f2(r.dz == null ? l.h : r.dz)} m</td><td>${f1(G.geom.len)} m</td><td class="${G.checks.some((q) => q.lvl === "bad") ? "bad" : ""}">${G.grad ? "1:" + f1(G.grad) : "–"}</td><td>${r.target ? "1:" + r.target : "–"}</td></tr>`; }).join("")}</tbody></table>` : ""}
      <p class="muted st-note"><b>Ramp</b>: click its centre line's points, Enter to finish; select it to drag its points, drag a segment's middle handle to curve it, and set its rise and a target gradient (1:10, 1:7) to make it as long as it needs. ${esc(P.RAMP.src)}: 1:10 desirable, 1:7 at most, 1:6 absolute; 3.0 m one-way (helical 3.65 m); bends 5.5 m inner radius (helical 9 m outer).</p>
    </section>`;
  if (RR) RR.innerHTML = results(md, L, X);
  draw(X, md, L);
}
function results(md, L, X) {
  const pv = provision(md), AL = allLevels(md, L), DB = P.dashboard(AL), got = DB.tot, pr = store().prov, can = C.can(), dis = can ? "" : " disabled";
  const types = Object.keys(P.STALLS).filter((k) => got[k]);
  const row = (lab, need, have, ttl) => `<tr title="${esc(ttl || "")}"><td>${lab}</td><td>${f0(need)}</td><td>${f0(have)}</td><td class="${have >= need ? "good" : "bad"}">${have >= need ? "✓" : "✕ " + f0(need - have)}</td></tr>`;
  const bar = (c, tot) => `<div class="pk-bar2">${Object.keys(P.STALLS).filter((k) => c[k]).map((k) => `<i style="flex:${c[k]};background:${P.STALLS[k].color}" title="${esc(P.STALLS[k].label)} ${c[k]}"></i>`).join("")}${tot ? "" : "<i></i>"}</div>`;
  const ch = P.levelChecks({ h: X.l.site ? 99 : X.l.h, slab: store().slab, bays: X.rows.stalls, aisles: X.rows.bands.map((b) => ({ pts: b })), ramps: [], entries: X.entries });
  for (const [i, G] of X.ramps.entries()) for (const c of G.checks) if (c.lvl !== "note") ch.push({ lvl: c.lvl, msg: `Ramp ${i + 1}: ${c.msg}` });
  if (X.reach.lost.length && X.entries.length) { /* said by levelChecks */ }
  const carL = L.filter((q) => !q.site && (q.use === "car" || q.use === "load"));
  const gfa = carL.map((q) => { const st = AL.find((a) => a.key === q.key).stalls, sh = P.disregard({ below: q.below, above: q.carAbove, ground: q.ground, kind: q.use === "load" ? "load" : "car", constraint: !!pr.constraint, ev: st.every((b) => b.ev !== false) }); const a = q.fp ? P.area(q.fp) : 0; return { q, sh, a }; });
  return `
    <section class="st-card pk-dash"><div class="st-head"><b>Stalls</b><span class="muted">${f0(got.total)} in all${DB.per ? ` · ${f1(DB.per)} m² a stall` : ""}</span></div>
      <div class="pk-tiles">${(types.length ? types : ["car"]).map((k) => `<div style="--c:${P.STALLS[k].color}"><b>${f0(got[k] || 0)}</b><small>${esc(P.STALLS[k].label)}</small></div>`).join("")}<div style="--c:#2e7d32"><b>${f0(got.ev)}</b><small>EV charging-enabling</small></div></div>
      <table class="ms-fig"><tbody>${DB.rows.filter((r) => r.c.total).map((r) => `<tr><td>${esc(r.name)}</td><td>${r.c.total}</td><td>${bar(r.c, r.c.total)}</td><td>${r.per ? f1(r.per) + " m²" : ""}</td></tr>`).join("") || `<tr><td class="muted">No stalls yet: Fill a level.</td></tr>`}</tbody></table>
    </section>
    <section class="st-card"><div class="st-head"><b>Parking provision</b><span class="muted">HKPSG Ch. 8, private housing</span></div>
      <table class="ms-fig pk-prov"><tbody><tr><th></th><th>Needed</th><th>Drawn</th><th></th></tr>
        ${row("Private cars", pv.cars, (got.car || 0) + (got.dis || 0), "GPS × R1 × R2 × R3, by flat size")}
        ${row("of them accessible", pv.dis, got.dis || 0, "BFA 2008 Div. 2 para 8(2)")}
        ${row("Motorcycles", pv.mc, got.mc || 0, "the share of the cars set below - check against HKPSG Ch. 8")}
        ${row("Loading / unloading", pv.lul, (got.lgv || 0) + (got.hgv || 0), "1 bay every 800 flats or part, at least 1 a block (and retail / office by GFA)")}
      </tbody></table>
      <p class="muted st-note">${pv.flats ? `${f0(pv.flats)} flats from 4 · Floors (${pv.rows.map((r) => `${f0(r.flats)} at R1 ${r.r1}`).join(", ")}) · R2 ${pv.R2} · R3 ${pv.R3}` : "No flats yet: lay out the floors (4 · Floors) or give the groups a unit mix."}</p>
      <div class="fl-set">
        <label>1 car space per <input type="number" min="4" max="7" step="0.5" data-pp="gps" value="${esc(pr.gps)}" style="width:4em"${dis}> flats (GPS, 4-7)</label>
        <label class="st-chk"><input type="checkbox" data-pp="rail"${pr.rail ? " checked" : ""}${dis}> within 500 m of a rail station (R2 0.75)</label>
        <label>Motorcycles <input type="number" min="0" max="20" step="1" data-pp="mcPct" value="${esc(pr.mcPct)}" style="width:4em"${dis}> % of the cars</label>
      </div></section>
    <section class="st-card"><div class="st-head"><b>GFA of the car parks</b><span class="muted">PNAP APP-2 para 18</span></div>
      ${gfa.length ? `<table class="ms-fig"><tbody>${gfa.map((x) => `<tr><td>${esc(nameOf(x.q))}</td><td>${f0(x.a)} m²</td><td>${Math.round(x.sh * 100)}% disregarded${x.sh < 1 ? ` · ${f0(x.a * (1 - x.sh))} m² GFA` : ""}</td></tr>`).join("")}</tbody></table>` : `<p class="muted st-note">No car park floors in the massing: set a group's use to Car park in 2 · Massing (+ Basement adds one below the ground).</p>`}
      <label class="st-chk"><input type="checkbox" data-pp="constraint"${pr.constraint ? " checked" : ""}${dis}> site constraints make a basement infeasible, or required under the lease (100%)</label>
      ${can && gfa.length ? `<div class="st-row"><button type="button" class="ghost" data-pa="usegfa">Use in Massing</button></div>` : ""}
    </section>
    <section class="st-card"><div class="st-head"><b>Checks</b><span class="muted">${esc(nameOf(X.l))}</span></div>
      ${ch.length ? ch.map((c) => `<p class="ms-ref ${c.lvl === "bad" ? "bad" : "warn"}">${c.lvl === "bad" ? "✕" : "▲"} ${esc(c.msg)}</p>`).join("") : `<p class="ms-ref good">✓ ${X.rows.stalls.length ? "Headroom, ramps and the way to every stall" : "Nothing on this level yet"}</p>`}
      <p class="muted st-note">Swept paths are not checked here: check them with a swept-path tool (APP-111 guideline (vii)).</p></section>`;
}

/* ---------- the plan */
const sx = (x) => OX + x * SC, sy = (y) => OY - y * SC;
const toPlan = (ev) => { const b = $("#st-pplan").getBoundingClientRect(); return [(ev.clientX - b.left - OX) / SC, -(ev.clientY - b.top - OY) / SC]; };
const pts = (Q) => Q.map((p) => sx(p[0]).toFixed(1) + "," + sy(p[1]).toFixed(1)).join(" ");
const cen = (Q) => [Q.reduce((s, p) => s + p[0], 0) / Q.length, Q.reduce((s, p) => s + p[1], 0) / Q.length];
const bbox = (Q) => [Math.min(...Q.map((p) => p[0])), Math.min(...Q.map((p) => p[1])), Math.max(...Q.map((p) => p[0])), Math.max(...Q.map((p) => p[1]))];
const isSel = (t, i) => SEL.some((s) => s.t === t && s.i === i);
/* what the plan shows, in metres (grown by m) */
function viewBox(m = 0) { const host = $("#st-pplan"), bw = (host && host.clientWidth) || 900, bh = (host && host.clientHeight) || 700; return [(0 - OX) / SC - m, -(bh - OY) / SC - m, (bw - OX) / SC + m, OY / SC + m]; }
const gridOf = (d) => Object.assign({}, d.grid, { xs: P.parseSpacings(d.grid.xs), ys: P.parseSpacings(d.grid.ys) });
/* the snap geometry of the level: the plate, the areas, the grid, the columns and cores, the aisles' ends and edges */
function snapGeo(X, skip) {
  const polys = [X.l.fp, ...X.ext, ...X.d.cores.map((c) => c.pts), ...X.d.obst.map((q) => q.pts), ...X.rows.bands];
  const G = P.gridLines(Object.assign({}, X.d.grid, { xs: P.parseSpacings(X.d.grid.xs), ys: P.parseSpacings(X.d.grid.ys) }));
  const ptsX = [...X.cols.map((c) => c.at), ...X.d.aisles.flatMap((a) => a.path), ...X.d.ramps.flatMap((r) => r.path.map((v) => v.p))];
  const PL = polys.filter((q) => q && q.length >= 3 && q !== skip), gl = G.lines.map((ln) => [ln.a, ln.b]);
  const g = SN.geoOf(PL, ptsX, gl, { mid: true, midMin: 2 });
  const p = store(); if (!p.guidesOn || !p.guides.length) return g;
  const edges = [...gl, ...[X.l.fp, ...X.ext].filter((q) => q && q.length >= 3).flatMap((q) => q.map((a, i) => [a, q[(i + 1) % q.length]]))];
  const t = GD.toSnap(p.guides, viewBox(200), edges);
  return SN.merge(g, { pts: t.pts, lines: t.lines });
}
/* the grid: its lines (each to drag, when the grid is selected), bubbles (click: select; right-click: delete or add a line),
   and, selected, the figures between its lines to type, + for a bay at each end, ↻ to turn it */
function gridSvg(d, G, sel, can) {
  if (!d.grid.on || !G.u.length) return "";
  const a = (d.grid.ang || 0) * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], v = [-u[1], u[0]], px = (k) => k / SC;
  const U0 = G.u[0], U1 = G.u[G.u.length - 1], V0 = G.v[0], V1 = G.v[G.v.length - 1];
  let g = "";
  for (const ln of G.lines) {
    const idx = ln.k === "u" ? ln.i : ln.j, bp = ln.k === "u" ? ln.b : ln.a;
    g += `<line x1="${sx(ln.a[0])}" y1="${sy(ln.a[1])}" x2="${sx(ln.b[0])}" y2="${sy(ln.b[1])}" stroke="${sel ? "#b07070" : "#c9a3a3"}" stroke-width="${sel ? 1 : 0.7}" stroke-dasharray="10 3 2 3" pointer-events="none" />`;
    if (can) g += `<line class="pk-gl" data-gl="${ln.k}:${idx}" x1="${sx(ln.a[0])}" y1="${sy(ln.a[1])}" x2="${sx(ln.b[0])}" y2="${sy(ln.b[1])}" stroke="transparent" stroke-width="${sel ? 9 : 5}"><title>Grid line ${ln.lab}: ${sel ? "drag it to move it (the spacings either side change)" : "click to select the grid"}</title></line>`;
    g += `<g class="pk-gb" data-gb="${ln.k}:${idx}"><circle data-gb="${ln.k}:${idx}" cx="${sx(bp[0])}" cy="${sy(bp[1])}" r="9" fill="${sel ? "#fbeaea" : "#fff"}" stroke="#b07070" stroke-width="${sel ? 1.4 : 0.8}" /><text data-gb="${ln.k}:${idx}" x="${sx(bp[0])}" y="${sy(bp[1]) + 3.5}" text-anchor="middle" font-size="9" fill="#8a4a4a">${ln.lab}</text><title>Grid line ${ln.lab}: click to select the grid; right-click to delete it or add one</title></g>`;
  }
  if (!sel) return g;
  // the spacings between lines, beside the bubbles
  const pill = (p, k, txt, ttl) => `<g class="pk-td" data-gsp="${k}"><rect data-gsp="${k}" x="${sx(p[0]) - 22}" y="${sy(p[1]) - 8}" width="44" height="15" rx="7" fill="#fff" stroke="#b07070" /><text data-gsp="${k}" x="${sx(p[0])}" y="${sy(p[1]) + 3.5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8a4a4a">${txt}</text><title>${ttl}</title></g>`;
  const P2 = (uu, vv) => G.P(uu, vv);
  for (let i = 0; i + 1 < G.u.length; i++) g += pill(P2((G.u[i] + G.u[i + 1]) / 2, V1 + 1.5 + px(26)), `u:${i}`, Math.round((G.u[i + 1] - G.u[i]) * 1000), "The spacing: click and type it (mm); the lines after it move");
  for (let j = 0; j + 1 < G.v.length; j++) g += pill(P2(U0 - 1.5 - px(30), (G.v[j] + G.v[j + 1]) / 2), `v:${j}`, Math.round((G.v[j + 1] - G.v[j]) * 1000), "The spacing: click and type it (mm); the lines after it move");
  const plus = (p, k, ttl) => `<g class="pk-gadd" data-gadd="${k}"><circle data-gadd="${k}" cx="${sx(p[0])}" cy="${sy(p[1])}" r="8" fill="#b07070" /><text data-gadd="${k}" x="${sx(p[0])}" y="${sy(p[1]) + 4}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">+</text><title>${ttl}</title></g>`;
  g += plus(P2(U1 + px(26), V1 + 1.5), "u:end", "Add a bay after the last line (its spacing)");
  g += plus(P2(U0 - px(26), V1 + 1.5), "u:start", "Add a bay before the first line");
  g += plus(P2(U0 - 1.5, V1 + px(26)), "v:end", "Add a bay after the last line (its spacing)");
  g += plus(P2(U0 - 1.5, V0 - px(26)), "v:start", "Add a bay before the first line");
  // the turning handle: beside line 1, half-way along it
  const h = P2(U0 - px(40), (V0 + V1) / 2);
  g += `<line x1="${sx(d.grid.o[0])}" y1="${sy(d.grid.o[1])}" x2="${sx(h[0])}" y2="${sy(h[1])}" stroke="#b07070" stroke-width="0.8" stroke-dasharray="3 3" pointer-events="none" />`;
  g += `<g class="pk-v" data-hd="grot:0"><circle data-hd="grot:0" cx="${sx(h[0])}" cy="${sy(h[1])}" r="10" fill="#fff" stroke="#b07070" stroke-width="2" /><text x="${sx(h[0])}" y="${sy(h[1]) + 5}" text-anchor="middle" font-size="14" fill="#8a4a4a" pointer-events="none">↻</text><title>Turn the grid about its setting-out point, and the aisles with it (Shift: 15° steps; it holds to the plate's edges)</title></g>`;
  void v;
  return g;
}
function draw(X0, md0, L0) {
  const host = $("#st-pplan"); if (!ON || !host) return;
  const md = md0 || model(); if (!md) return;
  const L = L0 || levels(md), l = curLevel(L); if (!l) return;
  const X = X0 && X0.l.key === l.key ? X0 : derive(l, md, L); LAST = X;
  const d = X.d, bw = host.clientWidth || 900, bh = host.clientHeight || 700, can = C.can();
  const all = [...(l.fp || []), ...(l.site ? md.site : [])]; if (!all.length) return;
  const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]), W = Math.max(...xs) - Math.min(...xs) || 1, H = Math.max(...ys) - Math.min(...ys) || 1;
  if (VIEWKEY !== l.key) { PZ.reset(ZM); VIEWKEY = l.key; }
  const fit = Math.min((bw - 120) / W, (bh - 150) / H);
  const z = PZ.apply(ZM, fit, bw / 2 - (Math.min(...xs) + W / 2) * fit, bh / 2 + (Math.min(...ys) + H / 2) * fit + 24, bw, bh);
  SC = z.SC; OX = z.OX; OY = z.OY;
  let g = "";
  g += `<polygon points="${pts(md.site)}" fill="#e8efe4" stroke="#b9c7b2" stroke-width="1" />`;
  if (!l.site) g += `<polygon points="${pts(l.fp)}" fill="#fff" stroke="#3a4048" stroke-width="2" />`;
  if (l.ground) for (const r of md.roads) { const q = RC.outlineOf(r); if (q.length >= 3) g += `<polygon points="${pts(q)}" fill="${(RC.KINDS[r.kind] || RC.KINDS.veh).fill}" fill-opacity="0.45" stroke="${(RC.KINDS[r.kind] || RC.KINDS.veh).color}" stroke-width="0.8" pointer-events="none" />`; }
  for (const b of md.blocks) if (b.fp.length >= 3 && ((l.site && !b.on) || (!l.site && b.on === l.bid))) g += `<polygon points="${pts(b.fp)}" fill="${l.site ? "#d7dbe0" : "none"}" stroke="#6d7680" stroke-width="1" stroke-dasharray="${l.site ? "" : "6 4"}" pointer-events="none" />`;
  // the areas
  // (picked by its outline: a band 10 px wide along it)
  X.extAt.forEach((q, i) => { if (q) g += `<polygon points="${pts(q)}" fill="rgba(91,127,166,.07)" stroke="#5b7fa6" stroke-width="${isSel("ext", i) ? 2.5 : 1.2}" stroke-dasharray="8 4" pointer-events="none" /><polygon class="pk-e" data-hit="ext:${i}" points="${pts(q)}" fill="none" stroke="transparent" stroke-width="10"><title>The car park's area: click its outline to select it</title></polygon>`; });
  // the grid
  const G = P.gridLines(Object.assign({}, d.grid, { xs: P.parseSpacings(d.grid.xs), ys: P.parseSpacings(d.grid.ys) }));
  g += gridSvg(d, G, can && TOOL === "select" && SEL.some((q) => q.t === "grid"), can);
  // the reference lines
  if (store().guidesOn) store().guides.forEach((gd, i) => { const c = GD.clip(gd, viewBox(20)); if (!c) return; const sel = isSel("guide", i); g += `<line x1="${sx(c[0][0])}" y1="${sy(c[0][1])}" x2="${sx(c[1][0])}" y2="${sy(c[1][1])}" stroke="${sel ? "#f28022" : "#0f9d8a"}" stroke-width="${sel ? 1.8 : 1.1}" stroke-dasharray="12 4 2 4" pointer-events="none" />`; });
  // aisles, then the stalls
  X.rows.bands.forEach((B, i) => {
    const a = d.aisles[i], c = cen(B), ang = Math.atan2(a.path[1][1] - a.path[0][1], a.path[1][0] - a.path[0][0]) * 180 / Math.PI;
    g += `<polygon class="pk-a" data-hit="aisle:${i}" points="${pts(B)}" fill="${isSel("aisle", i) ? "#fde3cc" : "#eef1f4"}" stroke="${isSel("aisle", i) ? "#f28022" : "#d5dbe1"}" stroke-width="${isSel("aisle", i) ? 2 : 0.8}" />`;
    if (SC > 2.5) g += `<text x="${sx(c[0])}" y="${sy(c[1]) + 4}" text-anchor="middle" font-size="${Math.min(12, SC * 1.1)}" fill="#8a949e" pointer-events="none" transform="rotate(${-ang} ${sx(c[0])} ${sy(c[1])})">${a.way === 2 ? "⟵ ⟶" : "⟶"}</text>`;
  });
  const lost = new Set(X.entries.length ? X.reach.lost : []);
  X.rows.stalls.forEach((b, i) => {
    const S = P.STALLS[b.type] || P.STALLS.car, sel = isSel("stall", i), c = cen(b.pts);
    g += `<polygon class="pk-b" data-hit="stall:${i}" points="${pts(b.pts)}" fill="${sel ? "#fde3cc" : lost.has(i) ? "#fde8e6" : "#fff"}" stroke="${sel ? "#f28022" : S.color}" stroke-width="${sel ? 2 : 0.9}" />`;
    if (SC > 4) g += `<text x="${sx(c[0])}" y="${sy(c[1]) + 3}" text-anchor="middle" font-size="${Math.min(10, SC * 0.85)}" fill="${S.color}" pointer-events="none">${b.type === "dis" ? "♿" : b.type === "mc" ? "M" : b.type === "car" ? (b.ev === false ? "" : "⚡") : b.type.toUpperCase()}</text>`;
  });
  // columns, cores, obstacles
  X.cols.forEach((c, i) => { const hit = c.extra ? `col:${d.cols.findIndex((q) => q.at[0] === c.at[0] && q.at[1] === c.at[1])}` : `gcol:${c.key}`; g += `<polygon class="pk-c" data-hit="${hit}" points="${pts(c.pts)}" fill="${SEL.some((s) => s.t + ":" + s.i === hit) ? "#f28022" : "#3a4048"}" />`; void i; });
  if (SEL.some((s) => s.t === "grid")) for (const k of d.grid.colsOff || []) { const [i, j] = k.split(",").map(Number); if (G.u[i] == null || G.v[j] == null) continue; const p = G.P(G.u[i], G.v[j]); g += `<circle class="pk-c" data-hit="goff:${k}" cx="${sx(p[0])}" cy="${sy(p[1])}" r="5" fill="none" stroke="#3a4048" stroke-dasharray="2 2"><title>Click to put the column back</title></circle>`; }
  d.cores.forEach((c, i) => { const cc = cen(c.pts); g += `<polygon class="pk-o" data-hit="core:${i}" points="${pts(c.pts)}" fill="url(#pk-hatch)" stroke="${isSel("core", i) ? "#f28022" : "#3a4048"}" stroke-width="${isSel("core", i) ? 2.5 : 1.2}" />${SC > 3 ? `<text x="${sx(cc[0])}" y="${sy(cc[1]) + 4}" text-anchor="middle" font-size="10" fill="#222" paint-order="stroke" stroke="#fff" stroke-width="3" pointer-events="none">${esc(c.label || "Core")}${c.from ? " ⛓" : ""}</text>` : ""}`; });
  d.obst.forEach((q, i) => { g += `<polygon class="pk-o" data-hit="obst:${i}" points="${pts(q.pts)}" fill="url(#pk-hatch)" stroke="${isSel("obst", i) ? "#f28022" : "#6d7680"}" stroke-width="${isSel("obst", i) ? 2.5 : 1}" />`; });
  // ramps: their band, an arrow on the centre line, the gradient
  X.ramps.forEach((G2, i) => {
    const r = d.ramps[i], S = G2.geom.S, mid = S[Math.floor(S.length / 2)], nx = S[Math.min(S.length - 1, Math.floor(S.length / 2) + 1)], ang = Math.atan2(nx[1] - mid[1], nx[0] - mid[0]) * 180 / Math.PI, bad = G2.checks.some((q) => q.lvl === "bad");
    g += `<polygon class="pk-r" data-hit="ramp:${i}" points="${pts(G2.geom.band)}" fill="url(#pk-ramp)" stroke="${isSel("ramp", i) ? "#f28022" : "#2e6f9e"}" stroke-width="${isSel("ramp", i) ? 2.5 : 1.5}" />`;
    g += `<polyline points="${pts(S)}" fill="none" stroke="#2e6f9e" stroke-width="1" stroke-dasharray="6 4" pointer-events="none" />`;
    g += `<text x="${sx(mid[0])}" y="${sy(mid[1]) + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="${bad ? "#c62828" : "#2e6f9e"}" paint-order="stroke" stroke="#fff" stroke-width="3" pointer-events="none" transform="rotate(${-ang} ${sx(mid[0])} ${sy(mid[1])})">${r.to === "down" ? "DN" : "UP"} ⟶ ${G2.grad ? "1:" + f1(G2.grad) : ""}</text>`;
  });
  // entries: a gate with an arrow into the area
  d.entries.forEach((e, i) => { const q = gateOf(e), c = cen(q); g += `<polygon class="pk-n" data-hit="entry:${i}" points="${pts(q)}" fill="#e6f4ea" stroke="${isSel("entry", i) ? "#f28022" : "#2e7d32"}" stroke-width="2" /><text x="${sx(c[0])}" y="${sy(c[1]) + 4}" text-anchor="middle" font-size="10" font-weight="700" fill="#2e7d32" pointer-events="none">${e.kind === "out" ? "OUT" : e.kind === "in" ? "IN" : "IN / OUT"}</text>`; });
  // the reference lines picked above the rest (a band 10 px wide)
  if (store().guidesOn && TOOL === "select") store().guides.forEach((gd, i) => { const c = GD.clip(gd, viewBox(20)); if (c) g += `<line class="pk-gd" data-hit="guide:${i}" x1="${sx(c[0][0])}" y1="${sy(c[0][1])}" x2="${sx(c[1][0])}" y2="${sy(c[1][1])}" stroke="transparent" stroke-width="10"><title>Reference line: click to select, drag it across</title></line>`; });
  // the selected: handles (corners of an area, a ramp's points and curve handles, an aisle's ends, the grid's setting-out point)
  if (can && TOOL === "select") for (const s of SEL) {
    if (s.t === "ext") { const Q = X.extAt[s.i]; if (Q) Q.forEach((p, k) => { g += `<circle class="pk-v" data-hd="ext:${s.i}:${k}" cx="${sx(p[0])}" cy="${sy(p[1])}" r="6" fill="#fff" stroke="#5b7fa6" stroke-width="2"><title>Drag the corner (an area from the plate becomes one of its own); right-click to remove</title></circle>`; const q2 = Q[(k + 1) % Q.length]; g += `<circle class="pk-v" data-hd="extm:${s.i}:${k}" cx="${sx((p[0] + q2[0]) / 2)}" cy="${sy((p[1] + q2[1]) / 2)}" r="5" fill="#5b7fa6" stroke="#fff"><title>Add a corner</title></circle>`; }); }
    if (s.t === "ramp") { const r = d.ramps[s.i]; if (r) { r.path.forEach((v, k) => { g += `<circle class="pk-v" data-hd="rv:${s.i}:${k}" cx="${sx(v.p[0])}" cy="${sy(v.p[1])}" r="6" fill="#fff" stroke="#2e6f9e" stroke-width="2"><title>Drag; right-click to remove</title></circle>`; if (k < r.path.length - 1) { const m = AP.midOf(v.p, r.path[k + 1].p, v.b); g += `<rect class="pk-v" data-hd="rb:${s.i}:${k}" x="${sx(m[0]) - 5}" y="${sy(m[1]) - 5}" width="10" height="10" fill="#2e6f9e" stroke="#fff"><title>Drag to curve this segment; double-click for straight</title></rect>`; } }); } }
    if (s.t === "aisle") { const a = d.aisles[s.i]; if (a) { a.path.forEach((p, k) => { g += `<circle class="pk-v" data-hd="ae:${s.i}:${k}" cx="${sx(p[0])}" cy="${sy(p[1])}" r="6" fill="#fff" stroke="#f28022" stroke-width="2"><title>Drag the aisle's end</title></circle>`; });
      const m = [(a.path[0][0] + a.path[1][0]) / 2, (a.path[0][1] + a.path[1][1]) / 2], L2 = Math.hypot(a.path[1][0] - a.path[0][0], a.path[1][1] - a.path[0][1]) || 1, nn = [-(a.path[1][1] - a.path[0][1]) / L2, (a.path[1][0] - a.path[0][0]) / L2], h = [m[0] + nn[0] * (a.w / 2 + 2.5), m[1] + nn[1] * (a.w / 2 + 2.5)];
      g += `<g class="pk-v" data-hd="arot:${s.i}"><circle cx="${sx(h[0])}" cy="${sy(h[1])}" r="10" fill="#fff" stroke="#f28022" stroke-width="2" data-hd="arot:${s.i}"><title>Turn the car park: the grid and every aisle with this one (Alt: this aisle alone; Shift: 15° steps)</title></circle><text x="${sx(h[0])}" y="${sy(h[1]) + 5}" text-anchor="middle" font-size="14" fill="#b4520a" pointer-events="none">↻</text></g>`; } }
    if (s.t === "guide") { const gd = store().guides[s.i], c = gd && GD.clip(gd, viewBox(-60 / SC)); if (gd && gd.src && c) { const m = [(c[0][0] + c[1][0]) / 2, (c[0][1] + c[1][1]) / 2]; g += `<g class="pk-td" data-gdd="${s.i}"><rect data-gdd="${s.i}" x="${sx(m[0]) - 28}" y="${sy(m[1]) - 9}" width="56" height="16" rx="8" fill="#fff" stroke="#0f9d8a" /><text data-gdd="${s.i}" x="${sx(m[0])}" y="${sy(m[1]) + 3}" text-anchor="middle" font-size="10" font-weight="700" fill="#0f9d8a">${Math.round(Math.abs(GD.distTo(gd)) * 1000)}</text><title>Its distance to the edge it was offset from (mm): click to type</title></g>`; } }
  }
  if (can && d.grid.on && TOOL === "select") { const o = d.grid.o; g += `<g class="pk-v" data-hd="grid:0"><circle cx="${sx(o[0])}" cy="${sy(o[1])}" r="10" fill="#fff" stroke="#b07070" stroke-width="2" data-hd="grid:0"><title>The grid's setting-out point: drag it and the grid and its columns move</title></circle><text x="${sx(o[0])}" y="${sy(o[1]) + 4}" text-anchor="middle" font-size="12" fill="#8a4a4a" pointer-events="none">✥</text></g>`; }
  // the dimensions of the one selected (as Revit): click a figure to type it
  g += dimsSvg(X);
  // what is being drawn
  if (DRAW && DRAW.pts.length) { const Q = DRAW.pts.concat(DRAW.hover ? [DRAW.hover] : []); g += `<polyline points="${pts(Q)}" fill="${DRAW.k === "ext" ? "rgba(91,127,166,.08)" : "none"}" stroke="#f28022" stroke-width="2" stroke-dasharray="6 3" pointer-events="none" />`; DRAW.pts.forEach((p) => { g += `<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="3.5" fill="#f28022" pointer-events="none" />`; }); }
  if (DRAW && DRAW.hover && DRAW.hit) g += `<rect x="${sx(DRAW.hover[0]) - 5}" y="${sy(DRAW.hover[1]) - 5}" width="10" height="10" fill="none" stroke="#1f6feb" stroke-width="1.5" pointer-events="none" />`;
  if (DRAG && DRAG.k === "rect" && DRAG.P1) { const [a, b] = [DRAG.P0, DRAG.P1]; g += `<rect x="${sx(Math.min(a[0], b[0]))}" y="${sy(Math.max(a[1], b[1]))}" width="${Math.abs(b[0] - a[0]) * SC}" height="${Math.abs(b[1] - a[1]) * SC}" fill="rgba(242,128,34,.1)" stroke="#f28022" stroke-dasharray="5 3" pointer-events="none" /><text x="${sx(Math.max(a[0], b[0])) + 6}" y="${sy(Math.min(a[1], b[1]))}" font-size="11" fill="#b4520a">${f1(Math.abs(b[0] - a[0]))} × ${f1(Math.abs(b[1] - a[1]))} m</text>`; }
  if (DRAG && DRAG.k === "box" && DRAG.P1) { const [a, b] = [DRAG.P0, DRAG.P1]; g += `<rect x="${sx(Math.min(a[0], b[0]))}" y="${sy(Math.max(a[1], b[1]))}" width="${Math.abs(b[0] - a[0]) * SC}" height="${Math.abs(b[1] - a[1]) * SC}" fill="rgba(31,111,235,.08)" stroke="#1f6feb" stroke-dasharray="4 3" pointer-events="none" />`; }
  if (DRAG && DRAG.hit) g += `<circle cx="${sx(DRAG.hit.p[0])}" cy="${sy(DRAG.hit.p[1])}" r="6" fill="none" stroke="#1f6feb" stroke-width="1.5" pointer-events="none" />`;
  const sb = SC > 8 ? 5 : SC > 3 ? 10 : 20;
  g += `<g transform="translate(16 ${bh - 22})"><rect width="${sb * SC}" height="5" fill="#333" /><text y="-4" font-size="10" fill="#333">${sb} m</text></g>`;
  const T = (id, lab, ttl) => `<button type="button" data-pt2="${id}" class="${TOOL === id ? "on" : ""}" title="${esc(ttl)}">${lab}</button>`;
  host.innerHTML = `${can ? `<div class="un-bar pk-bar">${T("select", "↖ Select", "Click to select (Shift: more); drag to move (it snaps; Alt: free); Shift + drag on the empty plan: a box")}${T("ext", "⬠ Area", "The car park's area: click its corners (snapped to the plate), Enter to close")}${T("entry", "⇥ Entry", "Click an area's edge: an entry / exit")}${T("core", "▦ Core", "Drag a rectangle: a core (lifts, stairs) here")}${T("obst", "▧ Obstacle", "Drag a rectangle: anything the stalls keep clear of")}${T("col", "■ Column", "Click: a column off the grid")}${T("aisle", "⟷ Aisle", "Click its two ends: an aisle with a row of stalls each side")}${T("ramp", "⇗ Ramp", "Click the ramp's centre line, Enter to finish")}<button type="button" data-pa="grid" class="${SEL.some((q) => q.t === "grid") ? "on" : ""}" title="The structural grid: add one over the car park's area, or select it">＃ Grid</button>${T("guide", "╱ Ref line", "A reference line through two points (Shift: 0° / 45° / 90°): everything snaps to it")}${T("offset", "⇉ Offset", "A reference line parallel to an edge (the plate, an area, a core, a column, an aisle, a grid line, another reference line) at a distance you type")}${T("b:car", "+ Car", "Click: a 5 × 2.5 m stall (free, not on an aisle)")}${T("b:dis", "+ ♿", "Click: an accessible stall")}${T("b:mc", "+ M/C", "Click: a motorcycle stall")}${T("b:lgv", "+ L/UL", "Click: a loading bay, 7 × 3.5 m")}<button type="button" data-pa="guides" class="${store().guidesOn ? "on" : ""}" title="Show the reference lines (and snap to them)">┆ Guides</button><button type="button" data-pa="snap" class="${SNAPON ? "on" : ""}" title="Snap to the plate, the areas, the grid, the columns, the cores and the aisles">🧲 Snap</button><button type="button" data-pa="svg" title="The plan as SVG">SVG</button>${hintOf() ? `<div class="pk-hint">${esc(hintOf())}</div>` : ""}</div>` : ""}
    <svg width="${bw}" height="${bh}" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="pk-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#cfd4da"/><line x1="0" y1="0" x2="0" y2="6" stroke="#8a949e" stroke-width="1.2"/></pattern><pattern id="pk-ramp" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#e3eef7"/><path d="M0,8 L8,0" stroke="#9cc0dd" stroke-width="1"/></pattern></defs>${g}</svg>
    ${popup(X)}${PZ.bar(document.body.classList.contains("st-planfull"))}`;
}
/* what the tool in use asks for */
function hintOf() {
  const H = {
    ext: "Area: click its corners (they snap to the plate, the grid and the reference lines); Enter or the first corner closes it.",
    entry: "Entry: click an area's edge.", core: "Core: drag a rectangle.", obst: "Obstacle: drag a rectangle.",
    col: "Column: click (it snaps to the grid's crossings and lines and the reference lines).", aisle: "Aisle: click its two ends.",
    ramp: "Ramp: click its centre line's points; Enter to finish.",
    guide: DRAW && DRAW.pts.length ? "Ref line: click its second point (Shift: 0° / 45° / 90°)." : "Ref line: click its first point.",
    offset: OFFS ? `Offset: type the distance (mm), then Enter - it goes on the side the pointer is.` : "Offset: click an edge - the plate, an area, a core, a column, an aisle, a grid line or a reference line.",
  };
  if (H[TOOL]) return H[TOOL] + "  Esc: done.";
  if (SEL.some((q) => q.t === "grid")) return "Grid: drag a line to move it; ✥ moves it all, ↻ turns it (the aisles with it); click a figure to type a spacing; + adds a bay; right-click a bubble to delete or add a line.";
  return "";
}
/* the polygon of a selected thing (for its dimensions and moves) */
function shapeOf(X, s) {
  const d = X.d;
  if (s.t === "stall") return (X.rows.stalls[s.i] || {}).pts;
  if (s.t === "core") return (d.cores[s.i] || {}).pts;
  if (s.t === "obst") return (d.obst[s.i] || {}).pts;
  if (s.t === "col") { const c = d.cols[s.i]; return c ? P.columns(null, [c])[0].pts : null; }
  if (s.t === "aisle") return X.rows.bands[s.i];
  if (s.t === "entry") return d.entries[s.i] ? gateOf(d.entries[s.i]) : null;
  if (s.t === "ramp") return X.ramps[s.i] ? X.ramps[s.i].geom.band : null;
  if (s.t === "ext") return X.extAt[s.i];
  if (s.t === "guide") return null;
  return null;
}
function dimsSvg(X) {
  if (SEL.length !== 1 || !C.can()) return "";
  const s = SEL[0], Q = shapeOf(X, s); if (!Q || s.t === "ext") return "";
  const faces = [];
  const add = (P0) => { if (!P0 || P0.length < 2 || P0 === Q) return; for (let i = 0; i < P0.length; i++) faces.push([P0[i], P0[(i + 1) % P0.length]]); };
  add(X.l.fp); X.ext.forEach(add); X.d.cores.forEach((c) => add(c.pts)); X.d.obst.forEach((q) => add(q.pts)); X.cols.forEach((c) => add(c.pts));
  if (s.t !== "aisle") X.rows.bands.forEach(add);
  const ang = s.t === "aisle" ? Math.atan2(X.d.aisles[s.i].path[1][1] - X.d.aisles[s.i].path[0][1], X.d.aisles[s.i].path[1][0] - X.d.aisles[s.i].path[0][0]) : (X.d.grid.on ? X.d.grid.ang : 0) * Math.PI / 180;
  const D = TD.dims(Q, { ang }, faces, 40);
  dimsSvg.last = D;
  let g = "";
  D.forEach((dm, k) => {
    const A = [sx(dm.a[0]), sy(dm.a[1])], B = [sx(dm.b[0]), sy(dm.b[1])], M2 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    if (dm.len < 0.001) return;
    if (dm.len * SC < 52) { const sh = 16, nx = -dm.dir[1] * sh, ny = -dm.dir[0] * sh; M2[0] += nx; M2[1] += ny; }
    g += `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#1f6feb" stroke-width="1" pointer-events="none" /><g class="pk-td" data-td="${k}"><rect x="${M2[0] - 24}" y="${M2[1] - 9}" width="48" height="16" rx="8" fill="#fff" stroke="#1f6feb" data-td="${k}" /><text x="${M2[0]}" y="${M2[1] + 3}" text-anchor="middle" font-size="10" font-weight="700" fill="#1f6feb" data-td="${k}">${Math.round(dm.len * 1000)}</text><title>Click and type the distance (mm): the selected one moves</title></g>`;
  });
  return g;
}
function popup(X) {
  if (!SEL.length || !C.can()) return "";
  const d = X.d, s = SEL[0], Q = shapeOf(X, s) || (s.t === "gcol" ? (X.cols.find((c) => c.key === s.i) || {}).pts : null);
  const c = Q ? cen(Q) : s.t === "grid" && d.grid.on ? d.grid.o : MOUSE || [0, 0], Xp = Math.min(sx(c[0]) + 16, ($("#st-pplan").clientWidth || 900) - 360), Yp = Math.max(50, sy(c[1]) - 12);
  let h = "";
  const many = SEL.length > 1;
  if (SEL.every((q) => q.t === "stall")) {
    const st = SEL.map((q) => X.rows.stalls[q.i]).filter(Boolean), ty = [...new Set(st.map((b) => b.type))];
    h = `<b>${many ? `${SEL.length} stalls` : "Stall"}</b><select data-pst>${ty.length > 1 ? `<option selected disabled>mixed</option>` : ""}${Object.entries(P.STALLS).map(([k, q]) => `<option value="${k}"${ty.length === 1 && ty[0] === k ? " selected" : ""}>${esc(q.label)}</option>`).join("")}</select><label class="st-chk"><input type="checkbox" data-pse${st.every((b) => b.ev) ? " checked" : ""}> EV charging-enabling</label><button type="button" data-pa="del" title="The rest of the row moves up">Delete</button><button type="button" data-pa="gap" title="An empty space where it was">Leave a gap</button>`;
  } else if (!many && s.t === "aisle") {
    const a = d.aisles[s.i]; if (!a) return "";
    const sd = (k, lab) => { const S = a.sides[k] || {}; return `<label>${lab} <select data-pas="${k}.angle">${[90, 60, 45, 30, 0].map((v) => `<option value="${v}"${+S.angle === v ? " selected" : ""}>${v}°</option>`).join("")}</select><select data-pas="${k}.stall">${["car", "mc", "lgv"].map((q) => `<option value="${q}"${(S.stall || "car") === q ? " selected" : ""}>${esc(P.STALLS[q].label)}</option>`).join("")}</select><label class="st-chk"><input type="checkbox" data-pas="${k}.fill"${S.fill !== false ? " checked" : ""}> stalls</label></label>`; };
    h = `<b>Aisle</b><label>w <input type="number" step="0.1" data-paw value="${esc(a.w)}" style="width:4.2em"> m</label><select data-pway><option value="1"${a.way !== 2 ? " selected" : ""}>one-way</option><option value="2"${a.way === 2 ? " selected" : ""}>two-way</option></select>${sd("l", "left")}${sd("r", "right")}<button type="button" data-pa="flip" title="Turn its way round">⇄</button><button type="button" data-pa="del">Delete</button><small>${f1(Math.hypot(a.path[1][0] - a.path[0][0], a.path[1][1] - a.path[0][1]))} m · drag it across or by its ends</small>`;
  } else if (!many && s.t === "ramp") {
    const r = d.ramps[s.i]; if (!r) return "";
    h = `<b>Ramp</b><select data-prk><option value="straight"${r.kind !== "helical" ? " selected" : ""}>straight</option><option value="helical"${r.kind === "helical" ? " selected" : ""}>helical</option></select><select data-prd><option value="up"${r.to !== "down" ? " selected" : ""}>up</option><option value="down"${r.to === "down" ? " selected" : ""}>down</option></select><label class="st-chk"><input type="checkbox" data-pr2w${r.twoWay ? " checked" : ""}> 2-way</label><label>w <input type="number" step="0.05" data-prw value="${esc(r.w || (r.twoWay ? 6 : 3.5))}" style="width:4em"> m</label><label>rise <input type="number" step="0.05" data-prz value="${esc(r.dz == null ? X.l.h : r.dz)}" style="width:4em"> m</label><label>1:<input type="number" step="0.5" data-prt value="${esc(r.target || 7)}" style="width:3.5em"></label><button type="button" data-pa="fitramp" title="Make it as long as the rise needs at this gradient">Fit the length</button><button type="button" data-pa="del">Delete</button>`;
  } else if (!many && s.t === "core") {
    const q = d.cores[s.i]; if (!q) return "";
    h = `<b>Core</b><input data-pcl value="${esc(q.label || "")}" placeholder="label" style="width:8em">${q.from ? `<button type="button" data-pa="detach" title="Not linked to the tower's floor any more: move and change it here">Detach ⛓</button>` : ""}<button type="button" data-pa="del">Delete</button>`;
  } else if (!many && s.t === "entry") {
    const e = d.entries[s.i]; if (!e) return "";
    h = `<b>Entry</b><select data-pek>${[["both", "in / out"], ["in", "in"], ["out", "out"]].map(([v, t]) => `<option value="${v}"${(e.kind || "both") === v ? " selected" : ""}>${t}</option>`).join("")}</select><label>w <input type="number" step="0.1" data-pew value="${esc(e.w || 7.3)}" style="width:4em"> m</label><button type="button" data-pa="del">Delete</button>`;
  } else if (!many && s.t === "gcol") {
    const c = X.cols.find((q) => q.key === s.i) || {}, own = !!(d.grid.colSize || {})[s.i], G = P.gridLines(gridOf(d)), [i, j] = String(s.i).split(",").map(Number), nm = (G.lines.find((q) => q.k === "u" && q.i === i) || {}).lab + "/" + (G.lines.find((q) => q.k === "v" && q.j === j) || {}).lab;
    h = `<b>Column ${esc(nm)}</b><label><input type="number" step="0.05" min="0.2" data-pgcs="w" value="${esc(c.w)}" style="width:4em"> × <input type="number" step="0.05" min="0.2" data-pgcs="h" value="${esc(c.h)}" style="width:4em"> m</label>${own ? `<button type="button" data-pa="colgrid" title="Back to the grid's column size">Grid's size</button>` : ""}<button type="button" data-pa="omit">Omit it</button>`;
  } else if (!many && s.t === "grid") {
    h = `<b>Grid</b><div class="fl-set">${gridFields(d.grid, "")}</div><button type="button" data-pa="gridfit" title="Its setting-out point at the area's corner, bays of its first spacing to cover the area">Fit to the area</button><button type="button" data-pa="griddel">Delete the grid</button>`;
  } else if (!many && s.t === "guide") {
    const gd = store().guides[s.i]; if (!gd) return "";
    h = `<b>Reference line</b>${gd.src ? `<label>offset <input type="number" step="10" data-pgdd value="${esc(Math.round(Math.abs(GD.distTo(gd)) * 1000))}" style="width:5.5em"> mm</label>` : ""}<button type="button" data-pa="del">Delete</button><small>drag it across; everything snaps to it</small>`;
  } else if (!many && s.t === "ext") {
    const E = d.extents[s.i]; if (!E) return "";
    h = `<b>Car park area</b><small>${f0(P.area(X.extAt[s.i] || []))} m²</small>${E.src === "plate" ? `<label>from the plate, set in <input type="number" step="0.1" min="0" data-pextoff value="${esc(E.off == null ? 0.5 : E.off)}" style="width:4em"> m</label><button type="button" data-pa="detach-ext" title="An area of its own, at the corners it has now: drag them, add or take out corners (or just drag a corner)">Detach</button>` : !X.l.site ? `<button type="button" data-pa="relink" title="Follow the plate again, set in as before">Re-link to the plate</button>` : ""}<button type="button" data-pa="del">Delete</button><small>drag its corners; + adds one; right-click a corner to take it out</small>`;
  } else h = `<b>${SEL.length} selected</b><button type="button" data-pa="del">Delete</button><small>drag to move them together; arrow keys nudge</small>`;
  return `<div class="fl-pop" style="left:${Xp}px;top:${Yp}px">${h}</div>`;
}

/* ---------- edits */
/* the car park turned by dd degrees: the grid, every aisle, the free stalls and the extra columns, about the grid's
   setting-out point (or the area's middle) */
function turnLevel(X, dd, gridOnly) {
  const d = X.d, about = d.grid.on ? d.grid.o.slice() : cen(X.ext[0] || X.l.fp || [[0, 0]]);
  const r = P.rotateLevel(d, dd, about);
  if (d.grid.on) d.grid = Object.assign(d.grid, r.grid);
  d.aisles = r.aisles; d.free = r.free; d.cols = r.cols; d.fill = r.fill; void gridOnly;
}
function onChange(ev) {
  const t = ev.target, md = model(); if (!md) return;
  const L = levels(md), l = curLevel(L), X = derive(l, md, L), d = X.d, p = store();
  if (t.dataset.pk === "sel") { p.sel = t.value; SEL = []; DRAW = null; C.save(); return render(); }
  if (!C.can()) return;
  // the aisles' direction changed with aisles there: the grid and every aisle turn together (their rows with them)
  if (t.dataset.pf === "angle" && d.aisles.length) { const dd = Number(t.value) - Number(d.fill.angle || 0); if (isFinite(dd) && Math.abs(dd) > 1e-9) { turnLevel(X, dd); toast(`The car park turned ${R3(dd)}°: the grid and the aisles with it`); } return changed(); }
  if (t.dataset.pf) { d.fill[t.dataset.pf] = t.dataset.pf === "cross" || t.dataset.pf === "stall" ? t.value : Number(t.value); return changed(); }
  if (t.dataset.pgcs) { const s0 = SEL[0]; if (!s0 || s0.t !== "gcol") return; const c = X.cols.find((q) => q.key === s0.i) || {}, cs = d.grid.colSize = Object.assign({}, d.grid.colSize || {}), z = cs[s0.i] ? cs[s0.i].slice() : [c.w, c.h], v = Math.max(0.2, Number(t.value) || 0.6); z[t.dataset.pgcs === "w" ? 0 : 1] = v; cs[s0.i] = z; return changed(); }
  if (t.dataset.pgdd != null) { const s0 = SEL[0], gd = s0 && store().guides[s0.i]; if (gd) store().guides[s0.i] = GD.setDist(gd, Math.max(0, Number(t.value) || 0) / 1000); return changed(); }
  if (t.dataset.pextoff != null) { const s0 = SEL[0], E = s0 && d.extents[s0.i]; if (E) E.off = Math.max(0, Number(t.value) || 0); return changed(); }
  if (t.dataset.pp) { p.prov[t.dataset.pp] = t.type === "checkbox" ? t.checked : Number(t.value); return changed(); }
  if (t.dataset.pg) {
    const g = d.grid, k = t.dataset.pg;
    if (k === "on") { g.on = t.checked; if (g.on && (!g.o || (!g.o[0] && !g.o[1]))) { const P0 = l.fp && l.fp.length ? l.fp : md.site; const b = bbox(P0); g.o = [R3(b[0]), R3(b[1])]; g.ang = R3(longestAng(P0)); } }
    else if (k === "xs" || k === "ys") g[k] = P.parseSpacings(t.value).map(R3);
    else if (k === "ang") { const dd = Number(t.value) - Number(g.ang || 0); if (!isFinite(dd)) return; if (d.aisles.length) turnLevel(X, dd, true); else g.ang = R3(Number(t.value)); return changed(); }
    else if (k === "cw") g.col = [Number(t.value) || 0.6, g.col[1]];
    else if (k === "ch") g.col = [g.col[0], Number(t.value) || 0.6];
    else if (k === "ox") g.o = [Number(t.value) || 0, g.o[1]];
    else if (k === "oy") g.o = [g.o[0], Number(t.value) || 0];
    else if (k === "poff") return;
    else g[k] = Number(t.value);
    return changed();
  }
  const s = SEL[0];
  if (t.dataset.pst != null) { for (const q of SEL) { const st = X.rows.stalls[q.i]; if (!st) continue; if (st.free) { const f = d.free[X.rows.stalls.filter((z) => z.free).indexOf(st)]; if (f) { f.type = t.value; resizeFree(f); } } } stallsEdit(X, (it) => { it.type = t.value; }); return changed(); }
  if (t.dataset.pse != null) { stallsEdit(X, (it) => { if (t.checked) delete it.ev; else it.ev = false; }); return changed(); }
  if (s && s.t === "aisle") {
    const a = d.aisles[s.i];
    if (t.dataset.paw != null) { a.w = Math.max(3, Number(t.value) || 6); return changed(); }
    if (t.dataset.pway != null) { a.way = +t.value; a.w = P.aisleFor((a.sides.l || {}).angle || 90, a.way).want; return changed(); }
    if (t.dataset.pas) { const [k, f] = t.dataset.pas.split("."), S = a.sides[k]; if (f === "fill") S.fill = t.checked; else if (f === "angle") { S.angle = +t.value; a.w = Math.max(P.aisleFor(a.sides.l.angle, a.way).want, P.aisleFor(a.sides.r.angle, a.way).want); } else S.stall = t.value; return changed(); }
  }
  if (s && s.t === "ramp") {
    const r = d.ramps[s.i];
    if (t.dataset.prk != null) { r.kind = t.value; return changed(); }
    if (t.dataset.prd != null) { r.to = t.value; return changed(); }
    if (t.dataset.pr2w != null) { r.twoWay = t.checked; r.w = t.checked ? 6 : 3.5; return changed(); }
    if (t.dataset.prw != null) { r.w = Number(t.value) || 3.5; return changed(); }
    if (t.dataset.prz != null) { r.dz = Number(t.value); return changed(); }
    if (t.dataset.prt != null) { r.target = Number(t.value) || 7; return changed(); }
  }
  if (s && s.t === "core" && t.dataset.pcl != null) { d.cores[s.i].label = t.value; return changed(); }
  if (s && s.t === "entry") { const e = d.entries[s.i]; if (t.dataset.pek != null) e.kind = t.value; if (t.dataset.pew != null) e.w = Number(t.value) || 7.3; return changed(); }
}
/* each selected stall on a row: its item edited, fn(item, side) - the row's fill up to it written out as items first
   (the same places: the fill goes on from where the items end) */
function stallsEdit(X, fn) {
  const st = SEL.filter((q) => q.t === "stall").map((q) => X.rows.stalls[q.i]).filter((b) => b && !b.free), rows = new Map();
  for (const b of st) { const k = b.aisle + "|" + b.side; if (!rows.has(k)) rows.set(k, []); rows.get(k).push(b); }
  for (const [k, list] of rows) {
    const [ai, side] = k.split("|"), a = X.d.aisles[+ai], S = a && a.sides[side]; if (!S) continue;
    S.items = Array.isArray(S.items) ? S.items : [];
    const maxK = Math.max(-1, ...list.filter((b) => b.item == null).map((b) => b.k)), map = new Map();
    if (maxK >= 0) for (const b of X.rows.stalls.filter((q) => !q.free && q.aisle === +ai && q.side === side && q.item == null && q.k <= maxK).sort((p, q) => p.k - q.k)) { S.items.push(S.ev === false ? { type: S.stall || "car", ev: false } : { type: S.stall || "car" }); map.set(b.k, S.items.length - 1); }
    for (const b of list) { const idx = b.item != null ? b.item : map.get(b.k); if (idx != null && S.items[idx]) fn(S.items[idx], S); }
  }
}
const toGap = (it, S) => { const z = P.stallSize(it.type || S.stall || "car", S.angle == null ? 90 : S.angle); delete it.type; delete it.ev; it.gap = R3(z.pitch); };
function resizeFree(f) {
  const S = P.STALLS[f.type] || P.STALLS.car, Q = f.pts, e1 = [Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]], e2 = [Q[3][0] - Q[0][0], Q[3][1] - Q[0][1]], l1 = Math.hypot(...e1) || 1, l2 = Math.hypot(...e2) || 1;
  const u = [e1[0] / l1, e1[1] / l1], v = [e2[0] / l2, e2[1] / l2], o = Q[0];
  f.pts = [o, [o[0] + u[0] * S.w, o[1] + u[1] * S.w], [o[0] + u[0] * S.w + v[0] * S.l, o[1] + u[1] * S.w + v[1] * S.l], [o[0] + v[0] * S.l, o[1] + v[1] * S.l]].map(RP);
}
function longestAng(Pl) { let best = 0, bl = 0; for (let i = 0; i < Pl.length; i++) { const a = Pl[i], b = Pl[(i + 1) % Pl.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > bl) { bl = L; best = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; } } while (best < -90) best += 180; while (best > 90) best -= 180; return best; }
function onClick(ev) {
  const btn = ev.target.closest("button,[data-td]"); if (!btn) return;
  const host = $("#st-pplan");
  if (btn.dataset.pz) { PZ.barClick(ZM, btn, host.getBoundingClientRect(), () => draw()); return draw(); }
  if (btn.dataset.pt2) { TOOL = btn.dataset.pt2; SEL = []; OFFS = null; DRAW = ["ext", "ramp", "aisle", "guide"].includes(TOOL) ? { k: TOOL, pts: [] } : null; return draw(); }
  if (btn.dataset.td != null) return typeDim(btn, +btn.dataset.td);
  if (btn.dataset.psel) { const [t, i] = btn.dataset.psel.split(":"); SEL = [{ t, i: +i }]; return render(); }
  const md = model(); if (!md) return;
  const L = levels(md), l = curLevel(L), X = derive(l, md, L), d = X.d;
  if (btn.dataset.pcore && C.can()) {
    const t = towerCores().find((q) => q.group === btn.dataset.pcore); if (!t) return;
    for (const [k, pc] of t.pieces.entries()) if (!d.cores.some((c) => c.from === t.group + ":" + k)) d.cores.push({ pts: pc.pts, kind: pc.kind, label: pc.label, from: t.group + ":" + k });
    toast(`${t.pieces.length} core piece${t.pieces.length > 1 ? "s" : ""} carried down (they follow the tower's floor; Detach one to change it here)`); return changed();
  }
  const a = btn.dataset.pa; if (!a) return;
  if (a === "guides") { store().guidesOn = !store().guidesOn; C.save(); return draw(); }
  if (C.can()) {
    const areas = () => (X.ext.length ? X.ext : l.site ? [] : [l.fp]);
    if (a === "grid" || a === "gridsel") {
      if (!d.grid.on) {
        if (!areas().length) return toast("Draw the car park's area first", true);
        const ang = R3(longestAng(areas()[0]));
        d.grid = Object.assign(d.grid, P.gridFit({ ang, col: d.grid.col }, areas(), 8.1));
        if (!d.aisles.length) d.fill.angle = ang;   // the aisles to come along the grid
        toast("A grid of 8.1 m bays over the area: drag its lines, ✥ and ↻; click a figure to type a spacing");
      }
      TOOL = "select"; SEL = [{ t: "grid", i: 0 }]; return d.grid.on ? changed() : render();
    }
    if (a === "gridfit") { const sp = P.parseSpacings(d.grid.xs)[0] || 8.1; d.grid = Object.assign(d.grid, P.gridFit(d.grid, areas(), sp)); return changed(); }
    if (a === "griddel") { if (!confirm("Delete the structural grid and its columns?")) return; d.grid.on = false; SEL = []; return changed(); }
    if (a === "detach-ext" && SEL[0] && SEL[0].t === "ext") { detachExt(X, SEL[0].i); return changed(); }
    if (a === "relink" && SEL[0] && SEL[0].t === "ext") { const E = d.extents[SEL[0].i]; if (E) { E.src = "plate"; delete E.pts; if (E.off == null) E.off = 0.5; } return changed(); }
    if (a === "colgrid" && SEL[0] && SEL[0].t === "gcol") { if (d.grid.colSize) delete d.grid.colSize[SEL[0].i]; return changed(); }
  }
  if (a === "svg") { const svg = host.querySelector("svg"); if (!svg) return; const c = svg.cloneNode(true); c.querySelectorAll(".pk-v,.pk-td").forEach((x) => x.remove()); const bl = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + c.outerHTML], { type: "image/svg+xml" }); const el = document.createElement("a"); el.href = URL.createObjectURL(bl); el.download = `${nameOf(l).replace(/[^\w\- ]+/g, "_")}.svg`; el.click(); return; }
  if (a === "snap") { SNAPON = !SNAPON; return draw(); }
  if (!C.can()) return;
  if (a === "fromplate") {
    const v = Number(($("[data-pg=poff]") || {}).value); const off = isFinite(v) ? Math.max(0, v) : 0.5;
    const e = d.extents.find((q) => q.src === "plate"); if (e) e.off = off; else d.extents.push({ src: "plate", off });
    return changed();
  }
  if (a === "gridedge") { d.grid.ang = R3(longestAng(l.fp && l.fp.length ? l.fp : md.site)); return changed(); }
  if (a === "filledge") { d.fill.angle = d.grid.on ? d.grid.ang : R3(longestAng(X.ext[0] || l.fp || md.site)); return changed(); }
  if (a === "fill") {
    const areas = X.ext.length ? X.ext : l.site ? [] : [l.fp];
    if (!areas.length) return toast("Draw the car park's area first (on the open site)", true);
    const obs = [...X.cols.map((c) => c.pts), ...d.cores.map((c) => c.pts), ...d.obst.map((q) => q.pts), ...X.ramps.map((g) => grow(g.geom.band, 0.5)), ...d.free.map((f) => f.pts)];
    if (l.site) for (const b of md.blocks) if (!b.on && b.fp.length >= 3) obs.push(b.fp);
    const t0 = Date.now();
    const R = P.autoAisles(areas, { angle: d.fill.angle, way: d.fill.way, th: d.fill.th, stall: d.fill.stall, cross: d.fill.cross, obstacles: obs, entries: d.entries.map((e) => ({ at: e.at })), grid: Object.assign({}, d.grid, { xs: P.parseSpacings(d.grid.xs), ys: P.parseSpacings(d.grid.ys) }) });
    d.aisles = R.aisles; SEL = [];
    if (!R.aisles.length) toast("No aisles fit: try another direction, a smaller aisle, or check the area and the obstacles", true);
    else toast(`${R.n} stalls on ${R.aisles.length} aisles (${Date.now() - t0} ms)`);
    return changed();
  }
  if (a === "clear") { d.aisles = []; SEL = []; return changed(); }
  if (a === "dis") {
    const cars = X.rows.stalls.filter((b) => b.type === "car" || b.type === "dis"), need = P.accessibleFor(cars.length) - cars.filter((b) => b.type === "dis").length;
    if (need <= 0) return toast("This level has the accessible stalls BFA 2008 asks for");
    const E = X.entries.length ? cen(X.entries[0]) : cen(l.fp), order = X.rows.stalls.map((b, i) => ({ b, i, dd: Math.hypot(cen(b.pts)[0] - E[0], cen(b.pts)[1] - E[1]) })).filter((q) => q.b.type === "car" && !q.b.free).sort((p, q) => p.dd - q.dd);
    SEL = order.slice(0, need).map((q) => ({ t: "stall", i: q.i }));
    stallsEdit(X, (it) => { it.type = "dis"; });
    SEL = []; toast(`${need} accessible stall${need > 1 ? "s" : ""} (3.5 m) nearest the entry; the rows re-laid round them`); return changed();
  }
  if (a === "usegfa") {
    const m = C.study().massing, pr = store().prov, by = new Map();
    for (const q of L.filter((x) => !x.site && x.use === "car")) { const st = derive(q, md, L).rows.stalls, sh = P.disregard({ below: q.below, above: q.carAbove, ground: q.ground, constraint: !!pr.constraint, ev: st.every((b) => b.ev !== false) }), k = q.bid + "|" + q.gi, o = by.get(k) || { s: 0, n: 0 }; o.s += sh; o.n++; by.set(k, o); }
    for (const [k, o] of by) { const [bid, gi] = k.split("|"), b = (m.blocks || []).find((x) => x.id === bid); if (b && b.groups[+gi]) b.groups[+gi].acc = R3((1 - o.s / o.n) * 100); }
    toast("The car park floors' GFA % set in 2 · Massing"); return changed();
  }
  if (a === "del") return delSel();
  if (a === "gap") { stallsEdit(X, toGap); SEL = []; return changed(); }
  if (a === "flip" && SEL[0] && SEL[0].t === "aisle") { const x = d.aisles[SEL[0].i]; x.path.reverse(); const t2 = x.sides.l; x.sides.l = x.sides.r; x.sides.r = t2; return changed(); }
  if (a === "fitramp" && SEL[0] && SEL[0].t === "ramp") { const r = d.ramps[SEL[0].i]; const f = P.fitToGradient(Object.assign({}, r, { dz: r.dz == null ? l.h : r.dz }), r.target || 7); r.path = f.path; r.target = f.target; return changed(); }
  if (a === "detach" && SEL[0] && SEL[0].t === "core") { delete d.cores[SEL[0].i].from; return changed(); }
  if (a === "omit" && SEL[0] && SEL[0].t === "gcol") { (d.grid.colsOff = d.grid.colsOff || []).push(SEL[0].i); SEL = [{ t: "grid", i: 0 }]; return changed(); }
}
function grow(Q, m) { const c = cen(Q); return Q.map((p) => { const dx = p[0] - c[0], dy = p[1] - c[1], L = Math.hypot(dx, dy) || 1; return [p[0] + dx / L * m, p[1] + dy / L * m]; }); }
function delSel() {
  const md = model(); if (!md || !SEL.length) return;
  const L = levels(md), l = curLevel(L), X = derive(l, md, L), d = X.d;
  if (SEL.some((q) => q.t === "grid") && !confirm("Delete the structural grid and its columns?")) return;
  // stalls on rows: their items out (the rest move up); free ones out
  const st = SEL.filter((q) => q.t === "stall").map((q) => X.rows.stalls[q.i]).filter(Boolean);
  const freeGone = new Set(st.filter((b) => b.free).map((b) => X.rows.stalls.filter((z) => z.free).indexOf(b)));
  if (st.some((b) => !b.free)) { stallsEdit(X, (it) => { it.del = true; }); for (const a of d.aisles) for (const k of ["l", "r"]) if (a.sides[k]) a.sides[k].items = (a.sides[k].items || []).filter((it) => !it.del); }
  d.free = d.free.filter((_, i) => !freeGone.has(i));
  const rm = (k, t) => { const idx = new Set(SEL.filter((q) => q.t === t).map((q) => q.i)); d[k] = d[k].filter((_, i) => !idx.has(i)); };
  rm("aisles", "aisle"); rm("cores", "core"); rm("obst", "obst"); rm("ramps", "ramp"); rm("entries", "entry"); rm("extents", "ext"); rm("cols", "col");
  { const gi = new Set(SEL.filter((q) => q.t === "guide").map((q) => q.i)); if (gi.size) store().guides = store().guides.filter((_, i) => !gi.has(i)); }
  if (SEL.some((q) => q.t === "grid")) d.grid.on = false;
  for (const q of SEL.filter((z) => z.t === "gcol")) (d.grid.colsOff = d.grid.colsOff || []).push(q.i);
  SEL = []; changed();
}
/* the selected moved by dd: aisles, cores, obstacles, free stalls, columns, entries, ramps, areas (drawn ones) */
function moveSel(dd) {
  const md = model(), L = levels(md), l = curLevel(L), X = derive(l, md, L), d = X.d, mv = (p) => RP([p[0] + dd[0], p[1] + dd[1]]);
  const freeIdx = X.rows.stalls.filter((z) => z.free);
  for (const s of SEL) {
    if (s.t === "aisle" && d.aisles[s.i]) d.aisles[s.i].path = d.aisles[s.i].path.map(mv);
    if (s.t === "core" && d.cores[s.i]) { d.cores[s.i].pts = d.cores[s.i].pts.map(mv); delete d.cores[s.i].from; }
    if (s.t === "obst" && d.obst[s.i]) d.obst[s.i].pts = d.obst[s.i].pts.map(mv);
    if (s.t === "col" && d.cols[s.i]) d.cols[s.i].at = mv(d.cols[s.i].at);
    if (s.t === "entry" && d.entries[s.i]) d.entries[s.i].at = mv(d.entries[s.i].at);
    if (s.t === "ramp" && d.ramps[s.i]) d.ramps[s.i].path = AP.moved(d.ramps[s.i].path, dd).map((v) => ({ p: RP(v.p), b: v.b }));
    if (s.t === "ext" && d.extents[s.i] && d.extents[s.i].src !== "plate") d.extents[s.i].pts = d.extents[s.i].pts.map(mv);
    if (s.t === "grid") d.grid.o = mv(d.grid.o);
    if (s.t === "guide") { const gd = store().guides[s.i]; if (gd) { const L2 = Math.hypot(gd.b[0] - gd.a[0], gd.b[1] - gd.a[1]) || 1; store().guides[s.i] = GD.moveBy(gd, dd[0] * -(gd.b[1] - gd.a[1]) / L2 + dd[1] * (gd.b[0] - gd.a[0]) / L2); } }
    if (s.t === "stall") { const b = X.rows.stalls[s.i]; if (b && b.free) { const f = d.free[freeIdx.indexOf(b)]; if (f) f.pts = f.pts.map(mv); } }
  }
  // row stalls moved: they leave their rows (a gap where each was) and stand free where they are put
  const rowSt = SEL.filter((q) => q.t === "stall").map((q) => X.rows.stalls[q.i]).filter((b) => b && !b.free);
  if (rowSt.length) { const keep = rowSt.map((b) => ({ pts: b.pts.map(mv), type: b.type, ev: b.ev })); stallsEdit(X, toGap); d.free.push(...keep); SEL = []; }
}
/* an area from the plate turned into one of its own, at the corners it has now */
function detachExt(X, i) {
  const E = X.d.extents[i], Q = X.extAt[i]; if (!E || E.src !== "plate" || !Q) return false;
  E.src = "draw"; E.pts = Q.map(RP); delete E.off;
  toast("The area is its own now, detached from the plate (Re-link to the plate brings it back)");
  return true;
}
/* a figure typed over the plan: at an element (or a plan point), in mm; apply(metres) */
function askNum(at, mm, apply, title) {
  const host = $("#st-pplan"), hb = host.getBoundingClientRect();
  const old = host.querySelector(".un-dimin"); if (old) old.remove();
  const inp = document.createElement("input"); inp.type = "number"; inp.step = "10"; inp.className = "un-dimin"; inp.value = Math.round(mm); inp.title = title || "mm";
  let X0, Y0; if (Array.isArray(at)) { X0 = sx(at[0]); Y0 = sy(at[1]); } else { const b = at.getBoundingClientRect(); X0 = b.left + b.width / 2 - hb.left; Y0 = b.top + b.height / 2 - hb.top; }
  inp.style.left = (X0 - 36) + "px"; inp.style.top = (Y0 - 12) + "px";
  host.appendChild(inp); inp.focus(); inp.select(); setTimeout(() => { if (document.activeElement !== inp && inp.isConnected) { inp.focus(); inp.select(); } }, 0);
  let done = false; const close = () => { if (done) return; done = true; inp.remove(); };
  inp.addEventListener("keydown", (ev) => { ev.stopPropagation(); if (ev.key === "Escape") { ev.preventDefault(); close(); if (TOOL === "offset") { OFFS = null; draw(); } } else if (ev.key === "Enter") { ev.preventDefault(); const v = Number(inp.value) / 1000; close(); if (isFinite(v) && v >= 0) apply(v); } });
  inp.addEventListener("blur", close); inp.addEventListener("pointerdown", (ev) => ev.stopPropagation());
  return inp;
}
/* a dimension typed: the one selected moves along it */
function typeDim(el, k) {
  const D = (dimsSvg.last || [])[k]; if (!D) return;
  const host = $("#st-pplan"), hb = host.getBoundingClientRect(), b = el.getBoundingClientRect();
  const old = host.querySelector(".un-dimin"); if (old) old.remove();
  const inp = document.createElement("input"); inp.type = "number"; inp.step = "10"; inp.className = "un-dimin"; inp.value = Math.round(D.len * 1000); inp.title = "mm";
  inp.style.left = (b.left + b.width / 2 - hb.left - 36) + "px"; inp.style.top = (b.top + b.height / 2 - hb.top - 12) + "px";
  host.appendChild(inp); inp.focus(); inp.select();
  let done = false; const close = () => { if (done) return; done = true; inp.remove(); };
  inp.addEventListener("keydown", (ev) => { ev.stopPropagation(); if (ev.key === "Escape") { ev.preventDefault(); close(); } else if (ev.key === "Enter") { ev.preventDefault(); const v = Number(inp.value) / 1000; close(); if (isFinite(v) && v >= 0) { moveSel(TD.moveFor(D, v)); changed(); } } });
  inp.addEventListener("blur", close); inp.addEventListener("pointerdown", (ev) => ev.stopPropagation());
}

/* ---------- drawing (areas, ramps, aisles), placing, selecting, dragging */
function finishDraw() {
  const md = model(); if (!md || !DRAW) return;
  const L = levels(md), l = curLevel(L), d = lvData(l.key), Q = DRAW.pts.map(RP), k = DRAW.k;
  DRAW = null;
  if (k === "guide" && Q.length >= 2) { if (Math.hypot(Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]) < 0.05) { TOOL = "select"; return draw(); } store().guides.push(GD.through(Q[0], Q[1])); SEL = [{ t: "guide", i: store().guides.length - 1 }]; DRAW = { k: "guide", pts: [] }; return changed(); }
  if (k === "ext" && Q.length >= 3) { d.extents.push({ pts: Q, src: "draw" }); SEL = [{ t: "ext", i: d.extents.length - 1 }]; }
  else if (k === "ramp" && Q.length >= 2) { const up = L[L.indexOf(l) + 1]; d.ramps.push({ path: Q.map((p) => ({ p, b: 0 })), w: 3.5, kind: "straight", to: "up", dz: up && !up.site ? R3(up.z0 - l.z0) : R3(l.h || 3.6), target: 7 }); SEL = [{ t: "ramp", i: d.ramps.length - 1 }]; }
  else if (k === "aisle" && Q.length >= 2) { const sd = () => ({ angle: d.fill.th, stall: d.fill.stall, items: [], fill: true, start: 0 }); d.aisles.push({ path: [Q[0], Q[Q.length - 1]], w: P.aisleFor(d.fill.th, d.fill.way).want, way: d.fill.way, sides: { l: sd(), r: sd() } }); SEL = [{ t: "aisle", i: d.aisles.length - 1 }]; }
  TOOL = "select"; changed();
}
function hitOf(el) { const h = el && el.closest && el.closest("[data-hit]"); if (!h) return null; const [t, i] = h.dataset.hit.split(":"); return { t, i: t === "gcol" || t === "goff" ? i + (h.dataset.hit.split(":")[2] ? ":" + h.dataset.hit.split(":")[2] : "") : +i }; }
function wirePlan(host) {
  host.addEventListener("wheel", (ev) => { if (ev.target.closest(".pz-bar,.pk-bar,.fl-pop")) return; ev.preventDefault(); if (PZ.wheel(ZM, ev, host.getBoundingClientRect())) draw(); }, { passive: false });
  host.addEventListener("dblclick", (ev) => {
    const h = ev.target.closest("[data-hd]"); if (!h || !C.can()) { if (DRAW) finishDraw(); return; }
    const [k, i, j] = h.dataset.hd.split(":"); const md = model(), l = curLevel(levels(md)), d = lvData(l.key);
    if (k === "rb") { d.ramps[+i].path[+j].b = 0; changed(); }
  });
  host.addEventListener("contextmenu", (ev) => {
    const gb = ev.target.closest("[data-gb]");
    if (gb && C.can()) {
      ev.preventDefault();
      const [ax, i] = gb.dataset.gb.split(":"), md = model(), l = curLevel(levels(md)), d = lvData(l.key), n = P.parseSpacings(ax === "u" ? d.grid.xs : d.grid.ys).length;
      SEL = [{ t: "grid", i: 0 }];
      PT.ctx(ev, [
        { label: "Delete this grid line", danger: true, disabled: n < 1, action: () => { d.grid = Object.assign(d.grid, P.gridDelLine(d.grid, ax, +i)); changed(); } },
        { label: "Add a line half-way after it", disabled: +i >= n, action: () => { d.grid = Object.assign(d.grid, P.gridAddLine(d.grid, ax, +i)); changed(); } },
        { label: "Add a line half-way before it", disabled: +i < 1, action: () => { d.grid = Object.assign(d.grid, P.gridAddLine(d.grid, ax, +i - 1)); changed(); } },
      ]);
      return;
    }
    const h = ev.target.closest("[data-hd]"); if (!h || !C.can()) return; ev.preventDefault();
    const [k, i, j] = h.dataset.hd.split(":"); const md = model(), l = curLevel(levels(md)), d = lvData(l.key);
    if (k === "rv" && d.ramps[+i].path.length > 2) { d.ramps[+i].path.splice(+j, 1); changed(); }
    if (k === "ext" && d.extents[+i].pts.length > 3) { d.extents[+i].pts.splice(+j, 1); changed(); }
  });
  host.addEventListener("pointerdown", (ev) => {
    if (ev.target.closest(".pz-bar,.pk-bar,.fl-pop,.un-dimin,[data-td]")) return;
    if (PZ.down(ZM, ev)) { DRAG = null; return; }
    if (ev.button === 2) return;   // the right button: its menu
    const md = model(); if (!md) return;
    {
      const L0 = levels(md), l0 = curLevel(L0), X0 = LAST && LAST.l.key === l0.key ? LAST : derive(l0, md, L0), d0 = X0.d, can0 = C.can();
      const gsp = ev.target.closest("[data-gsp]"), gadd = ev.target.closest("[data-gadd]"), gdd = ev.target.closest("[data-gdd]"), gb = ev.target.closest("[data-gb]"), gl = ev.target.closest("[data-gl]");
      if (gsp && can0) { ev.preventDefault(); const [ax, k] = gsp.dataset.gsp.split(":"), S = P.parseSpacings(ax === "u" ? d0.grid.xs : d0.grid.ys); askNum(gsp, (S[+k] || 0) * 1000, (v) => { d0.grid = Object.assign(d0.grid, P.gridSpacing(d0.grid, ax, +k, v)); changed(); }, "the spacing (mm)"); return; }
      if (gadd && can0) { ev.preventDefault(); const [ax, w] = gadd.dataset.gadd.split(":"); d0.grid = Object.assign(d0.grid, P.gridAddLine(d0.grid, ax, w)); return changed(); }
      if (gdd && can0) { ev.preventDefault(); const i = +gdd.dataset.gdd, gd = store().guides[i]; askNum(gdd, Math.abs(GD.distTo(gd)) * 1000, (v) => { store().guides[i] = GD.setDist(gd, v); changed(); }, "the offset (mm)"); return; }
      if ((gb || gl) && TOOL === "select") {
        const was = SEL.some((q) => q.t === "grid");
        if (!was || !gl || !can0) { SEL = [{ t: "grid", i: 0 }]; return render(); }
        const [ax, i] = gl.dataset.gl.split(":");
        DRAG = { k: "gline", ax, i: +i, P0: toPlan(ev), orig: JSON.parse(JSON.stringify(d0.grid)), moved: false }; host.setPointerCapture(ev.pointerId); return;
      }
    }
    const L = levels(md), l = curLevel(L), X = LAST && LAST.l.key === l.key ? LAST : derive(l, md, L), d = X.d, can = C.can(), P0 = toPlan(ev);
    const sn = (p) => (SNAPON && !ev.altKey ? SN.snap(p, snapGeo(X), 10 / SC, 0.05) : { p, kind: "free" });
    if (can && DRAW) { const s = sn(P0); if (DRAW.k === "guide" && DRAW.pts.length === 1 && ev.shiftKey) s.p = GD.ortho(DRAW.pts[0], s.p);
      if (DRAW.k === "guide") { DRAW.pts.push(RP(s.p)); if (DRAW.pts.length === 2) return finishDraw(); return draw(); } if (DRAW.k === "ext" && DRAW.pts.length >= 3 && Math.hypot(s.p[0] - DRAW.pts[0][0], s.p[1] - DRAW.pts[0][1]) * SC < 10) return finishDraw(); DRAW.pts.push(RP(s.p)); if (DRAW.k === "aisle" && DRAW.pts.length === 2) return finishDraw(); return draw(); }
    if (can && TOOL === "offset") {
      // the edge picked: the plate, the areas, the cores, obstacles, columns, aisles, grid lines and reference lines
      const segs = [...P.gridLines(gridOf(d)).lines.map((ln) => [ln.a, ln.b]), ...store().guides.map((gd) => GD.clip(gd, viewBox(50))).filter(Boolean)];
      const e = GD.nearestEdge([l.fp, ...X.ext, ...d.cores.map((c) => c.pts), ...d.obst.map((q) => q.pts), ...X.cols.map((c) => c.pts), ...X.rows.bands], segs, P0, 12 / SC);
      ev.preventDefault();
      if (!e) { toast("Click on an edge: the plate, an area, a core, a column, an aisle, a grid line or a reference line", true); return; }
      OFFS = { seg: e.seg }; draw();
      askNum(P0, OFFV, (v) => { OFFV = v * 1000; const side = MOUSE && Math.abs(GD.side(e.seg[0], e.seg[1], MOUSE)) > 1e-6 ? MOUSE : P0; store().guides.push(GD.offsetLine(e.seg, v, side)); OFFS = null; SEL = [{ t: "guide", i: store().guides.length - 1 }]; changed(); }, "the offset (mm): Enter puts it on the side the pointer is");
      return;
    }
    if (can && (TOOL === "core" || TOOL === "obst")) { DRAG = { k: "rect", P0: RP(sn(P0).p), P1: null }; host.setPointerCapture(ev.pointerId); return; }
    if (can && TOOL === "entry") {
      // on the nearest edge of an area (or the plate): turned with it
      const polys = X.ext.length ? X.ext : [l.fp]; let best = null;
      for (const Q of polys) for (let i = 0; i < Q.length; i++) { const a = Q[i], b = Q[(i + 1) % Q.length], q = AP.nearest([a, b], P0); if (!best || q.d < best.d) best = { d: q.d, p: q.p, ang: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, Q }; }
      if (!best) return;
      // its arrow into the area: the edge's left is inside for an anticlockwise outline
      const cw = P.area(best.Q) && signedArea(best.Q) < 0;
      d.entries.push({ at: RP(best.p), ang: R3(cw ? best.ang + 180 : best.ang), w: 7.3, kind: "both" }); SEL = [{ t: "entry", i: d.entries.length - 1 }]; TOOL = "select"; return changed();
    }
    if (can && TOOL === "col") { d.cols.push({ at: RP(sn(P0).p), w: d.grid.col[0], h: d.grid.col[1], ang: d.grid.on ? d.grid.ang : 0 }); SEL = [{ t: "col", i: d.cols.length - 1 }]; return changed(); }
    if (can && TOOL.startsWith("b:")) {
      const type = TOOL.slice(2), S = P.STALLS[type], a = (d.grid.on ? d.grid.ang : d.fill.angle) * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], v = [-u[1], u[0]], c = sn(P0).p, o = [c[0] - u[0] * S.w / 2 - v[0] * S.l / 2, c[1] - u[1] * S.w / 2 - v[1] * S.l / 2];
      d.free.push({ type, pts: [o, [o[0] + u[0] * S.w, o[1] + u[1] * S.w], [o[0] + u[0] * S.w + v[0] * S.l, o[1] + u[1] * S.w + v[1] * S.l], [o[0] + v[0] * S.l, o[1] + v[1] * S.l]].map(RP) });
      TOOL = "select"; return changed();
    }
    // handles
    const hd = ev.target.closest("[data-hd]");
    if (hd && can) {
      const [k, i, j] = hd.dataset.hd.split(":");
      if ((k === "ext" || k === "extm") && d.extents[+i] && d.extents[+i].src === "plate") detachExt(X, +i);
      if (k === "extm") { const E = d.extents[+i], a = E.pts[+j], b = E.pts[(+j + 1) % E.pts.length]; E.pts.splice(+j + 1, 0, RP([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])); return changed(); }
      // turning: the grid (and the aisles), or from an aisle (Alt: that aisle alone)
      if (k === "grot" || k === "arot") {
        const a = k === "arot" ? d.aisles[+i] : null, c = k === "grot" || (d.grid.on && !ev.altKey) ? d.grid.o.slice() : [(a.path[0][0] + a.path[1][0]) / 2, (a.path[0][1] + a.path[1][1]) / 2];
        DRAG = { k: "turn", alone: k === "arot" && ev.altKey ? +i : null, c, a0: Math.atan2(P0[1] - c[1], P0[0] - c[0]), orig: JSON.parse(JSON.stringify({ grid: d.grid, aisles: d.aisles, free: d.free, cols: d.cols, fill: d.fill })), deg: 0, moved: false };
        host.setPointerCapture(ev.pointerId); return;
      }
      DRAG = { k: "hd", h: k, i: +i, j: +j || 0, P0, orig: JSON.parse(JSON.stringify(k === "grid" ? d.grid.o : k === "ae" ? d.aisles[+i].path : k.startsWith("r") ? d.ramps[+i].path : d.extents[+i].pts)), moved: false }; host.setPointerCapture(ev.pointerId); return;
    }
    const hit = hitOf(ev.target);
    if (hit && hit.t === "goff") { d.grid.colsOff = (d.grid.colsOff || []).filter((q) => q !== hit.i); return changed(); }
    if (hit) {
      // Shift: a click adds it to (or takes it from) the selection; a drag draws a box
      if (ev.shiftKey || ev.ctrlKey || ev.metaKey) { DRAG = { k: "box", P0, P1: null, toggle: hit, sx: ev.clientX, sy: ev.clientY }; host.setPointerCapture(ev.pointerId); return; }
      if (!isSel(hit.t, hit.i)) SEL = [hit];
      DRAG = can ? { k: "move", P0, last: [0, 0], moved: false, shape: SEL.map((s) => shapeOf(X, s) || []).flat(), snap: JSON.stringify(store()) } : null;
      host.setPointerCapture(ev.pointerId); return render();
    }
    if (ev.shiftKey) { DRAG = { k: "box", P0, P1: null, sx: ev.clientX, sy: ev.clientY }; host.setPointerCapture(ev.pointerId); return; }
    DRAG = { k: "pan", x: ev.clientX, y: ev.clientY, px: ZM.px, py: ZM.py, moved: false }; host.setPointerCapture(ev.pointerId);
  });
  host.addEventListener("pointermove", (ev) => {
    MOUSE = toPlan(ev);
    if (PZ.move(ZM, ev, host.getBoundingClientRect())) return draw();
    if (DRAG && (DRAG.k === "gline" || DRAG.k === "turn")) {
      const X = LAST; if (!X) return; const d = X.d, Pn = toPlan(ev);
      if (DRAG.k === "gline") {
        const a = (DRAG.orig.ang || 0) * Math.PI / 180, u = DRAG.ax === "u" ? [Math.cos(a), Math.sin(a)] : [-Math.sin(a), Math.cos(a)];
        let dd = (Pn[0] - DRAG.P0[0]) * u[0] + (Pn[1] - DRAG.P0[1]) * u[1];
        if (!DRAG.moved && Math.abs(dd) * SC < 3) return; DRAG.moved = true;
        // the line onto a corner, an edge or a reference line where it passes near one; else 50 mm steps (Alt: 1 mm)
        const G0 = P.gridLines(gridOf({ grid: DRAG.orig })), ln = G0.lines.find((q) => q.k === DRAG.ax && (DRAG.ax === "u" ? q.i : q.j) === DRAG.i);
        DRAG.hit = null;
        if (ln && SNAPON && !ev.altKey) { const geo = snapGeo(Object.assign({}, X, { d: Object.assign({}, d, { grid: { on: false } }) })), s2 = SN.snap(Pn, geo, 10 / SC, 0); if (s2.kind !== "free") { dd = (s2.p[0] - ln.a[0]) * u[0] + (s2.p[1] - ln.a[1]) * u[1]; DRAG.hit = s2; } else dd = Math.round(dd * 20) / 20; }
        else dd = Math.round(dd * 1000) / 1000;
        d.grid = Object.assign(d.grid, P.gridMoveLine(DRAG.orig, DRAG.ax, DRAG.i, dd));
        return draw();
      }
      // turning: snapped to 1° (Shift: 15°), and to the plate's and the areas' edges
      let deg = (Math.atan2(Pn[1] - DRAG.c[1], Pn[0] - DRAG.c[0]) - DRAG.a0) * 180 / Math.PI;
      while (deg > 180) deg -= 360; while (deg < -180) deg += 360;
      if (!DRAG.moved && Math.abs(deg) < 0.5) return; DRAG.moved = true;
      const base = DRAG.alone != null ? (() => { const p2 = DRAG.orig.aisles[DRAG.alone].path; return Math.atan2(p2[1][1] - p2[0][1], p2[1][0] - p2[0][0]) * 180 / Math.PI; })() : Number(DRAG.orig.grid.on ? DRAG.orig.grid.ang : DRAG.orig.fill.angle) || 0;
      let to = base + deg;
      if (ev.shiftKey) to = Math.round(to / 15) * 15;
      else { const E = [X.l.fp, ...X.ext].filter((q) => q && q.length >= 3).flatMap((q) => q.map((p, i) => { const b = q[(i + 1) % q.length]; return Math.atan2(b[1] - p[1], b[0] - p[0]) * 180 / Math.PI; }));
        const nearE = E.map((e) => { let x = ((to - e) % 90 + 135) % 90 - 45; return { e, x }; }).sort((p, q) => Math.abs(p.x) - Math.abs(q.x))[0];
        to = nearE && Math.abs(nearE.x) < 1.5 ? to - nearE.x : Math.round(to); }
      deg = to - base; DRAG.deg = deg;
      if (DRAG.alone != null) { d.aisles = DRAG.orig.aisles.map((x, k) => (k === DRAG.alone ? P.rotateLevel({ aisles: [x] }, deg, DRAG.c).aisles[0] : x)); }
      else { const r = P.rotateLevel(DRAG.orig, deg, DRAG.c); if (DRAG.orig.grid.on) d.grid = Object.assign(d.grid, r.grid); d.aisles = r.aisles; d.free = r.free; d.cols = r.cols; d.fill = r.fill; }
      return draw();
    }
    if (DRAW && !DRAG) { const X = LAST; if (!X) return; const s = SNAPON && !ev.altKey ? SN.snap(toPlan(ev), snapGeo(X), 10 / SC, 0.05) : { p: toPlan(ev), kind: "free" }; DRAW.hover = s.p; DRAW.hit = s.kind === "point" || s.kind === "cross" || s.kind === "line"; if (!draw.raf) draw.raf = requestAnimationFrame(() => { draw.raf = 0; draw(); }); return; }
    if (!DRAG) return;
    if (DRAG.k === "pan") { const dx = ev.clientX - DRAG.x, dy = ev.clientY - DRAG.y; if (!DRAG.moved && Math.hypot(dx, dy) < 4) return; DRAG.moved = true; ZM.px = DRAG.px + dx; ZM.py = DRAG.py + dy; return draw(); }
    const Pn = toPlan(ev), X = LAST; if (!X) return;
    if (DRAG.k === "box" && !DRAG.P1 && Math.hypot(ev.clientX - DRAG.sx, ev.clientY - DRAG.sy) < 5) return;
    if (DRAG.k === "rect" || DRAG.k === "box") { DRAG.P1 = DRAG.k === "rect" && SNAPON && !ev.altKey ? RP(SN.snap(Pn, snapGeo(X), 10 / SC, 0.05).p) : Pn; return draw(); }
    const d = X.d;
    if (DRAG.k === "hd") {
      DRAG.moved = true;
      const s = SNAPON && !ev.altKey ? SN.snap(Pn, snapGeo(X), 10 / SC, 0.05) : { p: Pn, kind: "free" }; DRAG.hit = s.kind === "point" || s.kind === "cross" || s.kind === "line" ? s : null;
      const p = RP(s.p);
      if (DRAG.h === "grid") d.grid.o = p;
      if (DRAG.h === "ae") { d.aisles[DRAG.i].path[DRAG.j] = p; }
      if (DRAG.h === "rv") d.ramps[DRAG.i].path[DRAG.j].p = p;
      if (DRAG.h === "rb") { const r = d.ramps[DRAG.i], a = r.path[DRAG.j].p, b = r.path[DRAG.j + 1].p; r.path[DRAG.j].b = R3(AP.bulgeThrough(a, b, Pn)); }
      if (DRAG.h === "ext") d.extents[DRAG.i].pts[DRAG.j] = p;
      return draw();
    }
    if (DRAG.k === "move") {
      const raw = [Pn[0] - DRAG.P0[0], Pn[1] - DRAG.P0[1]]; if (!DRAG.moved && Math.hypot(raw[0], raw[1]) * SC < 4) return;
      DRAG.moved = true;
      // a reference line dragged across: through the point it snaps to (the corners, edges and other lines)
      if (SEL.length === 1 && SEL[0].t === "guide") {
        const p = store(), i = SEL[0].i, g0 = DRAG.g0 || (DRAG.g0 = JSON.parse(JSON.stringify(p.guides[i]))), off0 = DRAG.off0 != null ? DRAG.off0 : (DRAG.off0 = GD.side(g0.a, g0.b, DRAG.P0));
        const keep = p.guides; p.guides = keep.filter((_, k) => k !== i);
        const s2 = SNAPON && !ev.altKey ? SN.snap(Pn, snapGeo(X, null), 10 / SC, 0.05) : { p: Pn, kind: "free" };
        p.guides = keep; DRAG.hit = s2.kind !== "free" && s2.kind !== "grid" ? s2 : null;
        p.guides[i] = GD.moveBy(g0, GD.side(g0.a, g0.b, s2.p) - off0);
        return draw();
      }
      const sm = SNAPON && !ev.altKey ? SN.snapMove(DRAG.shape, raw, snapGeo(X, null), 10 / SC) : { d: raw, hit: null };
      const step = [sm.d[0] - DRAG.last[0], sm.d[1] - DRAG.last[1]]; DRAG.last = sm.d; DRAG.hit = sm.hit;
      if (SEL.some((s) => s.t === "stall" && !(X.rows.stalls[s.i] || {}).free)) return;   // row stalls move on release (they leave the row)
      moveSel(step); return draw();
    }
  });
  const end = (ev) => {
    PZ.up(ZM, ev);
    const D = DRAG; DRAG = null; if (!D) return;
    if (D.k === "pan") { if (!D.moved) { SEL = []; render(); } return; }
    if (D.k === "gline" || D.k === "turn") { if (!D.moved) return render(); if (D.k === "turn" && Math.abs(D.deg) > 1e-9) toast(`Turned ${R3(D.deg)}°${D.alone != null ? " (that aisle alone)" : ": the grid and the aisles with it"}`); return changed(); }
    const md = model(); if (!md) return;
    const L = levels(md), l = curLevel(L), X = derive(l, md, L), d = X.d;
    if (D.k === "rect") {
      if (!D.P1 || Math.abs(D.P1[0] - D.P0[0]) < 0.5 || Math.abs(D.P1[1] - D.P0[1]) < 0.5) return draw();
      const [a, b] = [D.P0, D.P1], R = [[Math.min(a[0], b[0]), Math.min(a[1], b[1])], [Math.max(a[0], b[0]), Math.min(a[1], b[1])], [Math.max(a[0], b[0]), Math.max(a[1], b[1])], [Math.min(a[0], b[0]), Math.max(a[1], b[1])]].map(RP);
      if (TOOL === "core") { d.cores.push({ pts: R, kind: "core", label: "Core" }); SEL = [{ t: "core", i: d.cores.length - 1 }]; } else { d.obst.push({ pts: R }); SEL = [{ t: "obst", i: d.obst.length - 1 }]; }
      TOOL = "select"; return changed();
    }
    if (D.k === "box") {
      if (!D.P1) { if (D.toggle) { const k = SEL.findIndex((q) => q.t === D.toggle.t && q.i === D.toggle.i); if (k >= 0) SEL.splice(k, 1); else SEL.push(D.toggle); return render(); } return draw(); }
      const x0 = Math.min(D.P0[0], D.P1[0]), x1 = Math.max(D.P0[0], D.P1[0]), y0 = Math.min(D.P0[1], D.P1[1]), y1 = Math.max(D.P0[1], D.P1[1]), inB = (Q) => { const c = cen(Q); return c[0] >= x0 && c[0] <= x1 && c[1] >= y0 && c[1] <= y1; };
      const add = (t, list) => list.forEach((Q, i) => { if (Q && Q.length && inB(Q) && !isSel(t, i)) SEL.push({ t, i }); });
      add("stall", X.rows.stalls.map((b) => b.pts)); add("core", d.cores.map((c) => c.pts)); add("obst", d.obst.map((q) => q.pts)); add("col", d.cols.map((c) => P.columns(null, [c])[0].pts)); add("ramp", X.ramps.map((g) => g.geom.band)); add("entry", d.entries.map(gateOf));
      return render();
    }
    if (D.k === "hd") { if (D.moved) return changed(); return draw(); }
    if (D.k === "move") {
      if (!D.moved) return;
      if (SEL.some((s) => s.t === "stall" && !(X.rows.stalls[s.i] || {}).free)) { moveSel(D.last); }
      return changed();
    }
  };
  host.addEventListener("pointerup", end); host.addEventListener("pointercancel", end);
  window.addEventListener("resize", () => { if (ON) draw(); });
}
function signedArea(Q) { let s = 0; for (let k = 0; k < Q.length; k++) { const p = Q[k], q = Q[(k + 1) % Q.length]; s += p[0] * q[1] - q[0] * p[1]; } return s / 2; }

/* for the 3D of 2 · Massing: each level's stalls and ramps as they are laid out, [{key, z0, site, stalls: [pts], ramps: [pts]}] */
export function layoutsXY() {
  if (!C) return [];
  const md = model(); if (!md) return [];
  const p = store(), L = levels(md), out = [];
  for (const l of L) { if (!p.levels[l.key]) continue; try { const X = derive(l, md, L); out.push({ key: l.key, z0: l.site ? 0 : l.z0, site: !!l.site, stalls: X.rows.stalls.map((b) => b.pts), ramps: X.ramps.map((g) => g.geom.band) }); } catch (e) { /* a level that cannot be laid out: left out of the 3D */ } }
  return out;
}

/* the step bar's line for 5 · Podium */
export function status() {
  if (!C) return null; const md = model(); if (!md) return null;
  const L = levels(md); if (L.length <= 1) return { meta: "No podium yet" };
  let tot = 0; try { tot = P.dashboard(allLevels(md, L)).tot.total; } catch (e) { tot = 0; }
  if (!tot) return { meta: "No car park yet" };
  let pv = null; try { pv = provision(md); } catch (e) { pv = null; }
  return pv && tot < pv.cars ? { meta: `${tot} stalls · ${pv.cars - tot} short`, warn: true } : { meta: `${tot} stalls` };
}
/* for the browser tests: the view and the last level drawn */
export const _debug = () => ({ SC, OX, OY, X: LAST, SEL });
