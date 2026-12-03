/* Site study, stage 5: the podium and its car park. Each level of the blocks
 * on the ground (the basement, the ground, the podium floors) and the open
 * site at ground level: what is on it (car park, obstacles, ramps), the car
 * park filled with stalls and aisles, the checks (APP-111, BFA 2008), the
 * provision against HKPSG Ch. 8 and the GFA disregarded (APP-2 para 18).
 * The geometry and the rules are in parkcore.js; the level's plate is the
 * massing's (editing it here gives those floors their own plate, as on
 * 4 · Floors), and the roads are 2 · Massing's.
 */
import * as P from "./parkcore.js";
import * as M from "./massingcore.js";
import * as RC from "./roadcore.js";
import * as UC from "./unitcore.js";
import * as FL from "./sitefloor.js";
import * as PZ from "./planzoom.js";
import * as PT from "./plantools.js";
import { toast } from "./tasks-util.js";

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const f0 = (x) => (x == null || isNaN(x) ? "–" : Math.round(x).toLocaleString("en-GB"));
const f1 = (x) => (x == null || isNaN(x) ? "–" : Number(x).toLocaleString("en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
const f2 = (x) => (x == null || isNaN(x) ? "–" : Number(x).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const R3 = (v) => Math.round(v * 1000) / 1000;
let C = null, ON = false, SEL = null, TOOL = "select", DRAG = null, HIST = [], HI = -1;
const ZM = PZ.create();
let SC = 4, OX = 0, OY = 0, VIEWKEY = "";

export function init(ctx) {
  C = ctx;
  const host = $("#st-pplan");
  $("#st-ppanel").addEventListener("change", onChange); $("#st-ppanel").addEventListener("click", onClick);
  { const R = $("#st-pright"); if (R) { R.addEventListener("change", onChange); R.addEventListener("click", onClick); } }
  host.addEventListener("click", onClick); host.addEventListener("change", onChange);
  wirePlan(host);
  document.addEventListener("keydown", (ev) => {
    if (!ON || ev.target.closest("input,select,textarea")) return;
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "z") { ev.preventDefault(); return undo(ev.shiftKey ? 1 : -1); }
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "y") { ev.preventDefault(); return undo(1); }
    if (ev.key === "Escape") { TOOL = "select"; SEL = null; DRAG = null; return draw(); }
    if ((ev.key === "Delete" || ev.key === "Backspace") && SEL && C.can()) { ev.preventDefault(); delSel(); }
  });
}
export function show(on) {
  ON = on;
  $("#st-ppanel").hidden = !on; $("#st-pplan").hidden = !on;
  document.body.classList.toggle("st-podium", on);
  if (on) { if (!HIST.length) snap(); render(); }
}
export function refresh() { if (ON) render(); }

/* ---------- the data: study.podium = {levels: {key: {bays, aisles, ramps, obst, zones, fill}}, prov, slab, sel} */
function store() {
  const s = C.study();
  const p = s.podium = s.podium && typeof s.podium === "object" ? s.podium : {};
  p.levels = p.levels && typeof p.levels === "object" ? p.levels : {};
  p.prov = Object.assign({ gps: 5.5, rail: false, mcPct: 5, retailPer: 200, officePer: 175 }, p.prov || {});
  if (p.slab == null) p.slab = 0.6;
  return p;
}
const lvData = (key) => { const p = store(); const d = p.levels[key] = p.levels[key] || {}; for (const k of ["bays", "aisles", "ramps", "obst", "zones"]) if (!Array.isArray(d[k])) d[k] = []; d.fill = Object.assign({ angle: 0, aisle: 6, cross: "start" }, d.fill || {}); return d; };
function snap() { const j = JSON.stringify(store()); if (HIST[HI] === j) return; HIST = HIST.slice(0, HI + 1); HIST.push(j); if (HIST.length > 60) HIST.shift(); HI = HIST.length - 1; }
function changed() { snap(); C.save(); render(); }
function undo(d) { const i = HI + d; if (i < 0 || i >= HIST.length) return; HI = i; C.study().podium = JSON.parse(HIST[i]); SEL = null; C.save(); render(); }

/* the model in metres about the site's centre; the levels; the site's own ground (the open site) */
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
const nameOf = (l) => (l.site ? "Open site (ground)" : `${l.block} · ${l.below ? l.no : l.ground ? "G/F" : storeyName(l)} · ${(M.USES[l.use] || {}).label || l.use}`);
function storeyName(l) { return typeof l.no === "number" ? `${l.no - 1}/F` : String(l.no); }
function curLevel(L) { const p = store(); let l = L.find((q) => q.key === p.sel); if (!l) l = L.find((q) => q.use === "car") || L.find((q) => q.below) || L[0]; if (l) p.sel = l.key; return l; }

/* what stands on a level: the obstacles drawn, on the open site the buildings; the entries: its ramps, the roads (ground) */
function obstaclesOf(l, md, d) {
  const out = d.obst.map((q) => q.pts);
  if (l.site) for (const b of md.blocks) if (!b.on && b.fp.length >= 3) out.push(b.fp);
  return out;
}
function entriesOf(l, md, d, L) {
  const out = d.ramps.map((r) => r.pts);
  // a ramp on the level below rising to this one ends here
  const i = L.indexOf(l), below = L[i - 1];
  if (below && !below.site && !l.site && below.bid === l.bid) for (const r of lvData(below.key).ramps) if (r.to === "up") out.push(r.pts);
  if (l.ground) for (const r of md.roads) if (r.kind === "veh" || r.kind === "eva") { const q = RC.outlineOf(r); if (q.length >= 3) out.push(q); }
  return out;
}

/* ---------- the provision: the flats from 4 · Floors (or the mix), the uses from the massing */
function provision(md) {
  const flats = [];
  let blocks = 0;
  try {
    for (const o of FL.layouts()) {
      const k = Number(o.x.g.n) || 0;
      if (o.r && (o.r.placed || []).length) for (const q of o.r.placed) flats.push({ gfa: q.fig ? q.fig.gfa : (UC.figures(q.u).gfa || 0), n: k });
      else for (const q of o.mix) flats.push({ gfa: UC.figures(q.u).gfa || 0, n: q.n * k });
    }
  } catch (e) { /* no floors yet */ }
  const st = M.stacks(md), f = M.figures(md, C.siteArea ? C.siteArea() : 0, 0);
  blocks = M.buildings(md).filter((b) => b.storeys.some((q) => q.cls === "dom")).length;
  let retail = 0, office = 0; for (const x of st) for (const q of x.storeys) { if (q.use === "retail" || q.use === "fnb") retail += q.gfa; if (q.use === "non") office += q.gfa; }
  const pv = store().prov;
  return P.provision(Object.assign({}, pv, { flats, dpr: f.dpr || 0, blocks: Math.max(1, blocks), retail, office }));
}
function provided(L) { const all = []; for (const l of L) all.push(...lvData(l.key).bays); return P.counts(all); }

/* ---------- the panel (left) and the results (right) */
function render() {
  const md = model(), P0 = $("#st-ppanel"), RR = $("#st-pright");
  if (!md) { P0.innerHTML = `<section class="st-card"><p class="st-need">Draw the site boundary first (1 · Site).</p></section>`; if (RR) RR.innerHTML = ""; $("#st-pplan").innerHTML = ""; return; }
  const L = levels(md), l = curLevel(L), can = C.can(), dis = can ? "" : " disabled";
  if (!l) { P0.innerHTML = `<section class="st-card"><p class="st-need">Add a podium or a basement in 2 · Massing first: a block on the ground.</p></section>`; if (RR) RR.innerHTML = ""; $("#st-pplan").innerHTML = ""; return; }
  const d = lvData(l.key), cn = P.counts(d.bays), plateA = l.fp && l.fp.length >= 3 ? P.area(l.fp) : 0;
  const opt = L.map((q) => `<option value="${esc(q.key)}"${q.key === l.key ? " selected" : ""}>${esc(nameOf(q))}${lvData(q.key).bays.length ? ` · ${lvData(q.key).bays.length} spaces` : ""}</option>`).join("");
  const head = l.site ? null : Math.max(0, l.h - store().slab);
  P0.innerHTML = `
    <section class="st-card">
      <div class="st-head"><b>5 · Podium</b><span class="muted">its floors and the car park</span></div>
      <label class="st-lbl">Level <select data-pk="sel">${opt}</select></label>
      <p class="muted st-note">${l.site ? "The open site at ground level: outdoor parking, lay-bys for loading and drop-off, along the roads of 2 · Massing." : `${f0(plateA)} m² · storey ${f2(l.h)} m · headroom about ${f2(head)} m (less ${f2(store().slab)} m of structure)${l.below ? " · below ground" : ""}`}</p>
    </section>
    <section class="st-card">
      <div class="st-head"><b>The car park</b><span class="muted">${cn.total} space${cn.total === 1 ? "" : "s"}${d.aisles.length ? ` · ${f1(cn.total ? plateA / cn.total : 0)} m² a space` : ""}</span></div>
      <div class="fl-set">
        <label>Aisles along <input type="number" step="15" data-pf="angle" value="${esc(d.fill.angle)}" style="width:4.5em"${dis}>° (0: east-west)</label>
        <label>Aisle <select data-pf="aisle"${dis}>${[[6, "6.0 m, one-way (90°)"], [7.5, "7.5 m, two-way (90°)"], [5.5, "5.5 m, one-way minimum"], [6.0001, "6.0 m, two-way minimum"]].map(([v, t]) => `<option value="${v}"${+d.fill.aisle === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>
        <label>Cross aisle <select data-pf="cross"${dis}>${[["start", "at the start"], ["end", "at the end"], ["none", "none"]].map(([v, t]) => `<option value="${v}"${d.fill.cross === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>
      </div>
      ${can ? `<div class="st-row"><button type="button" class="primary" data-pa="fill" title="Rows of 5 × 2.5 m spaces each side of the aisles, a cross aisle joining them, clear of the obstacles (APP-111 Table 1)">Fill with spaces</button><button type="button" class="ghost" data-pa="clear">Clear</button><button type="button" class="ghost" data-pa="dis" title="Turn spaces into accessible ones (3.5 m) up to the number BFA 2008 asks for, nearest the first ramp or entry">Accessible spaces</button></div>` : ""}
      <p class="muted st-note">Draw on the plan: <b>Car park area</b> (only that part is filled), <b>Obstacle</b> (a core, a column zone, the tower's walls), <b>Ramp</b> (up to the level above) and single spaces - a car, an accessible space, a motorcycle, a loading bay. Click a space to change its type or mark it not EV charging-enabling.</p>
    </section>
    ${d.ramps.length ? `<section class="st-card"><div class="st-head"><b>Ramps</b></div><table class="ms-groups"><thead><tr><th></th><th>Kind</th><th>Rise</th><th>Width</th><th>Length</th><th>Gradient</th></tr></thead><tbody>${d.ramps.map((r, i) => { const g = rampOf(r); const c = P.rampChecks(g); return `<tr class="${SEL && SEL.t === "ramp" && SEL.i === i ? "sel" : ""}"><td>${i + 1}</td><td><select data-pr="${i}.kind"${dis}><option value="straight"${r.kind !== "helical" ? " selected" : ""}>straight</option><option value="helical"${r.kind === "helical" ? " selected" : ""}>helical</option></select><label class="st-chk"><input type="checkbox" data-pr="${i}.twoWay"${r.twoWay ? " checked" : ""}${dis}>2-way</label></td><td><input type="number" step="0.1" data-pr="${i}.dz" value="${esc(R3(g.dz))}"${dis}> m</td><td>${f2(g.w)} m</td><td>${f1(g.len)} m</td><td class="${c.checks.some((q) => q.lvl === "bad") ? "bad" : ""}">${c.grad ? "1:" + f1(c.grad) : "–"}</td></tr>`; }).join("")}</tbody></table>
      <p class="muted st-note">${esc(P.RAMP.src)}: cars 1:10 desirable, 1:7 at most, 1:6 absolute; one-way 3.0 m between kerbs (helical 3.65 m), two-way 6.0 m (not recommended); straight ramps 5.5 m inner radius at bends, helical 9 m outer. A ramp needs ${f1(P.rampLength(l.h || 3.6).want)} m to rise ${f2(l.h || 3.6)} m at 1:10, ${f1(P.rampLength(l.h || 3.6).max)} m at 1:7.</p></section>` : ""}`;
  if (RR) RR.innerHTML = results(md, L, l, d);
  draw();
}
function rampOf(r) {
  const b = [Math.min(...r.pts.map((p) => p[0])), Math.min(...r.pts.map((p) => p[1])), Math.max(...r.pts.map((p) => p[0])), Math.max(...r.pts.map((p) => p[1]))];
  const w = Math.min(b[2] - b[0], b[3] - b[1]), len = Math.max(b[2] - b[0], b[3] - b[1]);
  return { kind: r.kind || "straight", veh: r.veh || "car", dz: r.dz, w, len, twoWay: !!r.twoWay };
}
function results(md, L, l, d) {
  const pv = provision(md), got = provided(L), pr = store().prov, can = C.can(), dis = can ? "" : " disabled";
  const row = (lab, need, have, ttl) => `<tr title="${esc(ttl || "")}"><td>${lab}</td><td>${f0(need)}</td><td>${f0(have)}</td><td class="${have >= need ? "good" : "bad"}">${have >= need ? "✓" : "✕ " + f0(need - have) + " short"}</td></tr>`;
  const lul = (got.lgv || 0) + (got.hgv || 0);
  const ch = P.levelChecks({ h: l.site ? 99 : l.h, slab: store().slab, bays: d.bays, aisles: d.aisles, ramps: d.ramps.map(rampOf), entries: entriesOf(l, md, d, L) });
  // GFA: each car park floor's share disregarded (APP-2 para 18)
  const carL = L.filter((q) => !q.site && (q.use === "car" || q.use === "load"));
  const gfa = carL.map((q) => { const sh = P.disregard({ below: q.below, above: q.carAbove, ground: q.ground, kind: q.use === "load" ? "load" : "car", constraint: !!pr.constraint, ev: lvData(q.key).bays.every((b) => b.ev !== false) }); const a = q.fp ? P.area(q.fp) : 0; return { q, sh, a }; });
  return `
    <section class="st-card"><div class="st-head"><b>Parking provision</b><span class="muted">HKPSG Ch. 8, private housing</span></div>
      <table class="ms-fig pk-prov"><tbody><tr><th></th><th>Needed</th><th>Drawn</th><th></th></tr>
        ${row("Private cars", pv.cars, (got.car || 0) + (got.dis || 0), "GPS × R1 × R2 × R3, by flat size")}
        ${row("of them accessible", pv.dis, got.dis || 0, "BFA 2008 Div. 2 para 8(2): 1-50: 1, 51-150: 2, 151-250: 3, 251-350: 4, 351-450: 5, above 450: 6")}
        ${row("Motorcycles", pv.mc, got.mc || 0, "the share of the cars set below - check against HKPSG Ch. 8")}
        ${row("Loading / unloading", pv.lul, lul, "1 bay for goods vehicles every 800 flats or part, at least 1 a block (and retail / office by GFA)")}
      </tbody></table>
      <p class="muted st-note">${pv.flats ? `${f0(pv.flats)} flats from 4 · Floors (${pv.rows.map((r) => `${f0(r.flats)} at R1 ${r.r1}`).join(", ")}) · R2 ${pv.R2} · R3 ${pv.R3} (domestic PR)` : "No flats yet: lay out the floors (4 · Floors) or give the groups a unit mix."}${pv.retailCars ? ` · retail ${pv.retailCars}` : ""}${pv.officeCars ? ` · office ${pv.officeCars}` : ""}</p>
      <div class="fl-set">
        <label>1 car space per <input type="number" min="4" max="7" step="0.5" data-pp="gps" value="${esc(pr.gps)}" style="width:4em"${dis}> flats (GPS, 4-7)</label>
        <label class="st-chk"><input type="checkbox" data-pp="rail"${pr.rail ? " checked" : ""}${dis}> within 500 m of a rail station (R2 0.75)</label>
        <label>Motorcycles <input type="number" min="0" max="20" step="1" data-pp="mcPct" value="${esc(pr.mcPct)}" style="width:4em"${dis}> % of the cars</label>
      </div></section>
    <section class="st-card"><div class="st-head"><b>GFA of the car parks</b><span class="muted">PNAP APP-2 para 18</span></div>
      ${gfa.length ? `<table class="ms-fig"><tbody>${gfa.map((g) => `<tr><td>${esc(nameOf(g.q))}</td><td>${f0(g.a)} m²</td><td>${Math.round(g.sh * 100)}% disregarded${g.sh < 1 ? ` · ${f0(g.a * (1 - g.sh))} m² GFA` : ""}</td></tr>`).join("")}</tbody></table>` : `<p class="muted st-note">No car park floors in the massing: set a group's use to Car park in 2 · Massing (+ Basement adds one below the ground).</p>`}
      <label class="st-chk"><input type="checkbox" data-pp="constraint"${pr.constraint ? " checked" : ""}${dis}> site constraints make a basement infeasible, or required under the lease (100%)</label>
      ${can && gfa.length ? `<div class="st-row"><button type="button" class="ghost" data-pa="usegfa" title="Set the car park groups' GFA % in 2 · Massing from these shares">Use in Massing</button></div>` : ""}
      <p class="muted st-note">Underground 100%; above ground, not more than two floors 100%, the others 50%; loading / unloading on the ground 100%, above it 50% - all only where the spaces are EV charging-enabling.</p></section>
    <section class="st-card"><div class="st-head"><b>Checks</b><span class="muted">${esc(nameOf(l))}</span></div>
      ${ch.length ? ch.map((c) => `<p class="ms-ref ${c.lvl === "bad" ? "bad" : "warn"}">${c.lvl === "bad" ? "✕" : "▲"} ${esc(c.msg)}</p>`).join("") : `<p class="ms-ref good">✓ ${d.bays.length ? "Headroom, ramps and the way to every space" : "Nothing on this level yet"}</p>`}
      <p class="muted st-note">Swept paths and turning at the critical places are not checked here: check them with a swept-path tool (APP-111 guideline (vii)).</p></section>`;
}

/* ---------- the plan */
const sx = (x) => OX + x * SC, sy = (y) => OY - y * SC;
const toPlan = (ev) => { const b = $("#st-pplan").getBoundingClientRect(); return [(ev.clientX - b.left - OX) / SC, -(ev.clientY - b.top - OY) / SC]; };
const pts = (Q) => Q.map((p) => sx(p[0]).toFixed(1) + "," + sy(p[1]).toFixed(1)).join(" ");
function draw() {
  const host = $("#st-pplan"); if (!ON || !host) return;
  const md = model(); if (!md) return;
  const L = levels(md), l = curLevel(L); if (!l) return;
  const d = lvData(l.key), bw = host.clientWidth || 900, bh = host.clientHeight || 700, can = C.can();
  // fit the level and what stands on it
  const all = [...(l.fp || []), ...(l.site ? md.site : [])];
  if (!all.length) return;
  const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]), W = Math.max(...xs) - Math.min(...xs) || 1, H = Math.max(...ys) - Math.min(...ys) || 1;
  if (VIEWKEY !== l.key) { PZ.reset(ZM); VIEWKEY = l.key; }
  const fit = Math.min((bw - 120) / W, (bh - 140) / H);
  const z = PZ.apply(ZM, fit, bw / 2 - (Math.min(...xs) + W / 2) * fit, bh / 2 + (Math.min(...ys) + H / 2) * fit + 20, bw, bh);
  SC = z.SC; OX = z.OX; OY = z.OY;
  let g = "";
  // the site and the level's plate
  g += `<polygon points="${pts(md.site)}" fill="#e8efe4" stroke="#b9c7b2" stroke-width="1" />`;
  if (!l.site) g += `<polygon points="${pts(l.fp)}" fill="#fff" stroke="#3a4048" stroke-width="2" />`;
  // the roads (on the ground)
  if (l.ground) for (const r of md.roads) { const q = RC.outlineOf(r); if (q.length >= 3) g += `<polygon points="${pts(q)}" fill="${(RC.KINDS[r.kind] || RC.KINDS.veh).fill}" fill-opacity="0.45" stroke="${(RC.KINDS[r.kind] || RC.KINDS.veh).color}" stroke-width="0.8" pointer-events="none" />`; }
  // the blocks above it (dashed), the buildings on the open site
  for (const b of md.blocks) if (b.fp.length >= 3 && ((l.site && !b.on) || (!l.site && b.on === l.bid))) g += `<polygon points="${pts(b.fp)}" fill="${l.site ? "#d7dbe0" : "none"}" stroke="#6d7680" stroke-width="1" stroke-dasharray="${l.site ? "" : "6 4"}" pointer-events="none" /><text x="${sx(b.fp.reduce((s, p) => s + p[0], 0) / b.fp.length)}" y="${sy(b.fp.reduce((s, p) => s + p[1], 0) / b.fp.length)}" text-anchor="middle" font-size="11" fill="#5b6470" pointer-events="none">${esc(b.name || "")}</text>`;
  // areas, obstacles, aisles, spaces, ramps
  d.zones.forEach((q, i) => { g += `<polygon class="pk-z" data-pz2="${i}" points="${pts(q.pts)}" fill="rgba(91,127,166,.06)" stroke="#5b7fa6" stroke-width="${isSel("zone", i) ? 2.5 : 1}" stroke-dasharray="8 4" />`; });
  d.aisles.forEach((a) => { g += `<polygon points="${pts(a.pts)}" fill="#eef1f4" stroke="none" pointer-events="none" />`; const c = cen(a.pts), bb = bbox(a.pts), along = bb[2] - bb[0] >= bb[3] - bb[1]; if (!a.cross && SC > 3) g += `<text x="${sx(c[0])}" y="${sy(c[1]) + 4}" text-anchor="middle" font-size="${Math.min(12, SC * 1.2)}" fill="#8a949e" pointer-events="none"${along ? "" : ` transform="rotate(-90 ${sx(c[0])} ${sy(c[1])})"`}>⟵ aisle ⟶</text>`; });
  d.obst.forEach((q, i) => { g += `<polygon class="pk-o" data-po="${i}" points="${pts(q.pts)}" fill="url(#pk-hatch)" stroke="#3a4048" stroke-width="${isSel("obst", i) ? 2.5 : 1.2}" />`; });
  const lost = new Set(P.reach({ bays: d.bays, aisles: d.aisles, entries: entriesOf(l, md, d, L) }).lost);
  d.bays.forEach((b, i) => {
    const S = P.STALLS[b.type] || P.STALLS.car, sel = isSel("bay", i), c = cen(b.pts);
    g += `<polygon class="pk-b" data-pb="${i}" points="${pts(b.pts)}" fill="${lost.has(i) && d.aisles.length ? "#fde8e6" : "#fff"}" stroke="${sel ? "#f28022" : S.color}" stroke-width="${sel ? 2.5 : 1}" />`;
    if (SC > 4) g += `<text x="${sx(c[0])}" y="${sy(c[1]) + 3}" text-anchor="middle" font-size="${Math.min(10, SC * 0.9)}" fill="${S.color}" pointer-events="none">${b.type === "dis" ? "♿" : b.type === "mc" ? "M" : b.type === "car" ? (b.ev === false ? "" : "⚡") : b.type.toUpperCase()}</text>`;
  });
  d.ramps.forEach((r, i) => {
    const c = cen(r.pts), bb = bbox(r.pts), along = bb[2] - bb[0] >= bb[3] - bb[1], gr = P.rampChecks(rampOf(r));
    g += `<polygon class="pk-r" data-pr2="${i}" points="${pts(r.pts)}" fill="url(#pk-ramp)" stroke="${isSel("ramp", i) ? "#f28022" : "#2e6f9e"}" stroke-width="${isSel("ramp", i) ? 2.5 : 1.5}" />`;
    g += `<text x="${sx(c[0])}" y="${sy(c[1]) + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="${gr.checks.some((q) => q.lvl === "bad") ? "#c62828" : "#2e6f9e"}" paint-order="stroke" stroke="#fff" stroke-width="3" pointer-events="none"${along ? "" : ` transform="rotate(-90 ${sx(c[0])} ${sy(c[1])})"`}>RAMP ${r.to === "down" ? "DN" : "UP"} ${gr.grad ? "1:" + f1(gr.grad) : ""}</text>`;
  });
  // the plate's corners to drag (its extent: these floors' own plate)
  if (can && !l.site && TOOL === "select") l.fp.forEach((p, i) => { g += `<circle class="pk-v" data-pv="${i}" cx="${sx(p[0])}" cy="${sy(p[1])}" r="6" fill="#fff" stroke="#7a6a55" stroke-width="2"><title>Drag to change the extent of these floors (their own plate in 2 · Massing)</title></circle>`; });
  if (DRAG && DRAG.k === "rect" && DRAG.P1) { const [a, b] = [DRAG.P0, DRAG.P1]; g += `<rect x="${sx(Math.min(a[0], b[0]))}" y="${sy(Math.max(a[1], b[1]))}" width="${Math.abs(b[0] - a[0]) * SC}" height="${Math.abs(b[1] - a[1]) * SC}" fill="rgba(242,128,34,.12)" stroke="#f28022" stroke-dasharray="5 3" pointer-events="none" /><text x="${sx(Math.max(a[0], b[0])) + 6}" y="${sy(Math.min(a[1], b[1]))}" font-size="11" fill="#b4520a">${f1(Math.abs(b[0] - a[0]))} × ${f1(Math.abs(b[1] - a[1]))} m</text>`; }
  // the scale
  const sb = SC > 8 ? 5 : SC > 3 ? 10 : 20;
  g += `<g transform="translate(16 ${bh - 22})"><rect width="${sb * SC}" height="5" fill="#333" /><text y="-4" font-size="10" fill="#333">${sb} m</text></g>`;
  const T = (id, lab, ttl) => `<button type="button" data-pt2="${id}" class="${TOOL === id ? "on" : ""}" title="${esc(ttl)}">${lab}</button>`;
  host.innerHTML = `${can ? `<div class="un-bar pk-bar">${T("select", "↖ Select", "Click a space, ramp, obstacle or area; drag to move it")}${T("zone", "▭ Car park area", "Drag a rectangle: only that part is filled with spaces")}${T("obst", "▦ Obstacle", "Drag a rectangle: a core, a column zone, a wall the spaces keep clear of")}${T("ramp", "⇗ Ramp", "Drag a rectangle along the ramp: it rises to the level above (its length gives the gradient)")}${T("b:car", "+ Car", "Click: a 5 × 2.5 m space")}${T("b:dis", "+ ♿", "Click: an accessible space, 5 × 3.5 m")}${T("b:mc", "+ Motorcycle", "Click: a 2.4 × 1 m space")}${T("b:lgv", "+ L/UL", "Click: a loading bay for a light goods vehicle, 7 × 3.5 m")}${T("b:hgv", "+ L/UL heavy", "Click: a bay for a medium / heavy goods vehicle, 11 × 3.5 m")}<button type="button" data-pa="svg" title="The plan as SVG">SVG</button></div>` : ""}
    <svg width="${bw}" height="${bh}" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="pk-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#cfd4da"/><line x1="0" y1="0" x2="0" y2="6" stroke="#8a949e" stroke-width="1.2"/></pattern><pattern id="pk-ramp" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#e3eef7"/><path d="M0,8 L8,0" stroke="#9cc0dd" stroke-width="1"/></pattern></defs>${g}</svg>
    ${popup(d)}${PZ.bar(document.body.classList.contains("st-planfull"))}`;
}
const cen = (Q) => [Q.reduce((s, p) => s + p[0], 0) / Q.length, Q.reduce((s, p) => s + p[1], 0) / Q.length];
const bbox = (Q) => [Math.min(...Q.map((p) => p[0])), Math.min(...Q.map((p) => p[1])), Math.max(...Q.map((p) => p[0])), Math.max(...Q.map((p) => p[1]))];
const isSel = (t, i) => SEL && SEL.t === t && SEL.i === i;
function popup(d) {
  if (!SEL || !C.can()) return "";
  const q = SEL.t === "bay" ? d.bays[SEL.i] : SEL.t === "ramp" ? d.ramps[SEL.i] : SEL.t === "obst" ? d.obst[SEL.i] : d.zones[SEL.i]; if (!q) return "";
  const c = cen(q.pts), X = sx(c[0]) + 14, Y = sy(c[1]) - 10;
  let h = "";
  if (SEL.t === "bay") h = `<b>Space</b><select data-pbt>${Object.entries(P.STALLS).map(([k, s]) => `<option value="${k}"${q.type === k ? " selected" : ""}>${esc(s.label)}</option>`).join("")}</select><label class="st-chk"><input type="checkbox" data-pbe${q.ev !== false ? " checked" : ""}> EV charging-enabling</label>`;
  else if (SEL.t === "ramp") h = `<b>Ramp</b><select data-prd><option value="up"${q.to !== "down" ? " selected" : ""}>up to the level above</option><option value="down"${q.to === "down" ? " selected" : ""}>down to the level below</option></select><button type="button" data-pa="rot">⟳ Turn</button>`;
  else h = `<b>${SEL.t === "obst" ? "Obstacle" : "Car park area"}</b>`;
  return `<div class="fl-pop" style="left:${X}px;top:${Y}px">${h}<button type="button" data-pa="del">Remove</button></div>`;
}

/* ---------- edits */
function onChange(ev) {
  const t = ev.target, md = model(); if (!md) return;
  const L = levels(md), l = curLevel(L), d = l ? lvData(l.key) : null, p = store();
  if (t.dataset.pk === "sel") { p.sel = t.value; SEL = null; C.save(); return render(); }
  if (!C.can()) return;
  if (t.dataset.pf) { d.fill[t.dataset.pf] = t.dataset.pf === "cross" ? t.value : Number(t.value); return changed(); }
  if (t.dataset.pp) { p.prov[t.dataset.pp] = t.type === "checkbox" ? t.checked : Number(t.value); return changed(); }
  if (t.dataset.pr) { const [i, k] = t.dataset.pr.split("."), r = d.ramps[+i]; if (!r) return; if (t.type === "checkbox") r[k] = t.checked; else if (k === "dz") r.dz = Number(t.value); else r[k] = t.value; return changed(); }
  if (t.dataset.pbt != null && SEL && SEL.t === "bay") { const b = d.bays[SEL.i]; b.type = t.value; resize(b); return changed(); }
  if (t.dataset.pbe != null && SEL && SEL.t === "bay") { const b = d.bays[SEL.i]; if (t.checked) delete b.ev; else b.ev = false; return changed(); }
  if (t.dataset.prd != null && SEL && SEL.t === "ramp") { d.ramps[SEL.i].to = t.value; return changed(); }
}
/* a space given another type: its width (and length) to the type's, from its corner on the aisle side */
function resize(b) {
  const S = P.STALLS[b.type] || P.STALLS.car, Q = b.pts, e1 = [Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]], e2 = [Q[3][0] - Q[0][0], Q[3][1] - Q[0][1]], l1 = Math.hypot(...e1) || 1, l2 = Math.hypot(...e2) || 1;
  const wide = l1 <= l2 ? [e1, l1, e2, l2] : [e2, l2, e1, l1], u = [wide[0][0] / wide[1], wide[0][1] / wide[1]], v = [wide[2][0] / wide[3], wide[2][1] / wide[3]];
  const o = Q[0], A = [o[0] + u[0] * S.w, o[1] + u[1] * S.w], B = [A[0] + v[0] * S.l, A[1] + v[1] * S.l], D = [o[0] + v[0] * S.l, o[1] + v[1] * S.l];
  b.pts = [o, A, B, D].map((p) => [R3(p[0]), R3(p[1])]);
}
function onClick(ev) {
  const btn = ev.target.closest("button"); if (!btn) return;
  const host = $("#st-pplan");
  if (btn.dataset.pz) return PZ.barClick(ZM, btn, host.getBoundingClientRect(), draw) && draw();
  if (btn.dataset.pt2) { TOOL = btn.dataset.pt2; SEL = null; return draw(); }
  const a = btn.dataset.pa; if (!a) return;
  const md = model(); if (!md) return;
  const L = levels(md), l = curLevel(L), d = lvData(l.key);
  if (a === "svg") { const svg = host.querySelector("svg"); if (!svg) return; const c = svg.cloneNode(true); c.querySelectorAll(".pk-v").forEach((x) => x.remove()); const bl = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + c.outerHTML], { type: "image/svg+xml" }); const el = document.createElement("a"); el.href = URL.createObjectURL(bl); el.download = `${nameOf(l).replace(/[^\w\- ]+/g, "_")}.svg`; el.click(); return; }
  if (!C.can()) return;
  if (a === "fill") {
    // the areas drawn, else the whole plate (on the open site: its open ground)
    const plates = d.zones.length ? d.zones.map((z) => z.pts) : [l.fp];
    const obs = obstaclesOf(l, md, d).concat(d.ramps.map((r) => grow(r.pts, 1)));
    // spaces drawn by hand kept (accessible, loading, motorcycles)
    const kept = d.bays.filter((b) => b.type !== "car");
    const bays = [], aisles = [];
    for (const pl of plates) { const f = P.autoFill(pl, Object.assign({}, d.fill, { aisle: Math.round(d.fill.aisle * 10) / 10, obstacles: obs.concat(kept.map((b) => b.pts)) })); bays.push(...f.bays); aisles.push(...f.aisles); }
    d.bays = kept.concat(bays); d.aisles = aisles; SEL = null;
    if (!bays.length) toast("No spaces fit: check the aisles' direction, the areas and the obstacles", true);
    return changed();
  }
  if (a === "clear") { d.bays = []; d.aisles = []; SEL = null; return changed(); }
  if (a === "dis") {
    // the accessible spaces needed for this level's cars, nearest the first entry: two spaces turned into one 3.5 m space where they sit side by side
    const need = P.accessibleFor(d.bays.filter((b) => b.type === "car" || b.type === "dis").length) - d.bays.filter((b) => b.type === "dis").length;
    if (need <= 0) return toast("This level has the accessible spaces BFA 2008 asks for");
    const E = entriesOf(l, md, d, L), e = E.length ? cen(E[0]) : cen(l.fp);
    const cars = d.bays.map((b, i) => ({ b, i, d: Math.hypot(cen(b.pts)[0] - e[0], cen(b.pts)[1] - e[1]) })).filter((q) => q.b.type === "car").sort((p, q) => p.d - q.d);
    let made = 0; const gone = new Set();
    for (const q of cars) { if (made >= need) break; if (gone.has(q.i)) continue; const nb = cars.find((r) => r.i !== q.i && !gone.has(r.i) && Math.hypot(cen(r.b.pts)[0] - cen(q.b.pts)[0], cen(r.b.pts)[1] - cen(q.b.pts)[1]) < 2.6); if (!nb) continue; q.b.type = "dis"; resize(q.b); gone.add(nb.i); made++; }
    d.bays = d.bays.filter((_, i) => !gone.has(i));
    toast(`${made} accessible space${made === 1 ? "" : "s"} made (3.5 m, each from two)`);
    return changed();
  }
  if (a === "usegfa") {
    // each car park group's GFA % from the shares of its floors
    const m = C.study().massing, pr = store().prov;
    const by = new Map(); for (const q of L.filter((x) => !x.site && x.use === "car")) { const sh = P.disregard({ below: q.below, above: q.carAbove, ground: q.ground, constraint: !!pr.constraint, ev: lvData(q.key).bays.every((b) => b.ev !== false) }); const k = q.bid + "|" + q.gi; const o = by.get(k) || { s: 0, n: 0 }; o.s += sh; o.n++; by.set(k, o); }
    for (const [k, o] of by) { const [bid, gi] = k.split("|"), b = (m.blocks || []).find((x) => x.id === bid); if (b && b.groups[+gi]) b.groups[+gi].acc = R3((1 - o.s / o.n) * 100); }
    toast("The car park floors' GFA % set in 2 · Massing"); return changed();
  }
  if (a === "del") return delSel();
  if (a === "rot" && SEL && SEL.t === "ramp") { const r = d.ramps[SEL.i], c = cen(r.pts); r.pts = r.pts.map(([x, y]) => [R3(c[0] - (y - c[1])), R3(c[1] + (x - c[0]))]); return changed(); }
}
function grow(Q, m) { const b = bbox(Q); return [[b[0] - m, b[1] - m], [b[2] + m, b[1] - m], [b[2] + m, b[3] + m], [b[0] - m, b[3] + m]]; }
function delSel() {
  const md = model(); if (!md || !SEL) return;
  const l = curLevel(levels(md)), d = lvData(l.key), k = { bay: "bays", ramp: "ramps", obst: "obst", zone: "zones" }[SEL.t];
  d[k].splice(SEL.i, 1); SEL = null; changed();
}

function wirePlan(host) {
  host.addEventListener("wheel", (ev) => { if (ev.target.closest(".pz-bar,.pk-bar,.fl-pop")) return; ev.preventDefault(); if (PZ.wheel(ZM, ev, host.getBoundingClientRect())) draw(); }, { passive: false });
  host.addEventListener("pointerdown", (ev) => {
    if (ev.target.closest(".pz-bar,.pk-bar,.fl-pop")) return;
    if (PZ.down(ZM, ev)) { DRAG = null; return; }
    const md = model(); if (!md) return;
    const L = levels(md), l = curLevel(L), d = lvData(l.key), t = ev.target, P0 = toPlan(ev), can = C.can();
    const q = (v) => Math.round(v * 10) / 10;
    if (can && (TOOL === "zone" || TOOL === "obst" || TOOL === "ramp")) { DRAG = { k: "rect", P0: [q(P0[0]), q(P0[1])], P1: null }; host.setPointerCapture(ev.pointerId); return; }
    if (can && TOOL.startsWith("b:")) {
      const S = P.STALLS[TOOL.slice(2)], a = d.fill.angle * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], v = [-u[1], u[0]], o = [P0[0] - u[0] * S.w / 2 - v[0] * S.l / 2, P0[1] - u[1] * S.w / 2 - v[1] * S.l / 2];
      d.bays.push({ type: TOOL.slice(2), pts: [o, [o[0] + u[0] * S.w, o[1] + u[1] * S.w], [o[0] + u[0] * S.w + v[0] * S.l, o[1] + u[1] * S.w + v[1] * S.l], [o[0] + v[0] * S.l, o[1] + v[1] * S.l]].map((p) => [R3(p[0]), R3(p[1])]) });
      SEL = { t: "bay", i: d.bays.length - 1 }; TOOL = "select"; return changed();
    }
    const hit = t.dataset.pb != null ? { t: "bay", i: +t.dataset.pb } : t.dataset.pr2 != null ? { t: "ramp", i: +t.dataset.pr2 } : t.dataset.po != null ? { t: "obst", i: +t.dataset.po } : t.dataset.pz2 != null ? { t: "zone", i: +t.dataset.pz2 } : null;
    if (t.dataset.pv != null && can) { DRAG = { k: "vert", i: +t.dataset.pv, l, fp: l.fp.map((p) => p.slice()), moved: false }; host.setPointerCapture(ev.pointerId); return; }
    if (hit) { SEL = hit; DRAG = can ? { k: "move", hit, P0, orig: JSON.parse(JSON.stringify(d[{ bay: "bays", ramp: "ramps", obst: "obst", zone: "zones" }[hit.t]][hit.i].pts)), moved: false } : null; host.setPointerCapture(ev.pointerId); return draw(); }
    DRAG = { k: "pan", x: ev.clientX, y: ev.clientY, px: ZM.px, py: ZM.py, moved: false }; host.setPointerCapture(ev.pointerId);
  });
  host.addEventListener("pointermove", (ev) => {
    if (PZ.move(ZM, ev, host.getBoundingClientRect())) return draw();
    if (!DRAG) return;
    if (DRAG.k === "pan") { const dx = ev.clientX - DRAG.x, dy = ev.clientY - DRAG.y; if (!DRAG.moved && Math.hypot(dx, dy) < 4) return; DRAG.moved = true; ZM.px = DRAG.px + dx; ZM.py = DRAG.py + dy; return draw(); }
    const Pn = toPlan(ev);
    if (DRAG.k === "rect") { DRAG.P1 = [Math.round(Pn[0] * 10) / 10, Math.round(Pn[1] * 10) / 10]; return draw(); }
    const md = model(), l = curLevel(levels(md)), d = lvData(l.key);
    if (DRAG.k === "move") {
      const dx = Math.round((Pn[0] - DRAG.P0[0]) * 10) / 10, dy = Math.round((Pn[1] - DRAG.P0[1]) * 10) / 10; if (!DRAG.moved && Math.hypot(dx, dy) < 0.15) return;
      DRAG.moved = true; d[{ bay: "bays", ramp: "ramps", obst: "obst", zone: "zones" }[DRAG.hit.t]][DRAG.hit.i].pts = DRAG.orig.map(([x, y]) => [R3(x + dx), R3(y + dy)]); return draw();
    }
    if (DRAG.k === "vert") { DRAG.moved = true; DRAG.fp[DRAG.i] = [Math.round(Pn[0] * 20) / 20, Math.round(Pn[1] * 20) / 20]; DRAG.l.fp = DRAG.fp; return draw(); }
  });
  const end = (ev) => {
    PZ.up(ZM, ev);
    const D = DRAG; DRAG = null; if (!D) return;
    if (D.k === "pan") { if (!D.moved) { SEL = null; draw(); } return; }
    const md = model(); if (!md) return;
    const l = curLevel(levels(md)), d = lvData(l.key);
    if (D.k === "rect") {
      if (!D.P1) return draw();
      const [a, b] = [D.P0, D.P1], R = [[Math.min(a[0], b[0]), Math.min(a[1], b[1])], [Math.max(a[0], b[0]), Math.min(a[1], b[1])], [Math.max(a[0], b[0]), Math.max(a[1], b[1])], [Math.min(a[0], b[0]), Math.max(a[1], b[1])]];
      if (Math.abs(b[0] - a[0]) < 1 || Math.abs(b[1] - a[1]) < 1) return draw();
      if (TOOL === "zone") d.zones.push({ pts: R }); else if (TOOL === "obst") d.obst.push({ pts: R });
      else { const L2 = levels(md), i = L2.indexOf(l), up = L2[i + 1]; d.ramps.push({ pts: R, to: "up", kind: "straight", dz: up && !up.site ? R3(up.z0 - l.z0) : R3(l.h || 3.6) }); }
      SEL = { t: TOOL === "zone" ? "zone" : TOOL === "obst" ? "obst" : "ramp", i: (TOOL === "zone" ? d.zones : TOOL === "obst" ? d.obst : d.ramps).length - 1 }; TOOL = "select";
      return changed();
    }
    if (D.k === "move") { if (D.moved) return changed(); return; }
    if (D.k === "vert" && D.moved) {
      // the floors' own plate (as 4 · Floors gives one): the group's, in lat / lng
      const m = C.study().massing, b = (m.blocks || []).find((x) => x.id === l.bid); if (!b) return;
      const g = b.groups[l.gi]; g.fp = C.S.fromXY(D.fp, md.o); toast("These floors now have their own plate (▱ in 2 · Massing)");
      return changed();
    }
  };
  host.addEventListener("pointerup", end); host.addEventListener("pointercancel", end);
  window.addEventListener("resize", () => { if (ON) draw(); });
}
/* the step bar's line for 5 · Podium */
export function status() {
  if (!C) return null; const md = model(); if (!md) return null;
  const L = levels(md); if (L.length <= 1) return { meta: "No podium yet" };
  const got = provided(L);
  if (!got.total) return { meta: "No car park yet" };
  let pv = null; try { pv = provision(md); } catch (e) { pv = null; }
  return pv && (got.car || 0) + (got.dis || 0) < pv.cars ? { meta: `${got.total} spaces · ${pv.cars - (got.car || 0) - (got.dis || 0)} short`, warn: true } : { meta: `${got.total} spaces` };
}
void PT;
