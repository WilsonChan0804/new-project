/* Site study, stage 3: the units - each project's unit plans (rooms on a
 * 50 mm grid in any stepped outline, doors, the balcony, utility platform,
 * A/C platform, pipe duct, architectural feature), drawn as a sales-brochure
 * plan, with wall lines to drag; their saleable area, GFA and concessions;
 * and the office's library (/api/units/library). Kept in study.units.
 */
import * as U from "./unitcore.js";
import { unitType as fcUnitType } from "./floorcore.js";
import { TEMPLATES } from "./unittables.js";
import { FIXLIB, FIXGROUPS } from "./fixlib.js";
import * as PS from "./planstyle.js";
import { api, headers } from "./nav.js";
import { toast } from "./tasks-util.js";
import * as PZ from "./planzoom.js";
import { wallGeom, polyWallGeom } from "./unitwalls.js";
import * as PT from "./plantools.js";
import * as ME from "./measure.js";
import * as FP from "./furnplace.js";
import * as GD from "./guides.js";
import * as TD from "./tempdims.js";

const $ = (s, r = document) => r.querySelector(s);
const cap = (el, ev) => { try { el.setPointerCapture(ev.pointerId); } catch (e) { /* a synthetic or finished pointer */ } };
const esc = (x) => String(x == null ? "" : x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const f1 = (x) => (x == null || isNaN(x) ? "–" : Number(x).toLocaleString("en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
const f3 = (x) => (x == null || isNaN(x) ? "–" : (Math.round(Number(x) * 1000 + 1e-6) / 1000).toLocaleString("en-GB", { minimumFractionDigits: 3, maximumFractionDigits: 3 }));
const n3 = (x) => (x == null || x === "" || isNaN(x) ? "" : Number(x).toFixed(3));
const f2 = (x) => (x == null || isNaN(x) ? "–" : Number(x).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
/* lengths as the user reads them: mm (a whole number), cm (one place) or m (three); a face's place to the mm first, so
   the pieces of a chain add up to its overall */
const LEN = () => { try { const v = localStorage.getItem("lwk-viewer:un-len"); return v === "cm" || v === "m" ? v : "mm"; } catch (e) { return "mm"; } };
const LK = () => ({ mm: 1000, cm: 100, m: 1 })[LEN()], LDP = () => ({ mm: 0, cm: 1, m: 3 })[LEN()];
const RP = (v) => Math.round(Number(v) * 1000 + 1e-6) / 1000;
const fL = (x) => (x == null || isNaN(x) ? "–" : (Math.round(Number(x) * LK() * 10 ** LDP() + 1e-6) / 10 ** LDP()).toLocaleString("en-GB", { minimumFractionDigits: LDP(), maximumFractionDigits: LDP(), useGrouping: false }));
const fLab = (a, b) => fL(RP(b) - RP(a));
const iL = (v) => (v == null || v === "" || isNaN(v) ? "" : (Math.round(Number(v) * LK() * 10 ** LDP() + 1e-6) / 10 ** LDP()).toFixed(LDP()));
const pL = (s) => parseFloat(s) / LK();
const uL = () => LEN();
const stepL = () => ({ mm: "5", cm: "0.5", m: "0.005" })[LEN()];
const SIDES = { n: "top", e: "right", s: "bottom", w: "left" };

let C = null, ON = false, LIB = { units: [] }, HIST = [], HI = -1, SELR = null;

export function init(ctx) {
  C = ctx;
  const P = $("#st-upanel");
  P.addEventListener("change", onChange);
  P.addEventListener("click", onClick);
  P.addEventListener("contextmenu", onTabMenu);
  const RR = $("#st-uright"); if (RR) RR.addEventListener("click", (ev) => { const b = ev.target.closest("[data-lcshow]"); if (b) lcShow(+b.dataset.lcshow); if (ev.target.closest("[data-refurn]")) refurnish(null); });
  P.addEventListener("keydown", (ev) => { if (ev.key === "Enter" && ev.target.matches("input")) ev.target.blur(); });
  document.addEventListener("keydown", (ev) => {
    if (!ON || !(ev.ctrlKey || ev.metaKey) || ev.target.closest("input,select,textarea")) return;
    const k = ev.key.toLowerCase();
    if (k === "z" && !ev.shiftKey) { ev.preventDefault(); undo(-1); }
    if (k === "y" || (k === "z" && ev.shiftKey)) { ev.preventDefault(); undo(1); }
  });
  wirePlan();
  // the keys the user can change (the shortcuts table: ? or the ⌨ button)
  const can = () => ON && C.can(), tool = (id) => () => { if (!can()) return false; TOOL = TOOL === id && id !== "select" ? "select" : id; SEL = null; drawPlan(); };
  const cyc = (k, vals) => () => { let v; try { v = localStorage.getItem(k); } catch (e) { /* none */ } const i = vals.indexOf(v || vals[0]); try { localStorage.setItem(k, vals[(i + 1) % vals.length]); } catch (e) { /* private */ } drawPlan(); };
  PT.KS.register("units", () => ON && !INPLACE, [
    { id: "select", key: "v", label: "Select", group: "Draw", run: tool("select") },
    // R on a selected fitting or balcony turns it (below), not the room tool
    { id: "room", key: "r", label: "Room", group: "Draw", run: () => ((SEL && (SEL.t === "fix" || SEL.t === "x")) || TOOL.startsWith("fix:") ? false : tool("room")()) },
    { id: "poly", key: "p", label: "Polygon room (click its corners; Enter or the first corner closes)", group: "Draw", run: () => { PDRAW = null; return tool("poly")(); } },
    { id: "split-x", key: "|", label: "Split a room │", group: "Draw", run: tool("split-x") },
    { id: "split-y", key: "-", label: "Split a room ─", group: "Draw", run: tool("split-y") },
    { id: "door", key: "d", label: "Door", group: "Add", run: tool("door") },
    { id: "window", key: "w", label: "Window", group: "Add", run: tool("window") },
    { id: "lib", key: "l", label: "Doors, windows, openings library", group: "Add", run: () => { if (!can()) return false; PT.toggleLibrary(); drawPlan(); } },
    { id: "alines", key: "a", label: "Area lines: off / saleable / GFA / both", group: "View", run: cyc("lwk-viewer:un-alines", ["off", "saleable", "gfa", "both"]) },
    { id: "dims", key: "m", label: "Dimensions: inside rooms / wall centres / overall / off", group: "View", run: cyc("lwk-viewer:un-dims", ["chains", "centre", "overall", "off"]) },
    { id: "guide", key: "g", label: "Ref line (two points; Shift: 0° / 45° / 90°)", group: "Add", run: () => { if (!can()) return false; GDRAW = null; return tool("guide")(); } },
    { id: "udim", key: "k", label: "Dimension (two points: kept on the plan)", group: "Add", run: () => { if (!can()) return false; UD = null; return tool("udim")(); } },
    { id: "measure", key: "q", label: "Measure (two points; parallel faces: the clear width)", group: "View", run: () => { if (!ON) return false; TOOL = TOOL === "measure" ? "select" : "measure"; SEL = null; drawPlan(); } },
  ], [
    { keys: "Ctrl+Z / Ctrl+Y", label: "Undo / redo", group: "Edit" }, { keys: "Delete", label: "Remove the selected (a wall: opened)", group: "Edit" }, { keys: "Esc", label: "Select tool, clear the selection", group: "Edit" },
    { keys: "Space / R", label: "Turn the selected fitting or balcony 90°, or the one about to be placed", group: "Edit" }, { keys: "Space", label: "A selected door: its swing round its four ways (hinge, in / out)", group: "Edit" }, { keys: "F", label: "Flip the selected door's hinge", group: "Edit" }, { keys: "Right-click", label: "Menu: door type, delete…", group: "Edit" },
    { keys: "Drag a wall", label: "Move that wall only (a room longer than it steps; the others stay)", group: "Edit" }, { keys: "Alt + drag a wall", label: "Move the whole aligned line", group: "Edit" },
    { keys: "Shift / Ctrl + click a wall", label: "Select more walls (or Shift + drag a box): set their type, thickness, façade, GFA line together", group: "Edit" }, { keys: "Right-click a dimension", label: "Hide it, or delete one you added; show the hidden ones again", group: "Edit" }, { keys: "Wheel / pinch", label: "Zoom", group: "View" }, { keys: "Drag the empty plan", label: "Pan", group: "View" },
  ], "3 · Units");
}
/* the step bar's line for 3 · Units */
export function status() { if (!C) return null; const n = store().list.length; return n ? { meta: `${n} unit type${n > 1 ? "s" : ""}` } : { meta: "No units yet" }; }
export function store() {
  const s = C.study();
  s.units = s.units && typeof s.units === "object" ? s.units : {};
  const st = s.units;
  if (!Array.isArray(st.list)) st.list = [];
  for (let i = 0; i < st.list.length; i++) if (st.list[i] && st.list[i].rows) st.list[i] = U.fromRows(st.list[i]);
  for (const u of st.list) {
    if (!Array.isArray(u.windows)) u.windows = U.genWindows(u);
    if (!Array.isArray(u.fixtures)) u.fixtures = U.genFixtures(u);
    // the first form of an open kitchen (a room) as a zone in the living room's space, once
    if (!u.zonesDone && (u.rooms || []).some((r) => r.kind === "OKIT")) { U.zoneKitchens(u); u.zonesDone = 1; if (u.orig) { const o = JSON.parse(u.orig); U.zoneKitchens(o); o.zonesDone = 1; u.orig = JSON.stringify(o); } }
    // the balcony, UP and A/C platform from the external wall's outer face (those made on its centre line moved out), once
    if (!u.xFace) { U.extrasToFace(u); if (u.orig) { const o = JSON.parse(u.orig); U.extrasToFace(o); u.orig = JSON.stringify(o); } }
    if (u.orig == null) setOrig(u);
  }
  if (st.sel == null || st.sel >= st.list.length) st.sel = st.list.length ? 0 : -1;
  return st;
}
/* the unit as it was loaded or last saved, for Reset */
const bare = (u) => { const c = JSON.parse(JSON.stringify(u)); delete c.orig; delete c.libId; return JSON.stringify(c); };
function setOrig(u) { u.orig = bare(u); }
const unsaved = (u) => !!(u && u.orig && bare(u) !== u.orig);
const cur = () => { const st = store(); return st.list[st.sel] || null; };
const copyNamed = (u, list) => { const c = JSON.parse(JSON.stringify(u)); let nm = c.name || "Unit", k = 2; while (list.some((q) => q.name === nm)) nm = `${c.name} (${k++})`; c.name = nm; return c; };

/* opened in place from 4 · Floors: a floating window over the floor plan, a banner with Done */
let INPLACE = null;
/* in place: the plan in a floating window (a title bar to drag it by, Done and ×, resized from its corner) over the floor plan, which stays live */
let WIN = null;
function openWin(title) {
  const host = $("#st-uplan");
  if (!WIN) {
    WIN = document.createElement("div"); WIN.id = "un-win";
    WIN.innerHTML = `<div class="un-win-bar"><b></b><span><button type="button" class="primary st-ib" data-wdone>Done</button><button type="button" class="ghost st-ib" data-wdone title="Close">×</button></span></div>`;
    WIN._home = [host.parentNode, host.nextSibling];
    host.parentNode.appendChild(WIN);
    WIN.appendChild(host);
    const bar = WIN.querySelector(".un-win-bar");
    bar.addEventListener("click", (ev) => { if (ev.target.closest("[data-wdone]")) { const cb = INPLACE && INPLACE.onDone; show(false).then(() => cb && cb()); } });
    bar.addEventListener("pointerdown", (ev) => {
      if (ev.target.closest("button")) return;
      const r = WIN.getBoundingClientRect(), pr = WIN.offsetParent.getBoundingClientRect(), dx = ev.clientX - r.left, dy = ev.clientY - r.top;
      const mv = (e) => { WIN.style.left = Math.max(0, Math.min(pr.width - 80, e.clientX - pr.left - dx)) + "px"; WIN.style.top = Math.max(0, Math.min(pr.height - 40, e.clientY - pr.top - dy)) + "px"; WIN.style.right = "auto"; };
      const up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); };
      addEventListener("pointermove", mv); addEventListener("pointerup", up); ev.preventDefault();
    });
    new ResizeObserver(() => { if (ON && WIN) drawPlan(); }).observe(WIN);
  }
  WIN.querySelector(".un-win-bar b").textContent = "✎ " + (title || "");
}
function closeWin() {
  if (!WIN) return;
  const host = $("#st-uplan"), [par, next] = WIN._home;
  par.insertBefore(host, next && next.parentNode === par ? next : null);
  WIN.remove(); WIN = null;
}
export async function show(on, opts) {
  INPLACE = on && opts && opts.inplace ? opts : null;
  document.body.classList.toggle("st-inplace", !!INPLACE);
  if (INPLACE) { const u = cur(); openWin(u ? u.name + " - in place" : "in place"); } else closeWin();
  ON = on;
  $("#st-upanel").hidden = !on;
  $("#st-uplan").hidden = !on;
  document.body.classList.toggle("st-units", on);
  if (!on) { PT.unmount("units"); return; }
  if (!HIST.length) snap();
  render();
  try { LIB = await api("/api/units/library"); render(); } catch (e) {}
}
function snap() { const j = JSON.stringify(store()); if (HIST[HI] === j) return; HIST = HIST.slice(0, HI + 1); HIST.push(j); if (HIST.length > 80) HIST.shift(); HI = HIST.length - 1; }
function undo(step) {
  const k = HI + step;
  if (k < 0 || k >= HIST.length) return toast(step < 0 ? "Nothing to undo" : "Nothing to redo");
  HI = k; C.study().units = JSON.parse(HIST[HI]); C.save(); render();
}
/* the units' figures for their tabs, kept per unit (an edit forgets the one edited) */
const FIGC = new WeakMap();
const tabFig = (x) => { let f = FIGC.get(x); if (!f) { f = U.figures(x); FIGC.set(x, f); } return f; };
function changed() { const st0 = store(); if (st0 && st0.list && st0.list[st0.sel]) FIGC.delete(st0.list[st0.sel]); snap(); C.save(); render(); if (INPLACE && INPLACE.onChange) INPLACE.onChange(); }

/* ---------- the panel */
function render() {
  if (!ON) return;
  const st = store(), u = cur(), can = C.can(), dis = can ? "" : " disabled";
  const kindOpt = (k) => Object.entries(U.KINDS).map(([v, q]) => `<option value="${v}"${v === k ? " selected" : ""}>${q.label}</option>`).join("");
  const exOpt = (k) => Object.entries(Object.assign({ bay: { label: "Balcony / UP / A/C bay" } }, U.EXTRAS)).map(([v, q]) => `<option value="${v}"${v === k ? " selected" : ""}>${q.label}</option>`).join("");
  const num = (attr, v) => `<input type="number" step="${stepL()}" ${attr} value="${esc(iL(v))}"${dis}>`;
  let body = "", RIGHTHTML = "";
  if (u) {
    const f = U.figures(u);
    const big = (l, v, s2) => `<div class="st-big"><small>${l}</small><b>${v}</b>${s2 ? `<span>${s2}</span>` : ""}</div>`;
    const CL = clearAll(u);
    const rooms = u.rooms.map((r, i) => `<div class="un-room${SELR === r.id ? " sel" : ""}" data-rid="${esc(r.id)}">
        <select data-rk="${i}"${dis}>${kindOpt(r.kind)}</select><input class="un-nm" data-rn="${i}" value="${esc(r.name || "")}" placeholder="name"${dis}>${can ? `<button type="button" class="ghost st-ib un-x" data-rdel="${i}" title="Remove the room">×</button>` : ""}
        ${U.isPoly(r) ? `<span class="un-pedges">${U.ptsOf(r).map((_, k) => `<label title="Edge ${k + 1}, wall centre to centre: its far corner moves along it"><small>${k + 1}</small>${num(`data-pel="${esc(r.id)}:${k}"`, U.edgeOf(r, k).len)}</label>`).join("")}</span>
        <small class="un-area">${f3(U.roomArea(r))} m² · polygon · ${U.ptsOf(r).length} corners · edges in ${uL()}</small></div>` : ""}${U.isPoly(r) ? "" : `<span class="un-g4">${(() => { const c = CL.boxes[i], F = (k, l, ttl, v) => `<label title="${ttl}"><small>${l}</small>${num(`data-r${k}="${i}"`, v)}</label>`;
          return F("x", "x", "Its inside face from the unit's inside corner: moves its west wall (the room beside it follows; its east wall stays)", RP(c.x0) - RP(CL.x0)) + F("y", "y", "Its inside face from the unit's inside corner: moves its north wall (the room beside it follows)", RP(c.y0) - RP(CL.y0))
            + F("w", "w", "Its clear width inside the walls: moves its east wall (the room beside it follows)", RP(c.x1) - RP(c.x0)) + F("h", "d", "Its clear depth inside the walls: moves its south wall (the room beside it follows)", RP(c.y1) - RP(c.y0)); })()}</span>
        <small class="un-area" title="To the wall centre lines (as the GFA)">${f3(r.w * r.h)} m² · ${uL()}${can ? ` · <button type="button" class="linkbtn" data-rpoly="${esc(r.id)}" title="Make it a polygon: then drag its corners, add corners on its edges">Make a polygon</button>` : ""}</small></div>`}`).join("");
    const doors = (u.doors || []).map((d, i) => `<div class="un-room">
        <select data-dr="${i}"${dis}>${u.rooms.map((r) => `<option value="${esc(r.id)}"${r.id === d.room ? " selected" : ""}>${esc(r.name || (U.KINDS[r.kind] || {}).label)}</option>`).join("")}</select>
        <select data-ds="${i}"${dis}>${Object.entries(SIDES).map(([k, v]) => `<option value="${k}"${k === d.side ? " selected" : ""}>${v} wall</option>`).join("")}</select>
        ${can ? `<button type="button" class="ghost st-ib un-x" data-ddel="${i}" title="Remove the door">×</button>` : ""}
        <span class="un-l2"><label>at ${num(`data-da="${i}"`, d.at)}</label><label>w ${num(`data-dw="${i}"`, d.w)} ${uL()}</label><label class="st-chk"><input type="checkbox" data-de="${i}"${d.entry ? " checked" : ""}${dis}> entrance</label></span></div>`).join("");
    const extras = (u.extras || []).map((e, i) => `<div class="un-room">
        <select data-ek="${i}"${dis}>${exOpt(e.kind)}</select>${can ? `<button type="button" class="ghost st-ib un-x" data-edel="${i}" title="Remove">×</button>` : ""}
        <span class="un-g4"><label><small>x</small>${num(`data-ex="${i}"`, e.x)}</label><label><small>y</small>${num(`data-ey="${i}"`, e.y)}</label><label><small>w</small>${num(`data-ew="${i}"`, e.w)}</label><label><small>d</small>${num(`data-eh="${i}"`, e.h)}</label></span><span class="un-l2">
        ${e.kind === "bal" || e.kind === "up" || e.kind === "bay" ? `<label>splay ${num(`data-esp="${i}"`, e.splay || 0)}</label>` : ""}
        ${e.kind === "bay" ? `<div class="un-bay">${(e.parts || []).map((q, k) => `<span><select data-bpk="${i}.${k}"${dis}>${["bal", "up", "acp"].map((v) => `<option value="${v}"${v === q.kind ? " selected" : ""}>${U.EXTRAS[v].label}</option>`).join("")}</select> ${num(`data-bpl="${i}.${k}"`, q.len)} ${uL()}${can ? `<button type="button" class="ghost st-ib" data-bpdel="${i}.${k}">×</button>` : ""}</span>`).join("")}${can ? `<button type="button" class="ghost st-ib" data-bpadd="${i}">+ part</button>` : ""}<small>parts along the bay's long side</small></div>` : ""}
        ${e.kind === "acp" ? `<label class="st-chk" title="Meets the Code of Practice for external maintenance (APP-19 3(c))"><input type="checkbox" data-edfs="${i}"${e.dfs ? " checked" : ""}${dis}> DfS</label>` : ""}</span></div>`).join("");
    // the parts of the unit: one at a time (Rooms, Doors, Outdoor, Walls), as tabs
    const PT_ = PTAB();
    const part = PT_ === "doors" ? `${doors || `<p class="muted st-note">No doors yet.</p>`}${can ? `<button type="button" class="un-add" data-dadd>+ Door</button>` : ""}`
      : PT_ === "outdoor" ? `${extras || `<p class="muted st-note">No balcony, UP or A/C platform.</p>`}${can ? `<button type="button" class="un-add" data-eadd>+ Balcony / UP / A/C</button>` : ""}`
      : PT_ === "walls" ? `<div class="un-walls">
          <label>External ${num('data-uf="wall"', u.wall)} ${uL()}</label><label>Party ${num('data-uf="party"', u.party)} ${uL()}</label><label>Partition ${num('data-uf="part"', u.part)} ${uL()}</label>
          <label>External walls <select data-uf="facadeType"${dis}>${Object.entries(U.FACADES).map(([k, q]) => `<option value="${k}"${(u.facadeType || "rc") === k ? " selected" : ""}>${q.label}</option>`).join("")}</select></label>
          <label>GFA measured to: external walls <select data-uf="gfaExt"${dis}>${[["outer", "outer face"], ["centre", "centre"], ["inner", "inner face"]].map(([k, v]) => `<option value="${k}"${(u.gfaExt || "outer") === k ? " selected" : ""}>${v}</option>`).join("")}</select> · party walls <select data-uf="gfaParty"${dis}>${[["centre", "centre"], ["outer", "outer face"]].map(([k, v]) => `<option value="${k}"${(u.gfaParty || "centre") === k ? " selected" : ""}>${v}</option>`).join("")}</select></label>
          <label>Partitions in line with a thicker wall <select data-uf="join"${dis}><option value="edge"${u.join !== "centre" ? " selected" : ""}>flush with its inside face</option><option value="centre"${u.join === "centre" ? " selected" : ""}>centre to centre</option></select></label>
          <label title="The band this unit goes in on the flat mix table (6 · Mix): by its bedrooms, or set here (a special unit)">Mix band <select data-uf="band"${dis}>${[["", `Auto (by bedrooms: ${["Studio", "1-BR", "2-BR", "3-BR"][Number(fcUnitType(u))]})`], ["0", "Studio"], ["1", "1-BR"], ["2", "2-BR"], ["3", "3-BR"], ["sp", "Special unit"]].map(([k, v]) => `<option value="${k}"${(u.band || "") === k ? " selected" : ""}>${v}</option>`).join("")}</select></label>
          <label>Façade (windows) <select data-uf="facade"${dis}>${Object.entries(SIDES).map(([k, v]) => `<option value="${k}"${(u.facade || "s") === k ? " selected" : ""}>${v}</option>`).join("")}</select></label>
          <span class="un-party">Party walls on: ${Object.entries(SIDES).map(([k, v]) => `<label class="st-chk"><input type="checkbox" data-ups="${k}"${(u.partySides || []).includes(k) ? " checked" : ""}${dis}> ${v}</label>`).join("")}</span>
        </div>`
      : `<div class="un-ptip">Clear sizes inside the walls · drag a wall on the plan to resize, or click its dimension and type</div>${rooms}${can ? `<button type="button" class="un-add" data-radd>+ Room</button>` : ""}`;
    body = `
      <section class="st-card un-ucard">
        <div class="un-uhead"><div class="un-uname"><input class="ms-name" data-uf="name" value="${esc(u.name || "")}"${dis} aria-label="Unit name"><small class="muted">${u.src ? esc(u.src) + " · " : ""}${fL(f.W)} × ${fL(f.D)} ${uL()}</small>${(u.fixes || []).length ? `<details class="un-fixes"><summary>Corrected from the reference: ${u.fixes.length}</summary><ul>${u.fixes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>` : ""}</div>${can ? `<button type="button" class="un-more" data-umore title="More: save as new, SVG, reset, remove …" aria-label="More actions">⋯</button>` : ""}</div>
        ${can ? `<div class="un-chips"><button type="button" data-udup>Duplicate</button><button type="button" data-umir title="A handed copy: the same layout flipped left to right">⇋ Mirror</button><button type="button" data-usave title="${u.libId ? "Update the entry it came from" : "Add it to the office library"}">${u.libId ? "Update in the office library" : "Save to the office library"}</button>${u.tplOf && TEMPLATES[u.tplOf] ? `<button type="button" data-utpl title="Make this unit the template for everyone in the office">Save as the template</button>` : ""}</div>
        <div hidden>${can ? `<span class="ms-undo"><button type="button" class="ghost st-ib" data-uundo="-1"${HI > 0 ? "" : " disabled"}>↶ Undo</button><button type="button" class="ghost st-ib" data-uundo="1"${HI < HIST.length - 1 ? "" : " disabled"}>↷</button>${unsaved(u) ? `<button type="button" class="ghost st-ib" data-ureset title="Back to the unit as it was made or last saved to the library">⟲ Reset</button>` : ""}</span>` : ""}<button type="button" data-usavenew>Save as new</button><button type="button" data-usvg>SVG</button><button type="button" data-udel>Remove</button>${unsaved(u) ? `<button type="button" data-ureset>Reset</button>` : ""}${u.tplOf && tplOverride(u.tplOf) ? `<button type="button" data-utplreset>Template as built in</button>` : ""}</div>` : ""}
        <div class="un-ptabs" role="tablist" aria-label="Unit parts">${[["rooms", "Rooms", u.rooms.length], ["doors", "Doors", (u.doors || []).length], ["outdoor", "Outdoor", (u.extras || []).length], ["walls", "Walls", null]].map(([k, l, n]) => `<button type="button" role="tab" data-ptab="${k}"${PT_ === k ? ' class="on" aria-selected="true"' : ""}>${l}${n != null ? ` <small>${n}</small>` : ""}</button>`).join("")}</div>
        <div class="un-part">${part}</div>
      </section>`;
    RIGHTHTML = areasHtml(u, f);
  }
  const libOpt = (LIB.units || []).filter((x) => !(x.unit && x.unit.tplFor)).map((x) => `<option value="${esc(x.id)}">${esc(x.name)} · ${U.figures(x.unit).saleableFt} ft²${x.by ? " · " + esc(x.by) : ""}</option>`).join("");
  const tiles = st.list.map((x, i) => { const fx = tabFig(x); return `<button type="button" class="un-tab${i === st.sel ? " on" : ""}" data-usel="${i}"><b>${esc(x.name || "Unit")}</b><small>${fx.saleableFt} ft² · ${f1(fx.saleable)} m²</small></button>`; }).join("");
  $("#st-upanel").innerHTML = (INPLACE ? `<section class="st-card un-inplace"><div class="st-head"><b>✎ Editing ${esc(u ? u.name : "")} in place</b><button type="button" class="primary st-ib" data-uinpl>Done</button></div><p class="st-note">${esc(INPLACE.title || "")} - the floor is laid out again with it when you are done.${u && u.variantOf ? ` A variant of ${esc(u.variantOf)}, for that flat only.` : " Changes are to this unit type: every flat of it changes."}</p></section>` : "") + `
    <section class="st-card un-lib">
      <div class="st-head"><b>Units in this project</b><span class="muted" id="un-saved">${can ? "Saved with the project" : "View only"}</span></div>
      <div class="un-tabs">${tiles || `<p class="st-need">No units yet: start from a template or the office library.</p>`}</div>
      ${can ? `<div class="un-adds"><label class="un-addsel"><select data-unew data-pick="tpl"><option value="">+ From a template</option>${tplOpts()}</select></label><label class="un-addsel"><select data-ulib data-pick="ulib"><option value="">+ Office library</option>${libOpt}</select></label></div>` : ""}
    </section>
    ${body}${INPLACE && u ? RIGHTHTML : ""}`;
  const R_ = $("#st-uright"); if (R_) R_.innerHTML = u ? RIGHTHTML : `<section class="st-card"><p class="muted">Pick a unit, or start one from a template.</p></section>`;
  drawPlan();
}

function onChange(ev) {
  const t = ev.target, st = store(), u = cur(), d = t.dataset;
  const num = (v, x) => (isNaN(parseFloat(v)) ? x : pL(v));   // the panel's lengths, in the unit shown
  if (d.unew != null && t.value) { const k = t.value, c = ensure(copyNamed(tplUnit(k), st.list)); delete c.tplFor; delete c.libId; c.tplOf = k; setOrig(c); st.list.push(c); st.sel = st.list.length - 1; SELR = null; return changed(); }
  if (d.ulib != null && t.value) { const x = LIB.units.find((q) => q.id === t.value); if (x) { const c = copyNamed(x.unit.rows ? U.fromRows(x.unit) : x.unit, st.list); c.libId = x.id; ensure(c); setOrig(c); st.list.push(c); st.sel = st.list.length - 1; toast(`${x.name} copied into this project`); return changed(); } }
  if (!u) return;
  if (d.uf) { u[d.uf] = d.uf === "band" && !t.value ? (delete u.band, undefined) : ["name", "facade", "facadeType", "join", "gfaExt", "gfaParty", "band"].includes(d.uf) ? t.value : Math.max(0, num(t.value, u[d.uf])); return changed(); }
  if (d.ups) { const s2 = new Set(u.partySides || []); if (t.checked) s2.add(d.ups); else s2.delete(d.ups); u.partySides = [...s2]; return changed(); }
  const R = (k) => u.rooms[+k];
  if (d.rk != null) { const r = R(d.rk), old = (U.KINDS[r.kind] || {}).label; r.kind = t.value; if (!r.name || r.name === old) r.name = U.KINDS[t.value].label; return changed(); }
  if (d.rn != null) { R(d.rn).name = t.value; return changed(); }
  if (d.pel != null) {
    const [rid, k] = d.pel.split(":"), L = num(t.value, NaN);
    if (!(L > 0.2)) return render();
    const v = U.setEdgeLen(u, rid, +k, L); if (v === u) { toast("That would fold the room", true); return render(); }
    st.list[st.sel] = v; return changed();
  }
  // a clear figure typed: the wall on that side moves by the difference, the rooms on its line with it (as a drag: no gap)
  for (const k of ["x", "y", "w", "h"]) if (d["r" + k] != null) {
    const i = +d["r" + k], r = R(i), CL = clearAll(u), c = CL.boxes[i], v = num(t.value, NaN);
    if (!isFinite(v)) return render();
    // from the figure as shown (to the mm): typed 0.150 less moves the wall 0.150, whatever half-millimetre a wall leaves
    const cur0 = { x: RP(c.x0) - RP(CL.x0), y: RP(c.y0) - RP(CL.y0), w: RP(c.x1) - RP(c.x0), h: RP(c.y1) - RP(c.y0) }[k], D = v - cur0;
    if (Math.abs(D) < 2.5e-4) return render();
    const nw = k === "w" ? v : k === "x" ? c.x1 - c.x0 - D : c.x1 - c.x0, nh = k === "h" ? v : k === "y" ? c.y1 - c.y0 - D : c.y1 - c.y0;
    if (nw < 0.5 || nh < 0.5) { toast("A room is 0.5 m inside its walls at least", true); return render(); }
    const axis = k === "x" || k === "w" ? "x" : "y", at = k === "x" ? r.x : k === "y" ? r.y : k === "w" ? r.x + r.w : r.y + r.h;
    if (!typedMove(u, axis, at, D, [r.id])) render();
    return;
  }
  const D = (k) => u.doors[+k];
  if (d.dr != null) { D(d.dr).room = t.value; return changed(); }
  if (d.ds != null) { D(d.ds).side = t.value; return changed(); }
  if (d.da != null) { D(d.da).at = Math.max(0, num(t.value, 0)); return changed(); }
  if (d.dw != null) { D(d.dw).w = Math.max(0.5, num(t.value, 0.8)); return changed(); }
  if (d.de != null) { D(d.de).entry = t.checked; return changed(); }
  const X = (k) => u.extras[+k];
  if (d.ek != null) { const e = X(d.ek); e.kind = t.value; if (t.value === "bay" && !e.parts) e.parts = [{ kind: "bal", len: Math.max(e.w, e.h) * 0.5 }, { kind: "up", len: Math.max(e.w, e.h) * 0.3 }, { kind: "acp", len: Math.max(e.w, e.h) * 0.2 }]; return changed(); }
  if (d.bpk) { const [i, k] = d.bpk.split(".").map(Number); X(i).parts[k].kind = t.value; return changed(); }
  if (d.bpl) { const [i, k] = d.bpl.split(".").map(Number), e = X(i); e.parts[k].len = Math.max(0.3, num(t.value, 1)); const L = e.parts.reduce((s2, q) => s2 + q.len, 0); if (e.h >= e.w) e.h = +L.toFixed(3); else e.w = +L.toFixed(3); return changed(); }
  for (const k of ["x", "y", "w", "h"]) if (d["e" + k] != null) { X(d["e" + k])[k] = num(t.value, 0); return changed(); }
  if (d.esp != null) { X(d.esp).splay = Math.max(0, num(t.value, 0)); return changed(); }
  if (d.edfs != null) { X(d.edfs).dfs = t.checked; return changed(); }
}

async function onClick(ev) {
  const row = ev.target.closest(".un-room[data-rid]");
  if (row && !ev.target.closest("input,select,button")) { SELR = row.dataset.rid; return render(); }
  const t = ev.target.closest("button"); if (!t) return;
  const st = store(), u = cur(), d = t.dataset;
  if (d.uundo) return undo(+d.uundo);
  if (d.ptab) { try { localStorage.setItem("lwk-viewer:un-ptab", d.ptab); } catch (e) { /* none */ } return render(); }
  if (d.umore != null) { const r = t.getBoundingClientRect(); return onTabMenu({ preventDefault() {}, clientX: r.left, clientY: r.bottom + 4, target: t }, st.sel); }
  if (d.uinpl != null) { const cb = INPLACE && INPLACE.onDone; await show(false); if (cb) cb(); return; }
  if (d.usel != null) { st.sel = +d.usel; SELR = null; C.save(); return render(); }
  if (!u) return;
  if (d.umir != null) { const v = U.mirrorUnit(ensure(u)); delete v.libId; st.list[st.sel] = v; SEL = null; return changed(); }
  if (d.ureset != null) {
    if (!confirm(`Reset ${u.name} to how it was ${u.libId ? "saved in the office library" : "when it was made"}? (Undo brings the edits back)`)) return;
    const v = JSON.parse(u.orig); v.orig = u.orig; if (u.libId) v.libId = u.libId;
    st.list[st.sel] = v; SEL = null; SELR = null; return changed();
  }
  if (d.udup != null) { st.list.push(copyNamed(u, st.list)); st.sel = st.list.length - 1; return changed(); }
  if (d.udel != null) { if (!confirm(`Remove ${u.name}?`)) return; st.list.splice(st.sel, 1); st.sel = Math.min(st.sel, st.list.length - 1); return changed(); }
  if (d.utpl != null && u.tplOf && TEMPLATES[u.tplOf]) {
    const k = u.tplOf, ex = tplOverride(k);
    if (!confirm(`Make ${u.name} the template "${TEMPLATES[k].name}" for the office? + New from a template gives this layout from now on (Template as built in brings the original back).`)) return;
    try {
      const body = JSON.parse(JSON.stringify(u)); delete body.libId; delete body.orig; delete body.tplOf; body.tplFor = k; body.name = TEMPLATES[k].name;
      LIB = await api("/api/units/library", { method: "PUT", body: JSON.stringify({ id: ex ? ex.id : null, unit: body }) });
      toast(`Template "${TEMPLATES[k].name}" saved for the office`); render();
    } catch (e) { toast(e.message, true); }
    return;
  }
  if (d.utplreset != null && u.tplOf) {
    const ex = tplOverride(u.tplOf); if (!ex) return;
    if (!confirm(`Remove the office's edit of the template "${TEMPLATES[u.tplOf].name}"? + New from a template gives the built-in one again (this unit stays as it is).`)) return;
    try { LIB = await api("/api/units/library?id=" + encodeURIComponent(ex.id), { method: "DELETE" }); toast("The template is as built in again"); render(); } catch (e) { toast(e.message, true); }
    return;
  }
  if (d.usave != null || d.usavenew != null) {
    try {
      let id = null;
      if (d.usave != null) {
        const ex = (LIB.units || []).find((x) => x.id === u.libId) || (LIB.units || []).find((x) => x.name === u.name);
        if (ex && !confirm(`Update "${ex.name}" in the office library with this unit?`)) return;
        id = ex ? ex.id : null;
      } else {
        const nm = prompt("Name in the office library", u.name + " (edited)"); if (!nm) return;
        u.name = nm;
      }
      const body = JSON.parse(JSON.stringify(u)); delete body.libId; delete body.orig; delete body.tplOf; delete body.tplFor;
      LIB = await api("/api/units/library", { method: "PUT", body: JSON.stringify({ id, unit: body }) });
      const row = id ? LIB.units.find((x) => x.id === id) : LIB.units.slice().reverse().find((x) => x.name === u.name);
      if (row) u.libId = row.id;
      setOrig(u);
      // the project's other copies of that library unit (picked from it before): updated too when asked; each keeps its name
      const others = row ? st.list.filter((q) => q && q !== u && q.libId === row.id) : [];
      if (others.length && confirm(`${others.length} other cop${others.length > 1 ? "ies" : "y"} of it in this project (${others.map((q) => q.name).join(", ")}): update ${others.length > 1 ? "them" : "it"} to this layout too?`)) {
        for (const q of others) { const i = st.list.indexOf(q), c = JSON.parse(JSON.stringify(body)); c.name = q.name; c.libId = row.id; ensure(c); setOrig(c); st.list[i] = c; }
      }
      C.save(); toast(`${u.name} saved to the office library${others.length ? "" : ""}`); render();
    } catch (e) { toast(e.message, true); }
    return;
  }
  if (d.usvg != null) { exportPlan("svg"); return; }
  if (d.rpoly) { const v = JSON.parse(JSON.stringify(u)); U.toPoly(v, d.rpoly); st.list[st.sel] = v; SELR = d.rpoly; toast("Now a polygon: drag its corners on the plan, + adds one, right-click a corner to take it out"); return changed(); }
  if (d.radd != null) { const f = U.figures(u); const id = "r" + Date.now().toString(36); u.rooms.push({ id, kind: "BR", name: "Bedroom", x: f.box[2], y: f.box[1], w: 2.4, h: 2.4 }); SELR = id; return changed(); }
  if (d.rdel != null) { if (u.rooms.length <= 1) return toast("A unit needs one room at least", true); const r = u.rooms.splice(+d.rdel, 1)[0]; u.doors = (u.doors || []).filter((q) => q.room !== r.id); return changed(); }
  if (d.dadd != null) { (u.doors = u.doors || []).push({ room: (SELR && u.rooms.find((r) => r.id === SELR) ? SELR : u.rooms[0].id), side: "n", at: 0.2, w: 0.8 }); return changed(); }
  if (d.ddel != null) { u.doors.splice(+d.ddel, 1); return changed(); }
  if (d.eadd != null) { const f = U.figures(u); (u.extras = u.extras || []).push({ kind: "acp", x: f.box[0], y: f.box[3], w: 1.0, h: 0.6 }); return changed(); }
  if (d.edel != null) { u.extras.splice(+d.edel, 1); return changed(); }
  if (d.bpadd != null) { const e = u.extras[+d.bpadd]; e.parts.push({ kind: "acp", len: 0.6 }); if (e.h >= e.w) e.h = +(e.h + 0.6).toFixed(3); else e.w = +(e.w + 0.6).toFixed(3); return changed(); }
  if (d.bpdel) { const [i, k] = d.bpdel.split(".").map(Number), e = u.extras[i], q = e.parts.splice(k, 1)[0]; if (e.h >= e.w) e.h = +(e.h - q.len).toFixed(3); else e.w = +(e.w - q.len).toFixed(3); if (!e.parts.length) u.extras.splice(i, 1); return changed(); }
}

/* a fitting's box on the plan (turned 90 or 270: its width and depth swap about its middle) */
function fixBox(x) {
  // w and h are the fitting's size on the plan whichever way it is turned (its drawing is turned inside that box)
  const rot = ((+x.rot || 0) % 360 + 360) % 360, q = rot === 90 || rot === 270, bw = +x.w, bh = +x.h, cx = +x.x + x.w / 2, cy = +x.y + x.h / 2;
  return { x0: cx - bw / 2, x1: cx + bw / 2, y0: cy - bh / 2, y1: cy + bh / 2, q };
}
/* right-click a unit's tab: open, rename, duplicate, mirror, save to the library, remove */
function onTabMenu(ev, at) {
  const b = at == null ? ev.target.closest(".un-tab[data-usel]") : null; if (at == null && !b) return;
  ev.preventDefault();
  const st = store(), i = at != null ? at : +b.dataset.usel, can = C.can();
  const go = (attr) => { if (st.sel !== i) { st.sel = i; SELR = null; SEL = null; C.save(); render(); } const el = $(`#st-upanel [${attr}]`); if (el) el.click(); };
  const u = st.list[i]; if (!u) return;
  PT.ctx(ev, [
    { label: "Open", action: () => { st.sel = i; SELR = null; SEL = null; C.save(); render(); } },
    { label: "Rename…", disabled: !can, action: () => { const nm = prompt("Name", u.name || ""); if (!nm || nm === u.name) return; st.sel = i; u.name = nm.slice(0, 80); changed(); } },
    { label: "Duplicate", disabled: !can, action: () => go("data-udup") },
    { label: "⇋ Mirror (a handed copy)", disabled: !can, action: () => go("data-umir") },
    "-",
    { label: u.libId ? "Update in the office library" : "Save to the office library", disabled: !can, action: () => go("data-usave") },
    { label: "Save as new in the office library…", disabled: !can, action: () => go("data-usavenew") },
    ...(u.tplOf && TEMPLATES[u.tplOf] ? [{ label: `Save as the template "${TEMPLATES[u.tplOf].name}"`, disabled: !can, action: () => go("data-utpl") }] : []),
    { label: "SVG of the plan", action: () => go("data-usvg") },
    ...(st.list[i] && unsaved(st.list[i]) ? [{ label: "⟲ Reset (as made or last saved)", disabled: !can, action: () => go("data-ureset") }] : []),
    ...(st.list[i] && st.list[i].tplOf && tplOverride(st.list[i].tplOf) ? [{ label: "Template as built in", disabled: !can, action: () => go("data-utplreset") }] : []),
    "-",
    { label: "Remove", danger: true, disabled: !can, action: () => go("data-udel") },
  ]);
}
/* a template as the office has it: the office's own edit of it (saved from a unit: "Save as the template") or the one
   built in */
/* the template picker: the typical plans, then the office's reference plans in their own group */
function tplOpts() {
  const o = ([k, t]) => `<option value="${k}">${esc(t.name)}${tplOverride(k) ? " · edited by the office" : t.src && !t.ref ? " · " + esc(t.src.replace(/^after /, "")) : ""}</option>`;
  const E = Object.entries(TEMPLATES), refs = E.filter(([, t]) => t.ref);
  return `<optgroup label="Typical plans">${E.filter(([, t]) => !t.ref).map(o).join("")}</optgroup>` + (refs.length ? `<optgroup label="Reference plans (office DWG)">${refs.map(o).join("")}</optgroup>` : "");
}
function tplOverride(k) { return (LIB.units || []).filter((x) => x.unit && x.unit.tplFor === k).slice(-1)[0] || null; }
function tplUnit(k) { const o = tplOverride(k); if (o) return Object.assign(JSON.parse(JSON.stringify(o.unit.rows && !(o.unit.rooms || []).length ? U.fromRows(o.unit) : o.unit)), { name: TEMPLATES[k] ? TEMPLATES[k].name : o.unit.name }); const t = TEMPLATES[k]; return t && (t.rooms ? t : U.fromRows(t)); }
/* the lines a zone or a fitting snaps to: the walls' centre lines and both their faces -> {xs, ys} */
function snapLines(v) {
  const xs = [], ys = [], wall = +(v.wall ?? 0.15), pt = +(v.part ?? 0.075), party = +(v.party ?? 0.15);
  for (const r of v.rooms) { xs.push(r.x, r.x + r.w); ys.push(r.y, r.y + r.h); }
  for (const e of U.edges(v)) {
    const t = e.t != null ? e.t : e.kind === "ext" ? U.extWallT(v, e) : e.kind === "party" ? party : pt;
    void wall;
    if (e.x1 === e.x2) xs.push(e.x1 - t / 2, e.x1 + t / 2); else ys.push(e.y1 - t / 2, e.y1 + t / 2);
  }
  if (guidesOnU()) for (const g of v.guides || []) { if (Math.abs(g.a[0] - g.b[0]) < 1e-6) xs.push(g.a[0]); else if (Math.abs(g.a[1] - g.b[1]) < 1e-6) ys.push(g.a[1]); }
  return { xs: [...new Set(xs.map((q) => +q.toFixed(4)))], ys: [...new Set(ys.map((q) => +q.toFixed(4)))] };
}
/* ---------- the plan, as a sales brochure: walls, doors, fixtures, labels */
/* ---------- the plan, as a sales brochure: walls, windows, doors, fittings, labels, dimension chains */
let SC = 60, OX = 40, OY = 40, BX = 0, BY = 0;
const ZM = PZ.create(); // the plan's zoom and pan
let ZFOR = null;        // the unit it is for
let WENDS = null;       // a selected partition's two ends on the plan
/* the office's hatches: RC dark grey, block diagonal, precast diagonal with a dashed diagonal */
const MARKER = `<marker id="un-ar" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L6,3 L0,6 z" fill="#222"/></marker>`;
/* the project's plan style (planstyle.js): the walls' hatches by material, the rooms' fills, the line weights; CURS while drawing */
const STY = () => PS.styleOf(C && C.study ? C.study().unitsStyle : null);
let CURS = null, PRES = false;
const hatchDefs = (S) => `<defs>${MARKER}${PS.defs(S, "hp")}</defs>`;
const ROOMFILL0 = { LD: "#fbf3d5", MBR: "#fbf3d5", BR: "#fbf3d5", STUDY: "#fbf3d5", BATH: "#eef6f4", ENS: "#eef6f4", LOBBY: "#fbf3d5", OKIT: "#fbf3d5", KIT: "#f9efd8", STORE: "#f3f1ea" };
const ALINES = () => { try { return localStorage.getItem("lwk-viewer:un-alines") || "off"; } catch (e) { return "off"; } };
let SEL = null;      // {t: "wall"|"door"|"win"|"fix", i | key}
let SELW = [];       // more walls selected with it (Shift / Ctrl + click, Shift + drag a box): their keys
let SELO = [];       // more objects selected with SEL (balconies / UPs, fittings, zones): [{t, i, of}] - of: the SEL they go with
const OBJ = new Set(["x", "fix", "z"]);
const selKey = (o) => (o ? o.t + ":" + o.i : "");
function selObjs() { if (!SEL || !OBJ.has(SEL.t)) return []; const k = selKey(SEL); return [SEL, ...SELO.filter((o) => o.of === k && OBJ.has(o.t) && selKey(o) !== k)]; }
const inSel = (t, i) => selObjs().some((o) => o.t === t && o.i === i);
function toggleObj(o) {
  const L = selObjs();
  if (L.some((q) => selKey(q) === selKey(o))) { const rest = L.filter((q) => selKey(q) !== selKey(o)); SEL = rest[0] || null; SELO = rest.slice(1).map((q) => ({ t: q.t, i: q.i, of: selKey(SEL) })); }
  else if (L.length) SELO = [...L.slice(1).map((q) => ({ t: q.t, i: q.i, of: selKey(SEL) })), { t: o.t, i: o.i, of: selKey(SEL) }];
  else { SEL = { t: o.t, i: o.i }; SELO = []; }
  drawPlan();
}
let MV = null;       // Move / Rotate in use: {base, hover, typed}
let GDRAW = null;    // a reference line being drawn: {a, hover}
let MOUSEU = null;   // the pointer on the plan
let XTD = [];        // the selected balcony's (or UP's) temporary dimensions
const objOf = (u, o) => (o.t === "x" ? (u.extras || [])[o.i] : o.t === "fix" ? u.fixtures[o.i] : (u.zones || [])[o.i]);
/* the selected objects moved by dd (m), or turned k quarter turns about c */
function moveObjs(u, dd, list) { for (const o of list || selObjs()) { const q = objOf(u, o); if (!q) continue; q.x = +(Number(q.x) + dd[0]).toFixed(4); q.y = +(Number(q.y) + dd[1]).toFixed(4); if (o.t === "fix" && FURN.has(q.kind)) q.fixed = true; } }
function rotObjs(u, c, k) { for (const o of selObjs()) { const A = o.t === "x" ? u.extras : o.t === "fix" ? u.fixtures : u.zones; if (!A || !A[o.i]) continue; A[o.i] = o.t === "x" ? U.rotateExtra(A[o.i], c, k) : o.t === "fix" ? U.rotateFixtureAbout(A[o.i], c, k) : U.rotRect(A[o.i], c, k); if (o.t === "fix" && FURN.has(A[o.i].kind)) A[o.i].fixed = true; } }
const rectPts = (r) => [[+r.x, +r.y], [+r.x + +r.w, +r.y], [+r.x + +r.w, +r.y + +r.h], [+r.x, +r.y + +r.h]];
/* the reference lines of a unit (its own frame) */
function guidesU(u) { u.guides = Array.isArray(u.guides) ? u.guides : []; return u.guides; }
const guidesOnU = () => { try { return localStorage.getItem("lwk-viewer:un-guides") !== "off"; } catch (e) { return true; } };
function unitBox(u, m = 3) { const P = [...u.rooms.flatMap((r) => [[r.x, r.y], [r.x + r.w, r.y + r.h]]), ...(u.extras || []).flatMap((e) => rectPts(e))]; return P.length ? GD.bboxOf(P, m) : [-5, -5, 20, 20]; }
/* what Move, Rotate and the reference lines snap to: the walls' faces and ends, the rooms' corners, the balconies' and the
   fittings' corners and edges (not those moving), the reference lines and where they cross */
function geoU(u, skip) {
  const G = measureGeo(u), no = new Set((skip || []).map(selKey));
  (u.extras || []).forEach((e, i) => { if (no.has("x:" + i)) return; const P = rectPts(e); G.pts.push(...P); P.forEach((p, k) => G.segs.push([p, P[(k + 1) % 4]])); });
  u.fixtures.forEach((x, i) => { if (no.has("fix:" + i)) return; const P = rectPts(x); G.pts.push(...P); P.forEach((p, k) => G.segs.push([p, P[(k + 1) % 4]])); });
  return G;
}
const snapU = (u, P, skip, alt) => (alt ? P : (ME.snap(P, geoU(u, skip), 12 / SC) || { p: P }).p);
let BOX = null;
let BRO = false;     // drawing for the brochure      // a selection box being dragged: [x0, y0, x1, y1] on the plan, metres
/* the walls selected: the first, then the rest */
const selKeys = () => (SEL && SEL.t === "wall" ? [SEL.key, ...SELW.filter((k) => k !== SEL.key)] : []);
let TOOL = "select"; // select | door | window | split-x | split-y | room | fix:<kind>
let HOVW = null;      // a library opening dragged over a wall: {e, along}
let ROOMK = "BR";     // the kind a drawn room gets
let PDRAW = null;     // a polygon room being drawn: {pts, hover}
let GHOST = null, FIXROT = 0;   // a fitting about to be placed: under the cursor, turned by Space / R
let LIVE = null;     // while a wall line is dragged: {axis, at, d}
const DIMS = () => { try { return localStorage.getItem("lwk-viewer:un-dims") || "chains"; } catch (e) { return "chains"; } };
/* the panel's part shown: rooms, doors, outdoor (balcony, UP, A/C) or walls */
const PTAB = () => { try { return localStorage.getItem("lwk-viewer:un-ptab") || "rooms"; } catch (e) { return "rooms"; } };
/* the room names: both (Chinese over English, as the brochures), English or Chinese */
const LANG = () => { try { return localStorage.getItem("lwk-viewer:un-lang") || "both"; } catch (e) { return "both"; } };
/* what + Balcony / UP adds outside a wall: its depth from the wall and its length along it; a bay's parts */
const XADD = {
  bay: { label: "Bay: balcony + UP + A/C", depth: 1.25, parts: [{ kind: "bal", len: 1.6 }, { kind: "up", len: 1.2 }, { kind: "acp", len: 0.6 }] },
  bal: { label: "Balcony", depth: 1.25, len: 1.6 },
  up: { label: "Utility platform", depth: 1.25, len: 1.2 },
  acp: { label: "A/C platform", depth: 0.6, len: 1.0 },
  pd: { label: "Pipe duct", depth: 0.4, len: 0.6 },
};
const PART_LEN = { bal: 1.6, up: 1.2, acp: 0.6 };
/* the areas a balcony, utility platform and A/C platform are kept at: change one side, the other follows (unless "keep area" is off) */
export const XAREA = { bal: 2.0, up: 1.5, acp: 0.8 };
/* the side typed is kept (moved a mm or so if it must be) and the other found, so the area is exactly
   2.000 / 1.500 m² - at the minimum for the exemption, never over (what is over counts in GFA) */
export function keepArea(e, changed) {
  if (e.free) return e;
  if (e.kind in XAREA) {
    if (changed === "w") [e.w, e.h] = U.exactPair(XAREA[e.kind], e.w); else [e.h, e.w] = U.exactPair(XAREA[e.kind], e.h);
  } else if (e.kind === "bay") {
    const vert = e.h >= e.w, depth0 = vert ? e.w : e.h;
    if ((vert && changed === "w") || (!vert && changed === "h")) {
      const As = (e.parts || []).filter((q) => q.kind in XAREA).map((q) => XAREA[q.kind]), depth = U.exactDepth(As, depth0);
      if (vert) e.w = depth; else e.h = depth;
      for (const q of e.parts || []) if (q.kind in XAREA) q.len = U.exactPair(XAREA[q.kind], depth)[1];
      const L = +(e.parts || []).reduce((a, q) => a + (+q.len || 0), 0).toFixed(3);
      if (vert) e.h = L; else e.w = L;
    }
  }
  return e;
}
/* the fittings and furniture (fixlib.js): each kind's name, size and group; drawn as another kind where it is one */
const FIXK = Object.fromEntries(FIXLIB.map((x) => [x.k, x.label]));
const FURN = new Set(FIXLIB.filter((x) => x.f).map((x) => x.k));
const FIXSZ = Object.fromEntries(FIXLIB.map((x) => [x.k, x.sz]));
const DRAWAS = { bed1: "bed", bedq: "bed", bedss: "bed", bedd: "bed", bedk: "bed", sofa2: "sofa", dining2: "dining", dining6: "dining", dining8: "dining", wcwall: "wc", tray: "shower", wd: "wm", dryer: "wm" };
const fixOpts = (cur2) => FIXGROUPS.map((g) => `<optgroup label="${g}">${FIXLIB.filter((x) => x.g === g).map((x) => `<option value="${x.k}"${cur2 === x.k ? " selected" : ""}>${esc(x.label)}</option>`).join("")}</optgroup>`).join("");

/* small drawings for the pickers: a unit's plan (rooms, balcony / UP / A/C dashed, its fittings), a fitting or a piece of furniture */
export function unitThumb(u, W = 88, H = 66) {
  if (!u || !Array.isArray(u.rooms) || !u.rooms.length) return "";
  const R = [...u.rooms, ...(u.extras || [])].map((r) => [+r.x || 0, +r.y || 0, +r.w || 0, +r.h || 0]);
  const x0 = Math.min(...R.map((r) => r[0])), y0 = Math.min(...R.map((r) => r[1])), x1 = Math.max(...R.map((r) => r[0] + r[2])), y1 = Math.max(...R.map((r) => r[1] + r[3]));
  const k = Math.min((W - 6) / Math.max(0.5, x1 - x0), (H - 6) / Math.max(0.5, y1 - y0)), ox = (W - (x1 - x0) * k) / 2, oy = (H - (y1 - y0) * k) / 2;
  const sx = (v) => ox + (v - x0) * k, sy = (v) => oy + (v - y0) * k;
  let g = "";
  for (const e of u.extras || []) g += `<rect x="${sx(+e.x)}" y="${sy(+e.y)}" width="${(+e.w) * k}" height="${(+e.h) * k}" fill="#eef3f8" stroke="#6b7c8f" stroke-width="0.5" stroke-dasharray="2 1.2"/>`;
  for (const r of u.rooms) g += `<rect x="${sx(+r.x)}" y="${sy(+r.y)}" width="${(+r.w) * k}" height="${(+r.h) * k}" fill="${PS.roomFill(STY(), r.kind)}" stroke="#4a525b" stroke-width="${Math.max(0.6, 0.15 * k)}"/>`;
  for (const f of Array.isArray(u.fixtures) ? u.fixtures : U.genFixtures(u)) g += fixture(f, sx, sy, false, -1, k).replace(/ class="un-fix"| class="un-fhit"| data-fi="-1"/g, "");
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
}
export function fixThumb(kind, W = 88, H = 66) {
  const sz = FIXSZ[kind]; if (!sz) return "";
  const k = Math.min((W - 10) / sz[0], (H - 20) / sz[1]), ox = (W - sz[0] * k) / 2, oy = (H - 12 - sz[1] * k) / 2;
  const f = { kind, x: 0, y: 0, w: sz[0], h: sz[1], rot: 0 };
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${fixture(f, (v) => ox + v * k, (v) => oy + v * k, false, -1, k).replace(/ class="un-fix"| class="un-fhit"| data-fi="-1"/g, "")}<text x="${W / 2}" y="${H - 1}" text-anchor="middle" font-size="8" fill="#6b7480">${sz[0]} × ${sz[1]} m</text></svg>`;
}
PT.previews("fix", (k) => fixThumb(k));
PT.previews("tpl", (k) => unitThumb(tplUnit(k)));
PT.previews("ulib", (id) => { const x = (LIB.units || []).find((q) => String(q.id) === String(id)); return x ? unitThumb(x.unit) : ""; });
PT.previews("unit", (name) => { const s = C && C.study(), l = s && s.units && Array.isArray(s.units.list) ? s.units.list : []; return unitThumb(l.find((q) => q.name === name)); });

/* a fitting of kind k centred on P, turned FIXROT quarter turns (the stored box is its footprint) */
function ghostFix(k, P) {
  const sz = FIXSZ[k] || [0.6, 0.6];
  let f = { kind: k, x: +(P[0] - sz[0] / 2).toFixed(2), y: +(P[1] - sz[1] / 2).toFixed(2), w: sz[0], h: sz[1], rot: 0 };
  for (let i = 0; i < FIXROT; i++) f = U.rotateFixture(f);
  return f;
}
function ensure(u) {
  if (!Array.isArray(u.windows)) u.windows = U.genWindows(u);
  if (!Array.isArray(u.fixtures)) u.fixtures = U.genFixtures(u);
  u.walls = u.walls && typeof u.walls === "object" ? u.walls : {};
  return u;
}
/* a point along a room's side: its two ends in plan metres */
/* the measures on the unit plan (for the visit), and what they snap to: the walls' faces and ends, the rooms' corners */
const MEAS = ME.create();
function measureGeo(u) {
  const f = U.figures(u), pts = [], segs = [];
  for (const e of f.edges) {
    if (U.isOpen(u, e)) continue;
    const t = U.tOfU ? U.tOfU(u, e) : 0.1, v = Math.abs(e.x1 - e.x2) < 1e-6;
    for (const sg of [-1, 1]) { const a = v ? [e.x1 + sg * t / 2, e.y1] : [e.x1, e.y1 + sg * t / 2], b = v ? [e.x2 + sg * t / 2, e.y2] : [e.x2, e.y2 + sg * t / 2]; segs.push([a, b]); pts.push(a, b); }
  }
  for (const r of u.rooms) pts.push([r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h]);
  if (guidesOnU() && Array.isArray(u.guides) && u.guides.length) { const t = GD.toSnap(u.guides, unitBox(u, 6), segs); pts.push(...t.pts); segs.push(...t.lines); }
  return { pts, segs };
}
/* over the plan: the reference lines, Move / Rotate as they go, a reference line being drawn, the selected balcony's distances */
function overlaySvg(u, sx, sy) {
  let g = ""; const can = C.can(), B = unitBox(u, 4);
  if (guidesOnU()) guidesU(u).forEach((gd, i) => {
    const c = GD.clip(gd, B); if (!c) return; const sel = SEL && SEL.t === "guide" && SEL.i === i;
    g += `<line x1="${sx(c[0][0])}" y1="${sy(c[0][1])}" x2="${sx(c[1][0])}" y2="${sy(c[1][1])}" stroke="${sel ? "#f28022" : "#0f9d8a"}" stroke-width="${sel ? 1.6 : 1}" stroke-dasharray="12 4 2 4" pointer-events="none" />`;
    if (can && TOOL === "select") g += `<line class="un-gd" data-gu="${i}" x1="${sx(c[0][0])}" y1="${sy(c[0][1])}" x2="${sx(c[1][0])}" y2="${sy(c[1][1])}" stroke="transparent" stroke-width="9"><title>Reference line: click to select, drag it across</title></line>`;
    if (sel && gd.src) { const m = [(c[0][0] + c[1][0]) / 2, (c[0][1] + c[1][1]) / 2]; g += `<g class="un-tdp" data-gdu="${i}"><rect data-gdu="${i}" x="${sx(m[0]) - 26}" y="${sy(m[1]) - 9}" width="52" height="16" rx="8" fill="#fff" stroke="#0f9d8a" /><text data-gdu="${i}" x="${sx(m[0])}" y="${sy(m[1]) + 3}" text-anchor="middle" font-size="10" font-weight="700" fill="#0f9d8a">${fL(Math.abs(GD.distTo(gd)))}</text><title>Its distance to the edge it was offset from: click to type</title></g>`; }
  });
  if (GDRAW && TOOL === "guide") { const a = GDRAW.a, b = GDRAW.hover || a; g += `<circle cx="${sx(a[0])}" cy="${sy(a[1])}" r="4" fill="#0f9d8a" pointer-events="none" /><line x1="${sx(a[0])}" y1="${sy(a[1])}" x2="${sx(b[0])}" y2="${sy(b[1])}" stroke="#0f9d8a" stroke-width="1.4" stroke-dasharray="6 3" pointer-events="none" />`; }
  // Move / Rotate: the base point, the line to the pointer, the distance (or the angle), the selection where it would go
  if (MV && MV.base && (TOOL === "move" || TOOL === "rotate")) {
    const a = MV.base, b = MV.hover || a, d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    g += `<circle cx="${sx(a[0])}" cy="${sy(a[1])}" r="5" fill="#fff" stroke="#1f6feb" stroke-width="2" pointer-events="none" /><line x1="${sx(a[0])}" y1="${sy(a[1])}" x2="${sx(b[0])}" y2="${sy(b[1])}" stroke="#1f6feb" stroke-width="1.4" stroke-dasharray="6 3" pointer-events="none" />`;
    if (TOOL === "move") {
      const dd = MV.typed ? (() => { const L2 = d || 1, v = pL(MV.typed) || 0; return [(b[0] - a[0]) / L2 * v, (b[1] - a[1]) / L2 * v]; })() : [b[0] - a[0], b[1] - a[1]];
      for (const o of selObjs()) { const q = objOf(u, o); if (q) g += `<rect x="${sx(+q.x + dd[0])}" y="${sy(+q.y + dd[1])}" width="${q.w * SC}" height="${q.h * SC}" fill="rgba(31,111,235,.08)" stroke="#1f6feb" stroke-dasharray="4 3" pointer-events="none" />`; }
      g += `<text x="${(sx(a[0]) + sx(b[0])) / 2}" y="${(sy(a[1]) + sy(b[1])) / 2 - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="#1f6feb" paint-order="stroke" stroke="#fff" stroke-width="3" pointer-events="none">${MV.typed ? esc(MV.typed) + " " + uL() + " ⏎" : fL(d) + " " + uL()}</text>`;
    } else {
      const deg = MV.typed ? Number(MV.typed) || 0 : Math.round(Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI / 90) * 90, k = Math.round(deg / 90);
      for (const o of selObjs()) { const q = objOf(u, o); if (!q) continue; const r = U.rotRect(q, a, k); g += `<rect x="${sx(r.x)}" y="${sy(r.y)}" width="${r.w * SC}" height="${r.h * SC}" fill="rgba(31,111,235,.08)" stroke="#1f6feb" stroke-dasharray="4 3" pointer-events="none" />`; }
      g += `<text x="${sx(a[0]) + 10}" y="${sy(a[1]) - 10}" font-size="12" font-weight="700" fill="#1f6feb" paint-order="stroke" stroke="#fff" stroke-width="3" pointer-events="none">${MV.typed ? esc(MV.typed) + "° ⏎" : ((deg % 360) + 360) % 360 + "°"}</text>`;
    }
  }
  // one balcony / UP / A/C platform selected: its distances to the walls' faces and the others, to type (as Revit)
  XTD = [];
  if (can && TOOL === "select" && SEL && SEL.t === "x" && selObjs().length === 1) {
    const e = (u.extras || [])[SEL.i];
    if (e) {
      const G = measureGeo(u), faces = G.segs.slice();
      (u.extras || []).forEach((q, i) => { if (i === SEL.i) return; const P = rectPts(q); P.forEach((p, k) => faces.push([p, P[(k + 1) % 4]])); });
      for (const dm of TD.dims(rectPts(e), { ang: 0 }, faces, 15)) {
        if (dm.len < 0.0005) continue;
        const k = XTD.push(dm) - 1, m = [(dm.a[0] + dm.b[0]) / 2, (dm.a[1] + dm.b[1]) / 2], sh = dm.len * SC < 50 ? 15 : 0, X = sx(m[0]) - dm.dir[1] * sh, Y = sy(m[1]) + dm.dir[0] * sh;
        g += `<line x1="${sx(dm.a[0])}" y1="${sy(dm.a[1])}" x2="${sx(dm.b[0])}" y2="${sy(dm.b[1])}" stroke="#1f6feb" stroke-width="1" pointer-events="none" /><g class="un-tdp" data-xtd="${k}"><rect data-xtd="${k}" x="${X - 24}" y="${Y - 8}" width="48" height="15" rx="7" fill="#fff" stroke="#1f6feb" /><text data-xtd="${k}" x="${X}" y="${Y + 3.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#1f6feb">${fL(dm.len)}</text><title>Click and type the distance: it moves</title></g>`;
      }
    }
  }
  return g;
}
/* Move / Rotate clicked: the base point (or the centre), then where to (or the angle) */
function mvClick(u, P, ev) {
  const L = selObjs();
  if (!L.length) { toast("Select a balcony, UP, A/C platform, fitting or zone first (Shift + click for more, or Shift + drag a box)", true); TOOL = "select"; MV = null; return drawPlan(); }
  const q = snapU(u, P, L, ev.altKey);
  if (!MV || !MV.base) { MV = { base: q, hover: q, typed: "" }; return drawPlan(); }
  if (TOOL === "move") { const to = ev.shiftKey ? orthoAx(MV.base, q) : q; moveObjs(u, [to[0] - MV.base[0], to[1] - MV.base[1]]); MV = null; TOOL = "select"; return changed(); }
  const k = Math.round(Math.atan2(-(q[1] - MV.base[1]), q[0] - MV.base[0]) / (Math.PI / 2));
  if (((k % 4) + 4) % 4) rotObjs(u, MV.base, k);
  MV = null; TOOL = "select"; return changed();
}
const orthoAx = (a, b) => (Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]) ? [b[0], a[1]] : [a[0], b[1]]);
/* the keys while moving or turning: a distance (or angle) typed, Enter applies it */
function mvKey(ev) {
  const u = cur(); if (!u || !MV || !MV.base) return false;
  const k = ev.key;
  if (/^[0-9.\-]$/.test(k)) { MV.typed = (MV.typed || "") + k; drawPlan(); return true; }
  if (k === "Backspace") { MV.typed = (MV.typed || "").slice(0, -1); drawPlan(); return true; }
  if (k === "Enter" && MV.typed) {
    const v = MV.typed; MV.typed = "";
    if (TOOL === "move") { const a = MV.base, b0 = MV.hover || a, b = ev.shiftKey ? orthoAx(a, b0) : b0, d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!(d > 1e-9)) { toast("Point the way it moves first", true); return true; } const L2 = pL(v) || 0; moveObjs(u, [(b[0] - a[0]) / d * L2, (b[1] - a[1]) / d * L2]); }
    else { const q = Math.round((Number(v) || 0) / 90); if (Math.abs((Number(v) || 0) - q * 90) > 1e-6) toast("Turned to the nearest 90°: the unit's walls are square", true); rotObjs(u, MV.base, q); }
    MV = null; TOOL = "select"; changed(); return true;
  }
  return false;
}
/* Offset: the edge picked (a wall's face, a room's side, a balcony's or a fitting's edge, a reference line), its distance typed */
function offsetClickU(u, P, ev) {
  const G = geoU(u, []), e = GD.nearestEdge([], [...G.segs, ...guidesU(u).map((gd) => GD.clip(gd, unitBox(u, 6))).filter(Boolean)], P, 12 / SC);
  if (!e) { toast("Click on an edge: a wall's face, a room's side, a balcony, a fitting or a reference line", true); return; }
  const host = $("#st-uplan"), pin = document.createElement("span");
  pin.style.cssText = `position:absolute;left:${ev.clientX - host.getBoundingClientRect().left}px;top:${ev.clientY - host.getBoundingClientRect().top}px;width:1px;height:1px`;
  host.appendChild(pin);
  dimInput(pin, iL(OFFU == null ? 0.6 : OFFU), (v) => { OFFU = v; const side = MOUSEU && Math.abs(GD.side(e.seg[0], e.seg[1], MOUSEU)) > 1e-6 ? MOUSEU : null; guidesU(u).push(GD.offsetLine(e.seg, v, side)); SEL = { t: "guide", i: guidesU(u).length - 1 }; changed(); });
  setTimeout(() => pin.remove(), 0);
}
let OFFU = null;
/* an opening's two ends and the normal into its room (a side of a rectangle, or an edge of a polygon room); while LOC is set
   (an opening on an angled wall drawn in its own frame) turned into that frame */
let LOC = null;
function openSegL(r, o, w) {
  const s0 = U.openSeg(r, o, w); if (!LOC) return s0;
  const f = (p) => [LOC.a[0] + (p[0] - LOC.a[0]) * LOC.c + (p[1] - LOC.a[1]) * LOC.s, LOC.a[1] - (p[0] - LOC.a[0]) * LOC.s + (p[1] - LOC.a[1]) * LOC.c];
  return [f(s0[0]), f(s0[1]), [s0[2][0] * LOC.c + s0[2][1] * LOC.s, -s0[2][0] * LOC.s + s0[2][1] * LOC.c]];
}
const isAng = (a, b) => Math.abs(a[0] - b[0]) > 1e-6 && Math.abs(a[1] - b[1]) > 1e-6;
function sideSeg(r, side, at, w) {
  if (side === "n") return [[r.x + at, r.y], [r.x + at + w, r.y], [0, 1]];
  if (side === "s") return [[r.x + at, r.y + r.h], [r.x + at + w, r.y + r.h], [0, -1]];
  if (side === "w") return [[r.x, r.y + at], [r.x, r.y + at + w], [1, 0]];
  return [[r.x + r.w, r.y + at], [r.x + r.w, r.y + at + w], [-1, 0]];
}

function drawPlan() {
  const host = $("#st-uplan"), u0 = cur();
  if (!u0) { host.innerHTML = `<div class="un-empty">Choose a template or a unit from the office library.</div>`; return; }
  const u = ensure(u0), f = U.figures(u), S = (CURS = STY());
  if (PRES) { SEL = null; SELR = null; }
  const exs = U.expandBays(u.extras || []);
  const xs = [f.box[0], f.box[2], ...exs.flatMap((e) => [e.x, e.x + e.w])], ys = [f.box[1], f.box[3], ...exs.flatMap((e) => [e.y, e.y + e.h])];
  BX = Math.min(...xs); BY = Math.min(...ys);
  const POLY = U.hasPoly(u);
  const W = Math.max(...xs) - BX, H = Math.max(...ys) - BY;
  const bw = host.clientWidth || 900, bh = host.clientHeight || 700;
  // fit: a margin for the dimension chains and the tool bar, smaller on a phone; then the zoom and pan
  const mg = Math.max(40, Math.min(130, 0.18 * Math.min(bw, bh))), top = Math.min(70, 30 + mg / 3);
  const fit = Math.max(4, Math.min((bw - 2 * mg) / W, (bh - 2 * mg - top / 2) / H));
  if (ZFOR !== store().sel) { PZ.reset(ZM); ZFOR = store().sel; }
  ({ SC, OX, OY } = PZ.apply(ZM, fit, (bw - W * fit) / 2, (bh - H * fit) / 2 + top / 3, bw, bh));
  const sx = (x) => OX + (x - BX) * SC, sy = (y) => OY + (y - BY) * SC;
  const wall = +(u.wall ?? 0.15), pt = +(u.part ?? 0.075), party = +(u.party ?? 0.15);
  let g = "";
  // the extras behind: bays as one dashed outline with their parts
  for (const [xi, e] of (u.extras || []).entries()) {
    const X = sx(e.x), Y = sy(e.y), w = e.w * SC, h = e.h * SC, sp = (+e.splay || 0) * SC;
    const pts = sp && e.splayL ? `${X},${Y} ${X + w},${Y} ${X + w},${Y + h} ${X + sp},${Y + h} ${X},${Y + h - sp}` : sp ? `${X},${Y} ${X + w},${Y} ${X + w},${Y + h - sp} ${X + w - sp},${Y + h} ${X},${Y + h}` : `${X},${Y} ${X + w},${Y} ${X + w},${Y + h} ${X},${Y + h}`;
    const xsel = inSel("x", xi);
    g += `<polygon class="un-x" data-xi="${xi}" points="${pts}" fill="${xsel ? "#f9dcc0" : e.kind === "roof" ? "#f4f4f2" : "#fffdf6"}" stroke="${xsel ? "#f28022" : "#3c4650"}" stroke-width="${xsel ? 2.5 : 0.8}" stroke-dasharray="${e.kind === "pd" || e.kind === "af" ? "0" : "6 3"}" />`;
    const parts = e.kind === "bay" ? U.expandBays([e]) : [e];
    parts.forEach((p, k) => {
      const PX = sx(p.x), PY = sy(p.y), pw = p.w * SC, ph = p.h * SC;
      if (e.kind === "bay" && k > 0) g += (e.h >= e.w) ? `<line x1="${PX}" y1="${PY}" x2="${PX + pw}" y2="${PY}" stroke="#3c4650" stroke-width="0.8" stroke-dasharray="3 2" pointer-events="none" />` : `<line x1="${PX}" y1="${PY}" x2="${PX}" y2="${PY + ph}" stroke="#3c4650" stroke-width="0.8" stroke-dasharray="3 2" pointer-events="none" />`;
      const kk = U.EXTRAS[p.kind] || {};
      if (pw > 22 && ph > 14) { const lg = LANG(); g += (lg === "en" ? "" : `<text x="${PX + pw / 2}" y="${PY + ph / 2 - 1}" text-anchor="middle" font-size="${Math.min(11, pw / 5)}" fill="#3c4650" pointer-events="none">${esc(kk.zh || "")}${lg === "zh" ? " " + f3(p.w * p.h) : ""}</text>`) + (lg === "zh" ? "" : `<text x="${PX + pw / 2}" y="${PY + ph / 2 + (lg === "en" ? 3 : 10)}" text-anchor="middle" font-size="${Math.min(10, pw / 6)}" fill="#3c4650" pointer-events="none">${esc(kk.ab || "")} ${f3(p.w * p.h)}</text>`); }
    });
  }
  // the rooms: pale like the office's plans; a space (living / dining with its foyer) as one
  const near = LIVE ? new Set(u.rooms.filter((r) => LIVE.axis === "x" ? Math.abs(r.x - LIVE.at) < 0.01 || Math.abs(r.x + r.w - LIVE.at) < 0.01 : Math.abs(r.y - LIVE.at) < 0.01 || Math.abs(r.y + r.h - LIVE.at) < 0.01).map((r) => r.id)) : null;
  const selSpace = SELR ? U.spaceOf(u.rooms.find((q) => q.id === SELR)) : null;
  for (const r of u.rooms) {
    const fill = near && near.has(r.id) ? "#f6d9b8" : selSpace && U.spaceOf(r) === selSpace ? "#f3e3ad" : PS.roomFill(S, r.kind);
    g += U.isPoly(r) ? `<polygon data-rid="${esc(r.id)}" class="un-r" points="${U.ptsOf(r).map((q) => sx(q[0]) + "," + sy(q[1])).join(" ")}" fill="${fill}" />`
      : `<rect data-rid="${esc(r.id)}" class="un-r" x="${sx(r.x)}" y="${sy(r.y)}" width="${r.w * SC}" height="${r.h * SC}" fill="${fill}" />`;
  }
  // the open kitchen and other zones: dashed, over the rooms
  for (const [zi, z] of (u.zones || []).entries()) {
    const zs = SEL && SEL.t === "z" && SEL.i === zi, k = U.KINDS[z.kind] || {};
    g += `<rect x="${sx(z.x)}" y="${sy(z.y)}" width="${z.w * SC}" height="${z.h * SC}" fill="none" stroke="${zs ? "#f28022" : "#4a5866"}" stroke-width="${zs ? 2 : 0.7}" stroke-dasharray="5 3" pointer-events="none" />`;
  }
  // the fittings and furniture
  for (const [i, x] of u.fixtures.entries()) g += fixture(x, sx, sy, inSel("fix", i), i);
  // the walls at their thickness: partitions first (block, hatched), then the external and party walls (RC dark grey; precast hatched and dashed); each wall's two faces drawn
  WENDS = null;
  const tOf = (e) => (e.t != null ? e.t : e.kind === "ext" ? (U.FACADES[e.facade] && U.FACADES[e.facade].t != null ? U.FACADES[e.facade].t : wall) : e.kind === "party" ? party : pt);
  const band = (e, a, b, t, ext) => {   // the wall's rectangle from a to b along it, ext beyond its ends
    const v = e.x1 === e.x2;
    return v ? [sx(e.x1 - t / 2), sy(e.y1 + a - ext), t * SC, (b - a + 2 * ext) * SC] : [sx(e.x1 + a - ext), sy(e.y1 - t / 2), (b - a + 2 * ext) * SC, t * SC];
  };
  const faces = (e, a, b, t, ext, st, w) => {
    const v = e.x1 === e.x2;
    if (v) { const X1 = sx(e.x1 - t / 2), X2 = sx(e.x1 + t / 2), Y1 = sy(e.y1 + a - ext), Y2 = sy(e.y1 + b + ext); return `<line x1="${X1}" y1="${Y1}" x2="${X1}" y2="${Y2}" stroke="${st}" stroke-width="${w}" /><line x1="${X2}" y1="${Y1}" x2="${X2}" y2="${Y2}" stroke="${st}" stroke-width="${w}" />`; }
    const Y1 = sy(e.y1 - t / 2), Y2 = sy(e.y1 + t / 2), X1 = sx(e.x1 + a - ext), X2 = sx(e.x1 + b + ext);
    return `<line x1="${X1}" y1="${Y1}" x2="${X2}" y2="${Y1}" stroke="${st}" stroke-width="${w}" /><line x1="${X1}" y1="${Y2}" x2="${X2}" y2="${Y2}" stroke="${st}" stroke-width="${w}" />`;
  };
  const LW = Math.max(0.8, Math.min(1.4, SC * 0.022));   // wall faces, as the plans' heavier line
  // the openings cut the walls: windows and doors on their lines
  const GEO = wallRects(u, f);
  GEOR = GEO.rects;
  // the open (or shortened) partitions: a dashed line to find them
  for (const e of f.edges) {
    if (e.kind !== "part") continue;
    const sel = SEL && SEL.t === "wall" && SEL.key === e.key;
    const L0 = e.len || 1, P = (d) => [e.x1 + (e.x2 - e.x1) * d / L0, e.y1 + (e.y2 - e.y1) * d / L0];
    if (U.isOpen(u, e)) {
      const sp = (() => { const A = u.rooms.find((q) => q.id === e.a), B = u.rooms.find((q) => q.id === e.b); return A && B && U.spaceOf(A) === U.spaceOf(B); })();
      if (sel || !sp) g += `<line x1="${sx(e.x1)}" y1="${sy(e.y1)}" x2="${sx(e.x2)}" y2="${sy(e.y2)}" stroke="${sel ? "#f28022" : "#8a949e"}" stroke-width="${sel ? 2.5 : 0.6}" stroke-dasharray="6 4" />`;
      continue;
    }
    const [a, b] = U.solidPart(u, e);
    if (b - a < e.len - 1e-6) g += `<line x1="${sx(e.x1)}" y1="${sy(e.y1)}" x2="${sx(e.x2)}" y2="${sy(e.y2)}" stroke="#8a949e" stroke-width="0.6" stroke-dasharray="6 4" />`;
    if (sel && C.can()) WENDS = { key: e.key, pts: [[P(a), "s"], [P(b), "e"]] };
  }
  // the walls as one: block partitions under the RC / precast, the outer lines heavy, a thin line where two materials meet
  const FILL = { blk: PS.fill(S, "blk", "hp"), rc: PS.fill(S, "rc", "hp"), pc: PS.fill(S, "pc", "hp") };
  const PP = (q) => q.pts.map((z) => sx(z[0]) + "," + sy(z[1])).join(" ");
  if (GEO.polys) for (const m of ["blk", "pc", "rc"]) for (const q of GEO.polys) { if (q.m === m) g += `<polygon points="${PP(q)}" fill="${FILL[m]}" />`; }
  else for (const m of ["blk", "pc", "rc"]) for (const r of GEO.rects) if (r.m === m) g += `<rect x="${sx(r.x0)}" y="${sy(r.y0)}" width="${(r.x1 - r.x0) * SC}" height="${(r.y1 - r.y0) * SC}" fill="${FILL[m]}" />`;
  for (const l of GEO.lines) g += `<line x1="${sx(l.x1)}" y1="${sy(l.y1)}" x2="${sx(l.x2)}" y2="${sy(l.y2)}" stroke="${l.k === "join" ? "#555" : S.ink}" stroke-width="${(l.k === "join" ? 0.45 : l.k === "blk" ? LW * 0.8 : LW) * PS.weight(S, "cut")}" stroke-linecap="square" />`;
  if (SEL && SEL.t === "wall") {
    const KS = new Set(selKeys());
    if (GEO.polys) { for (const q of GEO.polys) if (KS.has(q.key)) g += `<polygon points="${PP(q)}" fill="#f28022" fill-opacity="0.25" stroke="#f28022" stroke-width="2" pointer-events="none" />`; }
    else for (const r of GEO.rects) if (KS.has(r.key)) g += `<rect x="${sx(r.x0)}" y="${sy(r.y0)}" width="${(r.x1 - r.x0) * SC}" height="${(r.y1 - r.y0) * SC}" fill="#f28022" fill-opacity="0.25" stroke="#f28022" stroke-width="2" pointer-events="none" />`;
    // a curtain wall or an open partition (no band): its line
    for (const e of f.edges) if (KS.has(e.key) && (e.facade === "cw" || U.isOpen(u, e))) g += `<line x1="${sx(e.x1)}" y1="${sy(e.y1)}" x2="${sx(e.x2)}" y2="${sy(e.y2)}" stroke="#f28022" stroke-width="4" stroke-opacity="0.6" pointer-events="none" />`;
  }
  if (BOX) g += `<rect x="${sx(Math.min(BOX[0], BOX[2]))}" y="${sy(Math.min(BOX[1], BOX[3]))}" width="${Math.abs(BOX[2] - BOX[0]) * SC}" height="${Math.abs(BOX[3] - BOX[1]) * SC}" fill="rgba(31,111,235,.08)" stroke="#1f6feb" stroke-dasharray="4 3" pointer-events="none" />`;
  // the curtain walls
  for (const e0 of f.edges) {
    if (!(e0.kind === "ext" && e0.facade === "cw")) continue;
    // an angled curtain wall: drawn as if square (along x from its start), then turned onto its line
    const th = e0.angled ? Math.atan2(e0.y2 - e0.y1, e0.x2 - e0.x1) : 0, cth = Math.cos(th), sth = Math.sin(th);
    const e = e0.angled ? Object.assign({}, e0, { x2: e0.x1 + e0.len, y2: e0.y1, face: (-e0.nx * sth + e0.ny * cth) > 0 ? "s" : "n" }) : e0;
    const g0 = g; g = "";
    const sel = SEL && SEL.t === "wall" && SEL.key === e.key, t = tOf(e), v = e.x1 === e.x2;
    const nx = e.face === "e" ? 1 : e.face === "w" ? -1 : 0, ny = e.face === "s" ? 1 : e.face === "n" ? -1 : 0;
    if (e.kind === "ext" && e.facade === "cw") {
      // a curtain wall: the glass panes flush with the mullions' outer face, a mullion every 1.2 m or so; a 100 mm curb
      // (a low wall, 300 mm high: light, not hatched) on the inside - not under a door (to the balcony); doors and windows
      // in it as on any wall (the panes and mullions stop at them, a mullion each side)
      const o1 = t / 2, cur = 0.1, gt = 0.024, mw = 0.05, md = t, len = e.len;
      // the walls meeting its ends: the curb, glass and mullions stop at their faces (not over them)
      const dir0 = [(e0.x2 - e0.x1) / (e0.len || 1), (e0.y2 - e0.y1) / (e0.len || 1)];
      const endT = (px, py) => Math.max(0, ...f.edges.filter((q) => q !== e0 && !U.isOpen(u, q) && !(q.kind === "ext" && q.facade === "cw") && ((Math.abs(q.x1 - px) < 1e-4 && Math.abs(q.y1 - py) < 1e-4) || (Math.abs(q.x2 - px) < 1e-4 && Math.abs(q.y2 - py) < 1e-4))).map((q) => {
        const L = q.len || 1, sn = Math.abs(((q.x2 - q.x1) * dir0[1] - (q.y2 - q.y1) * dir0[0]) / L); return sn < 0.3 ? 0 : tOf(q) / 2 / sn; }));
      const L0 = endT(e0.x1, e0.y1), L1 = len - endT(e0.x2, e0.y2);
      const R = (a0, a1, f0, f1, fill, st, sw, extra = "") => {
        const lo = Math.min(f0, f1), hi = Math.max(f0, f1);
        return v ? `<rect x="${sx(e.x1 + Math.min(nx * lo, nx * hi))}" y="${sy(e.y1 + a0)}" width="${(hi - lo) * SC}" height="${(a1 - a0) * SC}" fill="${fill}" stroke="${st}" stroke-width="${sw}"${extra} />`
          : `<rect x="${sx(e.x1 + a0)}" y="${sy(e.y1 + Math.min(ny * lo, ny * hi))}" width="${(a1 - a0) * SC}" height="${(hi - lo) * SC}" fill="${fill}" stroke="${st}" stroke-width="${sw}"${extra} />`;
      };
      // its openings, along it
      const spans = [];
      for (const [list, kind] of [[u.doors || [], "door"], [u.windows || [], "win"]]) for (const d of list) {
        const r = u.rooms.find((q) => q.id === d.room); if (!r) continue;
        const [pa, pb] = U.openSeg(r, d, kind === "door" ? 0.8 : 1);
        // on this wall's line: along it from its start
        const off = (P2) => (P2[0] - e0.x1) * -dir0[1] + (P2[1] - e0.y1) * dir0[0], al2 = (P2) => (P2[0] - e0.x1) * dir0[0] + (P2[1] - e0.y1) * dir0[1];
        if (Math.abs(off(pa)) > 1e-4 || Math.abs(off(pb)) > 1e-4) continue;
        const s0 = Math.min(al2(pa), al2(pb)), s1 = Math.max(al2(pa), al2(pb));
        if (s1 <= L0 || s0 >= L1) continue;
        spans.push({ a: Math.max(L0, s0), b: Math.min(L1, s1), kind });
      }
      spans.sort((p1, p2) => p1.a - p2.a);
      const minus = (lo, hi, cut) => { let out = [[lo, hi]]; for (const c of cut) out = out.flatMap(([x0, x1]) => (c.b <= x0 || c.a >= x1 ? [[x0, x1]] : [[x0, c.a], [c.b, x1]].filter(([q0, q1]) => q1 - q0 > 1e-3))); return out; };
      // the curb: not under the doors
      for (const [c0, c1] of minus(L0, L1, spans.filter((q) => q.kind === "door"))) g += R(c0, c1, -o1, -(o1 + cur), "#e4e7eb", "#6b7480", LW * 0.5);
      // the mullions: on the module, none inside an opening, one each side of it
      const k = Math.max(1, Math.round(len / 1.2)), ms = new Set();
      for (let j = 0; j <= k; j++) { const q = Math.max(L0 + mw / 2, Math.min(L1 - mw / 2, L0 + (L1 - L0) * j / k)); if (!spans.some((sp) => q > sp.a + mw && q < sp.b - mw)) ms.add(+q.toFixed(4)); }
      for (const sp of spans) { ms.add(+sp.a.toFixed(4)); ms.add(+sp.b.toFixed(4)); }
      const mlist = [...ms].sort((p1, p2) => p1 - p2);
      // the glass: a pane between each two mullions, its outer face flush with theirs (the wall's outer face)
      for (let j = 0; j < mlist.length - 1; j++) {
        const a0 = mlist[j], a1 = mlist[j + 1], mid = (a0 + a1) / 2;
        if (spans.some((sp) => mid > sp.a && mid < sp.b) || a1 - a0 < 0.02) continue;
        g += R(Math.max(L0, a0 + mw / 2), Math.min(L1, a1 - mw / 2), o1, o1 - gt, "#cfe6f3", "#2b6c8f", 0.6);
      }
      for (const q of mlist) g += R(Math.max(L0, q - mw / 2), Math.min(L1, q + mw / 2), o1, o1 - md, "#2b6c8f", "none", 0);
      if (sel) g += `<line x1="${sx(e.x1)}" y1="${sy(e.y1)}" x2="${sx(e.x2)}" y2="${sy(e.y2)}" stroke="#f28022" stroke-width="2" />`;
      if (SC > 45 && !PRES) { const mx = sx((e.x1 + e.x2) / 2 - nx * (o1 + cur + 0.12)), my = sy((e.y1 + e.y2) / 2 - ny * (o1 + cur + 0.12)); g += `<text x="${mx}" y="${my}" font-size="8" fill="#2b6c8f" text-anchor="middle" pointer-events="none"${v ? ` transform="rotate(-90 ${mx} ${my})"` : ""}>C.W. · 100 curb 300 H${spans.some((q) => q.kind === "door") ? " (none at the door)" : ""}</text>`; }
      g = g0 + (e0.angled ? `<g transform="rotate(${(th * 180 / Math.PI).toFixed(4)} ${sx(e0.x1)} ${sy(e0.y1)})">${g}</g>` : g);
      continue;
    }
  }
  // the wall lines to drag / click
  for (const e of f.edges) {
    const v = e.x1 === e.x2, hw = 6;
    if (e.angled) { const L = e.len || 1, nx = -(e.y2 - e.y1) / L * hw / SC, ny = (e.x2 - e.x1) / L * hw / SC; g += `<polygon class="un-drag a" data-ek="${esc(e.key)}" points="${[[e.x1 + nx, e.y1 + ny], [e.x2 + nx, e.y2 + ny], [e.x2 - nx, e.y2 - ny], [e.x1 - nx, e.y1 - ny]].map((q) => sx(q[0]) + "," + sy(q[1])).join(" ")}" />`; continue; }
    g += v ? `<rect class="un-drag v" data-ek="${esc(e.key)}" x="${sx(e.x1) - hw}" y="${sy(e.y1)}" width="${hw * 2}" height="${(e.y2 - e.y1) * SC}" />`
      : `<rect class="un-drag h" data-ek="${esc(e.key)}" x="${sx(e.x1)}" y="${sy(e.y1) - hw}" width="${(e.x2 - e.x1) * SC}" height="${hw * 2}" />`;
  }
  // the thickness of the wall a window or door sits in, and how far its centre is off the grid line
  const wallT = (room, side) => { const e = f.edges.find((q) => q.kind !== "part" && q.a === room && q.face === side) || f.edges.find((q) => q.kind === "part" && (q.a === room || q.b === room)); return e ? tOf(e) : pt; };
  const wallAt0 = (a, b) => {
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const e = f.edges.find((q) => {
      const L = q.len || 1, dx = (q.x2 - q.x1) / L, dy = (q.y2 - q.y1) / L, o = (P2) => (P2[0] - q.x1) * -dy + (P2[1] - q.y1) * dx, s2 = (m[0] - q.x1) * dx + (m[1] - q.y1) * dy;
      return Math.abs(o(a)) < 1e-4 && Math.abs(o(b)) < 1e-4 && s2 >= -1e-6 && s2 <= L + 1e-6;
    });
    return e ? { t: tOf(e), o: GEO.off.get(e) || 0 } : null;
  };
  const wallAt = (a, b) => (LOC ? LOC.wa : wallAt0(a, b));
  // an opening on an angled wall: drawn as on a square one in its own frame, turned onto the wall
  const inFrame = (r, o, w0, draw) => {
    const s0 = U.openSeg(r, o, w0);
    if (!isAng(s0[0], s0[1])) return draw();
    const th = Math.atan2(s0[1][1] - s0[0][1], s0[1][0] - s0[0][0]);
    LOC = { a: s0[0], c: Math.cos(th), s: Math.sin(th), wa: wallAt0(s0[0], s0[1]) };
    try { return `<g transform="rotate(${(th * 180 / Math.PI).toFixed(4)} ${sx(s0[0][0])} ${sy(s0[0][1])})">${draw()}</g>`; } finally { LOC = null; }
  };
  // the windows: frame - glass - frame across the cut, the sill inside
  for (const [i, w] of u.windows.entries()) {
    const r = u.rooms.find((q) => q.id === w.room); if (!r) continue;
    g += inFrame(r, w, 1, () => {
      let g2 = "";
      const [a, b] = openSegL(r, w, 1), at = wallAt(a, b), t = at ? at.t : wallT(w.room, w.side), o = at ? at.o : 0, sel = SEL && SEL.t === "win" && SEL.i === i;
      const vert = Math.abs(a[0] - b[0]) < 1e-6, st = sel ? "#f28022" : "#222";
      const L = (off, wd) => vert ? `<line x1="${sx(a[0] + o + off)}" y1="${sy(a[1])}" x2="${sx(b[0] + o + off)}" y2="${sy(b[1])}" stroke="${st}" stroke-width="${wd}" />` : `<line x1="${sx(a[0])}" y1="${sy(a[1] + o + off)}" x2="${sx(b[0])}" y2="${sy(b[1] + o + off)}" stroke="${st}" stroke-width="${wd}" />`;
      g2 += L(-t / 2, 0.7) + L(-0.012, 0.45) + L(0.012, 0.45) + L(t / 2, 0.7);
      g2 += `<line class="un-hit" data-wi="${i}" x1="${sx(a[0])}" y1="${sy(a[1])}" x2="${sx(b[0])}" y2="${sy(b[1])}" stroke="transparent" stroke-width="${t * SC + 8}" />`;
      return g2;
    });
  }
  // the doors: a rebated frame at each jamb (flush with the face the door opens to), the leaf open at 90 degrees from its hinge, the swing
  for (const [i, d] of (u.doors || []).entries()) {
    const r = u.rooms.find((q) => q.id === d.room); if (!r) continue;
    g += inFrame(r, d, 0.8, () => { let g = ""; drawDoorAll(i, d, r, (s2) => { g += s2; }); return g; });
  }
  function drawDoorAll(i, d, r, emit) {
    const dw = +d.w || 0.8, [a, b, inn] = openSegL(r, d, dw), sel = SEL && SEL.t === "door" && SEL.i === i;
    const at = wallAt(a, b), t = at ? at.t : wallT(d.room, d.side), o = at ? at.o : 0, vert = Math.abs(a[0] - b[0]) < 1e-6, st = sel ? "#f28022" : "#222";
    const hit = `<line class="un-hit" data-di="${i}" x1="${sx(a[0])}" y1="${sy(a[1])}" x2="${sx(b[0])}" y2="${sy(b[1])}" stroke="transparent" stroke-width="${t * SC + 4}" />`;
    let g = "";
    const out = () => { emit(g); };
    if (d.type === "sliding" || d.type === "sliding2") { g += slideSvg(a, b, t, o, vert, st, d, sel, sx, sy) + hit; return out(); }
    if (d.type === "panel") {
      // an access panel: three lines on the wall across it
      const nm = vert ? [1, 0] : [0, 1], P2 = (p, nn) => [p[0] + nm[0] * (o + nn), p[1] + nm[1] * (o + nn)];
      const ln = (p, q, w) => `<line x1="${sx(p[0])}" y1="${sy(p[1])}" x2="${sx(q[0])}" y2="${sy(q[1])}" stroke="${st}" stroke-width="${w}" />`;
      g += `<polygon points="${[P2(a, -t / 2), P2(b, -t / 2), P2(b, t / 2), P2(a, t / 2)].map((q) => sx(q[0]) + "," + sy(q[1])).join(" ")}" fill="#fff" stroke="${st}" stroke-width="0.6" />` + ln(P2(a, -t * 0.35), P2(b, -t * 0.35), 0.6) + ln(P2(a, 0), P2(b, 0), 0.6) + ln(P2(a, t * 0.35), P2(b, t * 0.35), 0.6) + hit;
      return out();
    }
    if (d.type === "opening") {
      // an opening: the jambs, no leaf; a dashed line across
      const nm = vert ? [1, 0] : [0, 1], P2 = (p, nn) => [p[0] + nm[0] * (o + nn), p[1] + nm[1] * (o + nn)];
      const ln = (p, q, w, ex = "") => `<line x1="${sx(p[0])}" y1="${sy(p[1])}" x2="${sx(q[0])}" y2="${sy(q[1])}" stroke="${st}" stroke-width="${w}"${ex} />`;
      g += `<polygon points="${[P2(a, -t / 2), P2(b, -t / 2), P2(b, t / 2), P2(a, t / 2)].map((q) => sx(q[0]) + "," + sy(q[1])).join(" ")}" fill="#fff" stroke="none" />` + ln(P2(a, -t / 2), P2(a, t / 2), 0.8) + ln(P2(b, -t / 2), P2(b, t / 2), 0.8) + ln(P2(a, 0), P2(b, 0), 0.5, ' stroke-dasharray="3 2"') + hit;
      return out();
    }
    if (d.type === "door2" && !d._half) {
      // a double door: two leaves meeting in the middle
      const h1 = Object.assign({}, d, { _half: 1, w: dw / 2, hinge: "start", _noJamb: "b" }), h2 = Object.assign({}, d, { _half: 1, at: (+d.at || 0) + dw / 2, w: dw / 2, hinge: "end", _noJamb: "a" });
      u.doors.splice(i, 1, h1); g += drawDoorOnce(i); u.doors.splice(i, 1, h2); g += drawDoorOnce(i); u.doors.splice(i, 1, d);
      g += hit; return out();
    }
    g += drawDoorOnce(i) + hit;
    return out();
  }
  function drawDoorOnce(i) {
    let g = "";
    const d = u.doors[i], r = u.rooms.find((q) => q.id === d.room);
    const dw = +d.w || 0.8, [a, b, inn] = openSegL(r, d, dw), sel = SEL && SEL.t === "door" && SEL.i === i;
    const at = wallAt(a, b), t = at ? at.t : wallT(d.room, d.side), o = at ? at.o : 0, vert = Math.abs(a[0] - b[0]) < 1e-6, st = sel ? "#f28022" : "#222";
    const k = d.swing === "out" ? -1 : 1, sn = [inn[0] * k, inn[1] * k];                   // the side the door opens to
    const al = vert ? [0, 1] : [1, 0], ctr = vert ? [o, 0] : [0, o];
    const fw = 0.05, fd = Math.min(t, 0.1), stp = 0.015, lt = 0.04;
    // a point by the jamb J: uu along the opening (into it), nn from the swing face into the wall (negative: out in the room)
    const pt2 = (J, s2, uu, nn) => [J[0] + ctr[0] + al[0] * s2 * uu + sn[0] * (t / 2 - nn), J[1] + ctr[1] + al[1] * s2 * uu + sn[1] * (t / 2 - nn)];
    const poly = (ps) => `<polygon points="${ps.map((q) => sx(q[0]) + "," + sy(q[1])).join(" ")}" fill="#fff" stroke="${st}" stroke-width="0.7" />`;
    // a double door's halves: no frame where the two leaves meet
    for (const [J, s2, nm] of [[a, 1, "a"], [b, -1, "b"]]) if (d._noJamb !== nm) g += poly([[0, 0], [fw, 0], [fw, lt], [fw + stp, lt], [fw + stp, fd], [0, fd]].map(([uu, nn]) => pt2(J, s2, uu, nn)));
    const hinge = d.hinge === "end" ? [b, -1] : [a, 1], other = d.hinge === "end" ? [a, 1] : [b, -1];
    const lw2 = dw - (d._noJamb ? fw : 2 * fw), sf = d._noJamb ? 0 : fw;
    const Hp = pt2(hinge[0], hinge[1], fw, 0), tip = pt2(hinge[0], hinge[1], fw, -lw2), shut = pt2(other[0], other[1], sf, 0);
    g += poly([[fw, 0], [fw + lt, 0], [fw + lt, -lw2], [fw, -lw2]].map(([uu, nn]) => pt2(hinge[0], hinge[1], uu, nn)));
    const cr = (tip[0] - Hp[0]) * (shut[1] - Hp[1]) - (tip[1] - Hp[1]) * (shut[0] - Hp[0]);
    g += `<path d="M ${sx(tip[0])} ${sy(tip[1])} A ${lw2 * SC} ${lw2 * SC} 0 0 ${cr > 0 ? 1 : 0} ${sx(shut[0])} ${sy(shut[1])}" fill="none" stroke="${st}" stroke-width="${sel ? 1.4 : 0.45}" />`;
    return g;
  }
  // the zones' hit areas and labels (over the walls, under the room labels)
  for (const [zi, z] of (u.zones || []).entries()) {
    const k = U.KINDS[z.kind] || {}, X = sx(z.x + z.w / 2), Y = sy(z.y + z.h / 2), fs = Math.max(7, Math.min(11, z.w * SC / 8, SC * 0.26));
    // picked by its dashed outline, so the fittings inside it stay clickable
    g += `<rect class="un-z" data-zi="${zi}" x="${sx(z.x)}" y="${sy(z.y)}" width="${z.w * SC}" height="${z.h * SC}" fill="none" stroke="transparent" stroke-width="10" pointer-events="stroke" />`;
    { const lg = LANG(), one = lg !== "both", t1 = lg === "en" ? k.ab || z.kind : k.zh || "", t2 = k.ab || z.kind;
      g += `<text x="${X}" y="${one ? Y + fs / 3 : Y - 2}" text-anchor="middle" font-size="${fs}" fill="#1f2a36" pointer-events="none">${esc(t1)}</text>` + (one ? "" : `<text x="${X}" y="${Y + fs}" text-anchor="middle" font-size="${fs - 1}" fill="#1f2a36" pointer-events="none">${esc(t2)}</text>`); }
    if (SEL && SEL.t === "z" && SEL.i === zi && C.can()) for (const [cx, cy, c] of [[z.x, z.y, "nw"], [z.x + z.w, z.y, "ne"], [z.x + z.w, z.y + z.h, "se"], [z.x, z.y + z.h, "sw"], [z.x + z.w / 2, z.y, "n"], [z.x + z.w, z.y + z.h / 2, "e"], [z.x + z.w / 2, z.y + z.h, "s"], [z.x, z.y + z.h / 2, "w"]]) g += c.length === 2 ? `<rect class="un-zh" data-zh="${zi}:${c}" x="${sx(cx) - 5}" y="${sy(cy) - 5}" width="10" height="10" fill="#fff" stroke="#f28022" stroke-width="2" style="cursor:${c === "nw" || c === "se" ? "nwse" : "nesw"}-resize" />` : `<circle class="un-zh" data-zh="${zi}:${c}" cx="${sx(cx)}" cy="${sy(cy)}" r="5" fill="#fff" stroke="#f28022" stroke-width="2" style="cursor:${c === "n" || c === "s" ? "ns" : "ew"}-resize"><title>Drag this edge (to a wall's face or centre line; Alt: free)</title></circle>`;
  }
  // the selected fitting's edges: drag one to make it wider or longer
  if (SEL && SEL.t === "fix" && u.fixtures[SEL.i] && C.can()) {
    const B = fixBox(u.fixtures[SEL.i]);
    g += `<text x="${sx((B.x0 + B.x1) / 2)}" y="${sy(B.y0) - 8}" text-anchor="middle" font-size="10" font-weight="700" fill="#b4520a" pointer-events="none" paint-order="stroke" stroke="#fff" stroke-width="3">${fL(B.x1 - B.x0)} × ${fL(B.y1 - B.y0)} ${uL()}</text>`;
    for (const [c, X, Y] of [["n", (B.x0 + B.x1) / 2, B.y0], ["s", (B.x0 + B.x1) / 2, B.y1], ["w", B.x0, (B.y0 + B.y1) / 2], ["e", B.x1, (B.y0 + B.y1) / 2]])
      g += `<circle class="un-fh" data-fh="${SEL.i}:${c}" cx="${sx(X)}" cy="${sy(Y)}" r="5" fill="#fff" stroke="#f28022" stroke-width="2" style="cursor:${c === "n" || c === "s" ? "ns" : "ew"}-resize"><title>Drag to make it ${c === "n" || c === "s" ? "deeper / shallower" : "wider / narrower"} (to a wall face; Alt: free)</title></circle>`;
  }
  // the selected outer wall's GFA line: its piece drawn, a handle to nudge it in or out (10 mm steps)
  if (SEL && SEL.t === "wall" && selKeys().length === 1 && C.can() && !PRES) {
    const e = f.edges.find((q) => q.key === SEL.key);
    if (e && e.kind !== "part") {
      const N = faceNormal(e), off = U.faceOff(u, e, "gfa"), L = e.len || 1;
      const A = [e.x1 + N[0] * off, e.y1 + N[1] * off], B = [e.x2 + N[0] * off, e.y2 + N[1] * off], M = [(A[0] + B[0]) / 2 + (e.x2 - e.x1) / L * Math.min(0.6, L / 4), (A[1] + B[1]) / 2 + (e.y2 - e.y1) / L * Math.min(0.6, L / 4)];
      const hx = sx(M[0]), hy = sy(M[1]), rot = Math.abs(N[0]) > Math.abs(N[1]) ? 90 : 0;
      g += `<line x1="${sx(A[0])}" y1="${sy(A[1])}" x2="${sx(B[0])}" y2="${sy(B[1])}" stroke="#1565c0" stroke-width="2" stroke-dasharray="6 3" pointer-events="none" />`;
      g += `<g class="un-gh" data-gh="${esc(e.key)}"><circle cx="${hx}" cy="${hy}" r="8" fill="#fff" stroke="#1565c0" stroke-width="1.5" data-gh="${esc(e.key)}" /><path d="M${hx},${hy - 5} l-3,3.5 h6 z M${hx},${hy + 5} l-3,-3.5 h6 z" fill="#1565c0" transform="rotate(${rot} ${hx} ${hy})" pointer-events="none" /><title>The GFA line on this face (${fL(off)} ${uL()} off the wall's centre line): drag to nudge it in or out</title></g>`;
    }
  }
  // the selected wall's temporary dimensions (as Revit): the clear width of the room each side of it - click one to type
  if (SEL && SEL.t === "wall" && C.can()) {
    const e = f.edges.find((q) => q.key === SEL.key);
    if (e && !U.isOpen(u, e) && !e.angled && ![e.a, e.b].some((id) => U.isPoly(u.rooms.find((q) => q.id === id)))) {
      // about a quarter along the wall: clear of the rooms' names in their middles
      const v = e.x1 === e.x2, line = v ? e.x1 : e.y1, mid = v ? e.y1 + (e.y2 - e.y1) * 0.27 : e.x1 + (e.x2 - e.x1) * 0.27;
      const rs = [e.a, e.b].filter(Boolean).map((id) => u.rooms.find((q) => q.id === id)).filter(Boolean);
      for (const r of rs) {
        const c = clearBox(r, GEOR), before = v ? Math.abs(r.x + r.w - line) < 0.01 : Math.abs(r.y + r.h - line) < 0.01;
        const a = v ? c.x0 : c.y0, b = v ? c.x1 : c.y1, at = Math.max(v ? r.y + 0.3 : r.x + 0.3, Math.min(v ? r.y + r.h - 0.3 : r.x + r.w - 0.3, mid));
        const P = (q) => (v ? [sx(q), sy(at)] : [sx(at), sy(q)]), A = P(a), Bp = P(b), M = [(A[0] + Bp[0]) / 2, (A[1] + Bp[1]) / 2], L = fLab(a, b);
        g += `<line x1="${A[0]}" y1="${A[1]}" x2="${Bp[0]}" y2="${Bp[1]}" stroke="#1f6feb" stroke-width="1" pointer-events="none" />`;
        for (const T of [A, Bp]) g += v ? `<line x1="${T[0]}" y1="${T[1] - 5}" x2="${T[0]}" y2="${T[1] + 5}" stroke="#1f6feb" stroke-width="1" pointer-events="none" />` : `<line x1="${T[0] - 5}" y1="${T[1]}" x2="${T[0] + 5}" y2="${T[1]}" stroke="#1f6feb" stroke-width="1" pointer-events="none" />`;
        g += `<g class="un-td" data-td="${before ? "b" : "a"}:${esc(r.id)}"><rect x="${M[0] - 24}" y="${M[1] - 9}" width="48" height="16" rx="8" fill="#fff" stroke="#1f6feb" data-td="${before ? "b" : "a"}:${esc(r.id)}" /><text x="${M[0]}" y="${M[1] + 3}" text-anchor="middle" font-size="10" font-weight="700" fill="#1f6feb" data-td="${before ? "b" : "a"}:${esc(r.id)}">${L}</text><title>Click and type the clear width: the selected wall moves (the room beside it follows)</title></g>`;
      }
    }
  }
  // the labels: one a space, at its largest piece, its area when it has more than one
  for (const r of u.rooms) {
    if (r.space && r.space !== r.id) continue;
    const k = U.KINDS[r.kind] || {}; if (!k.zh && !k.ab) continue;
    const parts = u.rooms.filter((q) => U.spaceOf(q) === r.id), big = parts.reduce((m, q) => (U.roomArea(q) > U.roomArea(m) ? q : m), r);
    const cen = U.isPoly(big) ? U.polyCentroid(U.ptsOf(big)) : [big.x + big.w / 2, big.y + big.h / 2];
    const X = sx(cen[0]), Y = sy(cen[1]), w = (U.isPoly(big) ? Math.min(big.w, U.minWidth(U.ptsOf(big)) * 1.4) : big.w) * SC, fs = Math.max(7, Math.min(12, w / 7, SC * 0.28)), lv = near && near.has(r.id);
    const no = r.name && /\d/.test(r.name) ? r.name.match(/\d+/)[0] : "";
    const small = big.h * SC < fs * 4.2, size = PRES || parts.length > 1 || U.isPoly(r) ? f3(parts.reduce((s2, q) => s2 + U.roomArea(q), 0)) + " m²" : (() => { const c = clearBox(r, GEOR); return `${fLab(c.x0, c.x1)} × ${fLab(c.y0, c.y1)}`; })();
    const lg = LANG(), t1 = lg === "en" ? `${k.ab || ""}${no}` : `${k.zh || ""}${no ? " " + no : ""}`, two = lg === "both";
    g += `<text x="${X}" y="${small ? Y + fs / 3 : Y - 4}" text-anchor="middle" font-size="${fs}" fill="#1f2a36" pointer-events="none">${esc(t1)}</text>` + (small && !lv ? "" : (two ? `<text x="${X}" y="${Y + fs}" text-anchor="middle" font-size="${fs - 1}" fill="#1f2a36" pointer-events="none">${esc(k.ab)}${no}</text>` : "") + `
      <text x="${X}" y="${Y + fs * (two ? 2 : 1) + 2}" text-anchor="middle" font-size="${lv ? fs : fs - 3}" font-weight="${lv ? 700 : 400}" fill="${lv ? "#b4520a" : "#5b6b7b"}" pointer-events="none">${size}</text>`);
  }
  // the saleable and GFA lines, to check the figures
  const AL = BRO ? "off" : ALINES();   // not on the brochure
  if (AL !== "off") {
    const ring = (rg, col, dash) => rg.rings.map((pts) => `<polygon points="${pts.map(([x, y]) => sx(x) + "," + sy(y)).join(" ")}" fill="none" stroke="${col}" stroke-width="1.6" stroke-dasharray="${dash}" pointer-events="none" />`).join("");
    const exs2 = U.expandBays(u.extras || []).filter((e) => e.kind === "bal" || e.kind === "up");
    if (AL === "saleable" || AL === "both") g += ring(f.ringS, "#c62828", "9 3 2 3") + exs2.map((e) => `<rect x="${sx(e.x)}" y="${sy(e.y)}" width="${e.w * SC}" height="${e.h * SC}" fill="none" stroke="#c62828" stroke-width="1.2" stroke-dasharray="9 3 2 3" pointer-events="none" />`).join("");
    if (AL === "gfa" || AL === "both") g += ring(f.ringG, "#1565c0", "6 3");
    const lines = [];
    if (AL === "saleable" || AL === "both") lines.push([`#c62828`, `Saleable ${f3(f.saleable)} m² = within the line ${f3(f.ringArea)} + balcony ${f3(f.bal)} + UP ${f3(f.up)}`]);
    if (AL === "gfa" || AL === "both") lines.push([`#1565c0`, `GFA ${f3(f.gfa)} m² = within the line ${f3(f.gfaRing)}${f.pcEx ? "" : ""} + balcony ${f3(f.bal - f.balEx)} + UP ${f3(f.up - f.upEx)} (not exempt)${Math.abs(f.gfa - (f.gfaRing + f.bal - f.balEx + f.up - f.upEx)) > 0.02 ? ` · corners ${f3(f.gfa - (f.gfaRing + f.bal - f.balEx + f.up - f.upEx))}` : ""}`]);
    lines.forEach(([c, t2], k) => { g += `<text x="14" y="${bh - 46 + k * 15}" font-size="11.5" fill="${c}" font-weight="600">${esc(t2)}</text>`; });
  }
  // the selected polygon room: drag a corner (the rooms meeting there with it), + adds one, right-click takes one out
  const SR = SELR && u.rooms.find((q) => q.id === SELR);
  if (SR && U.isPoly(SR) && C.can() && !INPLACE && TOOL === "select") {
    const P = U.ptsOf(SR);
    g += `<polygon points="${P.map((q) => sx(q[0]) + "," + sy(q[1])).join(" ")}" fill="none" stroke="#f28022" stroke-width="1.5" pointer-events="none" />`;
    P.forEach((q, k) => { const nq = P[(k + 1) % P.length], mx = (q[0] + nq[0]) / 2, my = (q[1] + nq[1]) / 2; g += `<g class="un-pm" data-pm="${k}"><circle cx="${sx(mx)}" cy="${sy(my)}" r="6" fill="#fff" stroke="#f28022" stroke-width="1.2" data-pm="${k}" /><text x="${sx(mx)}" y="${sy(my) + 3.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#b4520a" data-pm="${k}" pointer-events="none">+</text><title>Add a corner here</title></g>`; });
    P.forEach((q, k) => { g += `<rect class="un-pv" data-pv="${k}" x="${sx(q[0]) - 5}" y="${sy(q[1]) - 5}" width="10" height="10" fill="#fff" stroke="#f28022" stroke-width="2"><title>Drag this corner (the rooms meeting here follow; Alt: free of the grid); right-click to take it out</title></rect>`; });
  }
  if (TOOL === "poly" && PDRAW && PDRAW.pts.length) {
    const pp = PDRAW.pts.concat(PDRAW.hover ? [PDRAW.hover] : []);
    g += `<polyline points="${pp.map((q) => sx(q[0]) + "," + sy(q[1])).join(" ")}" fill="rgba(242,128,34,.12)" stroke="#f28022" stroke-width="1.5" stroke-dasharray="6 3" pointer-events="none" />`;
    for (const [k, q] of PDRAW.pts.entries()) g += `<circle cx="${sx(q[0])}" cy="${sy(q[1])}" r="${k ? 3.5 : 6}" fill="${k ? "#f28022" : "#fff"}" stroke="#f28022" stroke-width="2" pointer-events="none" />`;
    if (PDRAW.hover && PDRAW.pts.length) { const a = PDRAW.pts[PDRAW.pts.length - 1], b = PDRAW.hover; g += `<text x="${(sx(a[0]) + sx(b[0])) / 2}" y="${(sy(a[1]) + sy(b[1])) / 2 - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="#b4520a" pointer-events="none" paint-order="stroke" stroke="#fff" stroke-width="3">${fL(Math.hypot(b[0] - a[0], b[1] - a[1]))} ${uL()}</text>`; }
  }
  // a selected partition's ends: drag to shorten it
  if (WENDS) for (const [p, k] of WENDS.pts) g += `<circle class="un-wend" data-wend="${k}" cx="${sx(p[0])}" cy="${sy(p[1])}" r="7" fill="#fff" stroke="#f28022" stroke-width="2.5" />`;
  { const dw = PS.weight(S, "dims"), dd = dims(u, f, sx, sy); g += dw === 1 ? dd : dd.replace(/stroke-width="([\d.]+)"/g, (m0, v) => `stroke-width="${(+v * dw).toFixed(2)}"`); }
  if (HOVW) g += `<line x1="${sx(HOVW.e.x1)}" y1="${sy(HOVW.e.y1)}" x2="${sx(HOVW.e.x2)}" y2="${sy(HOVW.e.y2)}" stroke="#1f6feb" stroke-width="8" stroke-opacity="0.45" pointer-events="none" />`;
  if (GHOST && TOOL.startsWith("fix:")) g += `<g pointer-events="none" opacity="0.6">${fixture(ghostFix(TOOL.slice(4), GHOST), sx, sy, true, -1).replace(/ class="un-fix"| class="un-fhit"| data-fi="-1"/g, "")}</g>`;
  if (LIVE) g += `<text x="${bw / 2}" y="${bh - 40}" text-anchor="middle" font-size="14" font-weight="700" fill="#b4520a">${LIVE.d >= 0 ? "+" : ""}${fL(LIVE.d)} ${uL()}</text>`;
  g += `<text x="${bw - 20}" y="${bh - 18}" text-anchor="end" font-size="11" fill="#6b7785">${esc(u.name || "")} · ${f.saleableFt} ft² · ${f1(f.saleable)} m²</text>`;
  if (!INPLACE) g += ME.svg(MEAS, sx, sy) + overlaySvg(u, sx, sy);
  if (PRES) g += presMarks(bw, bh);
  host.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${bw}" height="${bh}"${PRES ? ' class="un-pres"' : ""} font-family="'Noto Sans HK', 'PingFang HK', sans-serif">${hatchDefs(S)}${g}</svg>${INPLACE ? toolbar() + popup(u, f, sx, sy, bw, bh) : ""}${PZ.bar(document.body.classList.contains("st-planfull"))}`;
  if (!INPLACE) { const pp = popup(u, f, sx, sy, bw, bh); PT.mount("units", topBar(), pp ? `<div class="pt-prop un-prop">${pp.replace(/^<div class="un-pop"[^>]*>/, "").replace(/<\/div>$/, "")}</div>` : `<div class="pt-prop"><span class="pt-pt"><b>${esc(u.name || "Unit")}</b><small>${f.saleableFt} ft² · ${f1(f.saleable)} m² · click a wall, door or room · right-click for more</small></span></div>`, C.can() ? PT.OPENINGS : null); }
  else PT.unmount("units");
}
/* the presentation view's marks: a scale bar (to the plan's scale) and a north point */
function presMarks(bw, bh) {
  const m = SC >= 60 ? 1 : 2, n = 3, x0 = 24, y0 = bh - 34, seg = m * SC;
  let g = `<g class="un-scale" pointer-events="none">`;
  for (let k = 0; k < n; k++) g += `<rect x="${x0 + k * seg}" y="${y0}" width="${seg}" height="5" fill="${k % 2 ? "#fff" : "#222"}" stroke="#222" stroke-width="0.8" />`;
  for (let k = 0; k <= n; k++) g += `<text x="${x0 + k * seg}" y="${y0 + 17}" text-anchor="middle" font-size="9" fill="#333">${k * m}${k === n ? " m" : ""}</text>`;
  // the north point beside the scale bar (the tool bar is over the plan's top)
  g += `</g><g class="un-north" pointer-events="none" transform="translate(${x0 + n * seg + 44} ${y0 - 2})"><circle r="15" fill="none" stroke="#222" stroke-width="0.8" /><path d="M0 -13 L6 9 L0 4 L-6 9 Z" fill="#222" /><text y="-19" text-anchor="middle" font-size="10" font-weight="700" fill="#222">N</text></g>`;
  return g;
}
/* the plan as a clean SVG: no hit areas, handles or editing marks, the patterns with it */
/* the plan as it is seen, for a file or the brochure: the page's own styles written onto each
   element (a copy has no style sheet: a strip with no fill of its own prints black), what is
   hidden or only for editing taken out */
function cleanNode(svg) {
  const c = svg.cloneNode(true), src = [svg, ...svg.querySelectorAll("*")], dst = [c, ...c.querySelectorAll("*")];
  const gone = [];
  src.forEach((el, k) => {
    const d = dst[k]; if (!d || k === 0) return;
    let cs = null; try { cs = getComputedStyle(el); } catch (e) {}
    if (!cs) return;
    if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) { gone.push(d); return; }
    if (/^(rect|polygon|path|circle|ellipse|line|polyline|text)$/.test(el.tagName)) {
      if (cs.fill === "rgba(0, 0, 0, 0)" || cs.fill === "transparent") d.setAttribute("fill", "none"); else if (!el.getAttribute("fill") && cs.fill) d.setAttribute("fill", cs.fill);
      if (!el.getAttribute("stroke") && cs.stroke && cs.stroke !== "none") d.setAttribute("stroke", cs.stroke);
    }
  });
  gone.forEach((x) => x.remove());
  c.querySelectorAll("[class*=hit], .un-fhit, [data-wend], .un-drag, .un-pv, .un-pm, .un-fh, .un-td, .un-zh, .un-z, .un-gh, .un-udl, .pt-bar").forEach((x) => x.remove());
  const A = ["data-di", "data-fi", "data-rid", "data-wi", "data-xi", "data-zi", "data-cd", "data-pe", "data-ek", "data-gh"];
  c.querySelectorAll(A.map((a) => "[" + a + "]").join(",")).forEach((x) => { for (const a of A) x.removeAttribute(a); });
  c.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  return c;
}
function cleanSvg() {
  const svg = $("#st-uplan svg"); if (!svg) return "";
  return '<?xml version="1.0" encoding="UTF-8"?>\n' + cleanNode(svg).outerHTML;
}
function download(blob, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
/* the plan exported for a presentation: SVG, or PNG at 2x / 3x its size (drawn as in the presentation view) */
async function exportPlan(kind, k = 2) {
  const u = cur(); if (!u) return;
  const was = PRES; PRES = true; drawPlan();
  try {
    const txt = cleanSvg(), nm = (u.name || "unit").replace(/[\\/:*?"<>|]+/g, " ").trim();
    if (kind === "svg") return download(new Blob([txt], { type: "image/svg+xml" }), nm + ".svg");
    const svg = $("#st-uplan svg"), W = svg.clientWidth || +svg.getAttribute("width"), H = svg.clientHeight || +svg.getAttribute("height");
    const img = new Image(), url = URL.createObjectURL(new Blob([txt], { type: "image/svg+xml" }));
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
    const cv = document.createElement("canvas"); cv.width = Math.round(W * k); cv.height = Math.round(H * k);
    const cx = cv.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
    await new Promise((res) => cv.toBlob((b) => { download(b, nm + ".png"); res(); }, "image/png"));
  } catch (e) { toast("Could not export the plan", true); }
  finally { PRES = was; drawPlan(); }
}
/* the plan style card: a preset, then each material's pattern, colour and scale, the rooms' fills, the line weights - for the whole project */
let PSCARD = null;
function styleCard(r0) {
  closeStyleCard();
  const S = STY(), can = C.can(), dis = can ? "" : " disabled";
  const el = document.createElement("div"); el.className = "pt-pick un-pscard"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Plan style");
  const sel = (attr, opts, v) => `<select ${attr}${dis}>${Object.entries(opts).map(([k, l]) => `<option value="${k}"${k === v ? " selected" : ""}>${esc(typeof l === "string" ? l : l.label)}</option>`).join("")}</select>`;
  const row = (m) => { const q = S.mat[m]; return `<div class="un-psrow"><b>${esc(PS.MATS[m])}</b><span class="un-pssw">${PS.swatch(q)}</span>${sel(`data-psp="${m}"`, PS.PATTERNS, q.pat)}<input type="color" data-psc="${m}" value="${esc(q.color)}" title="Colour"${dis}>${q.pat !== "solid" && q.pat !== "none" ? `<label title="Its scale">× <input type="number" step="0.1" min="0.4" max="4" data-pss="${m}" value="${q.scale || 1}"${dis}></label><input type="color" data-psb="${m}" value="${esc(q.bg || "#ffffff")}" title="Background"${dis}>` : ""}</div>`; };
  const wt = (k, l) => `<label class="un-psw">${l} <input type="range" min="0.4" max="2" step="0.05" data-psw="${k}" value="${S.weights[k]}"${dis}><output>${(+S.weights[k]).toFixed(2)}</output></label>`;
  el.innerHTML = `<div class="un-pshead"><b>Plan style</b><small>For every unit and floor plan in this project, the brochure and the exports</small><button type="button" class="ghost st-ib" data-psx aria-label="Close">✕</button></div>
    <label class="un-psrow"><b>Preset</b>${sel("data-pspre", PS.PRESETS, S.preset)}${can ? `<button type="button" class="linkbtn" data-psreset title="Back to the preset as it is">Reset</button>` : ""}</label>
    <div class="un-pssec">Walls by material</div>${Object.keys(PS.MATS).map(row).join("")}
    <div class="un-pssec">Rooms</div><label class="un-psrow"><b>Fills</b>${sel("data-psr", PS.ROOMSETS, S.rooms)}</label>
    <div class="un-pssec">Line weights</div><div class="un-psws">${wt("cut", "Cut walls")}${wt("furn", "Fittings")}${wt("dims", "Dimensions")}</div>
    ${can ? "" : `<p class="muted">View only: ask someone who can edit the project to change it.</p>`}`;
  document.body.appendChild(el);
  el.style.left = Math.max(8, Math.min(innerWidth - el.offsetWidth - 8, r0.left)) + "px"; el.style.top = Math.min(innerHeight - el.offsetHeight - 8, r0.bottom + 4) + "px";
  const set = (fn) => { if (!can) return; const st = C.study(), cur2 = JSON.parse(JSON.stringify(st.unitsStyle || { preset: "working" })); fn(cur2); st.unitsStyle = cur2; C.save(); drawPlan(); const r1 = el.getBoundingClientRect(); styleCard({ left: r1.left, bottom: r1.top - 4 }); };
  el.addEventListener("change", (ev) => {
    const t = ev.target, d = t.dataset;
    if (d.pspre != null) return set((s) => { for (const k of Object.keys(s)) delete s[k]; s.preset = t.value; });
    if (d.psr != null) return set((s) => { s.rooms = t.value; });
    const m = d.psp || d.psc || d.pss || d.psb;
    if (m) return set((s) => { s.mat = s.mat || {}; const q = (s.mat[m] = s.mat[m] || {}); if (d.psp) q.pat = t.value; if (d.psc) q.color = t.value; if (d.psb) q.bg = t.value; if (d.pss) q.scale = Math.max(0.4, Math.min(4, +t.value || 1)); });
    if (d.psw) return set((s) => { s.weights = s.weights || {}; s.weights[d.psw] = +t.value; });
  });
  el.addEventListener("input", (ev) => { const t = ev.target; if (t.dataset.psw && t.nextElementSibling) t.nextElementSibling.textContent = (+t.value).toFixed(2); });
  el.addEventListener("click", (ev) => { if (ev.target.closest("[data-psx]")) closeStyleCard(); if (ev.target.closest("[data-psreset]")) set((s) => { const p = s.preset; for (const k of Object.keys(s)) delete s[k]; s.preset = p; }); });
  const out = (ev) => { if (!el.contains(ev.target) && !ev.target.closest('[data-pt="pview"]') && !ev.target.closest('#ctxmenu')) closeStyleCard(); };
  const key = (ev) => { if (ev.key === "Escape") closeStyleCard(); };
  setTimeout(() => { document.addEventListener("pointerdown", out, true); document.addEventListener("keydown", key, true); }, 0);
  PSCARD = { el, out, key };
}
function closeStyleCard() { if (PSCARD) { PSCARD.el.remove(); document.removeEventListener("pointerdown", PSCARD.out, true); document.removeEventListener("keydown", PSCARD.key, true); PSCARD = null; } }
/* the icon toolbar along the top of the unit plan */
function topBar() {
  const can = C.can(), T = (id, icon, title, key, text) => ({ id, icon, title, key, text, on: TOOL === id });
  const sel = (attr, opts, cur2, ttl) => `<select ${attr} title="${esc(ttl)}" class="pt-sel">${opts.map(([v, l]) => `<option value="${esc(v)}"${v === cur2 ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
  const G = [[T("select", "select", "Select: click a wall, door, window, fitting, balcony or UP; drag a wall (Alt: the whole line)", "V")]];
  if (can) {
    G.push([T("room", "room", "Room: drag a rectangle beside the rooms", "R"), T("poly", "polygon", "Polygon room: click its corners beside the rooms (they snap to the grid and the rooms' corners; Alt: free); the first corner or Enter closes it, Backspace takes the last back", "P"), { html: sel("data-roomk", Object.entries(U.KINDS).map(([k, q]) => [k, q.label]), ROOMK, "The kind of the room you draw") }, T("split-x", "split", "Split │: click a room", "", "│"), T("split-y", "split", "Split ─: click a room", "", "─")]);
    G.push([T("door", "door", "Door: click a wall", "D"), T("window", "window", "Window: click an external wall", "W"), { id: "lib", icon: "library", title: "Doors, windows and openings: drag one onto a wall", on: PT.libraryOpen() }]);
    G.push([{ html: sel("data-xadd", [["", "Balcony / UP …"], ...Object.entries(XADD).map(([k, v]) => [k, v.label])], TOOL.startsWith("x:") ? TOOL.slice(2) : "", "Then click an external wall: it goes outside it") }, { html: `<select data-fixadd data-pick="fix" title="A fitting or furniture: then click a room to place it (Space or R turns it)" class="pt-sel"><option value="">Fitting / furniture …</option>${fixOpts(TOOL.startsWith("fix:") ? TOOL.slice(4) : "")}</select>` }]);
  }
  if (can) G.push([T("move", "pan", "Move (as Revit's MV): select (Shift + click or a box for more), then click a base point and where it goes - both snap; or type the distance and Enter (it goes the way the pointer is; Shift: square)", ""), T("rotate", "rotate", "Rotate (as Revit's RO): select, click the centre, then type 90, 180 or 270 and Enter, or click a point (east is 0°; to the nearest 90°)", ""), T("guide", "line", "Ref line: a reference line through two points (Shift: 0° / 45° / 90°) - everything snaps to it", "G"), T("offset", "align", "Offset: a reference line parallel to an edge (a wall's face, a room, a balcony, a fitting) at the distance you type", ""), { id: "guides", icon: "ortho", title: "Show the reference lines (and snap to them)", on: guidesOnU() }]);
  if (can) G.push([T("udim", "dimension", "Dimension: click two points (they snap to the walls' faces and corners) - it stays on the plan and the brochure; drag its line to move it, click its figure to type (the wall at its second point moves), right-click to delete. Right-click any dimension string to hide it", "K")]);
  G.push([T("measure", "measure", "Measure: click two points (they snap to the walls' faces and corners; two parallel faces give the clear width); Esc clears", "Q")]);
  G.push([{ html: sel("data-alines", [["off", "Area lines: off"], ["saleable", "Saleable line"], ["gfa", "GFA line"], ["both", "Saleable + GFA"]], ALINES(), "The saleable and GFA lines") }, { html: sel("data-dims", [["chains", "Dims: inside rooms"], ["centre", "Dims: wall centres"], ["overall", "Dims: overall"], ["off", "Dims: off"]], DIMS(), "Dimensions: each room's clear size inside its walls (and the walls), or to the walls' centre lines") }, { html: sel("data-ulang", [["both", "名 Names: 中 / EN"], ["en", "Names: English"], ["zh", "名稱：中文"]], LANG(), "The room names: bilingual, English or Chinese") }, { html: sel("data-ulen", [["mm", "Units: mm"], ["cm", "Units: cm"], ["m", "Units: m"]], LEN(), "The lengths on the plan and in the panel: millimetres, centimetres or metres") }]);
  if (can) G.push([{ id: "refurn", icon: "fixture", title: "Re-arrange the furniture: each piece against a wall of its room, clear of the doors' swings and the 600 mm in front of them, a 600 mm way kept to every door and bed. The fittings (bath, WC, basin, counter) stay; a piece you placed by hand and marked “keep” stays. Shift + click: only the selected room" }]);
  if (can) G.push([{ id: "undo", icon: "undo", title: "Undo", key: "Ctrl+Z" }, { id: "redo", icon: "redo", title: "Redo", key: "Ctrl+Y" }]);
  G.push([{ id: "pview", icon: "palette", title: "Presentation: the plan style (the walls' hatches by material, the rooms' fills, the line weights) and the presentation view (no editing marks, a scale bar and north point)", on: PRES },
    { id: "brochure", icon: "pdf", title: "Print and export: the brochure (one A4 a unit), the plan as SVG or PNG, the unit schedule (Excel)" }]);
  return PT.toolbar(G, null, "units");
}

/* ---------- the brochure: each unit's plan as on the sales brochures (A4, its furniture and dimensions, the areas) */
function brochure(which) {
  const st = store(); if (!st.list.length) return toast("No unit to print", true);
  const host = $("#st-uplan"), keep = { sel: st.sel, SEL, TOOL, SELR, style: host.getAttribute("style") || "", z: JSON.stringify(ZM) };
  const pages = [];
  try {
    host.setAttribute("style", keep.style + ";width:1000px;height:1100px;position:fixed;left:-5000px;top:0");
    SEL = null; SELR = null; SELW = []; TOOL = "select"; keep.pres = PRES; PRES = true; BRO = true;
    (which || [st.sel]).forEach((i) => {
      const u = st.list[i]; if (!u) return;
      st.sel = i; ZFOR = null; drawPlan();
      const svg = host.querySelector("svg"); if (!svg) return;
      const c = cleanNode(svg);
      c.setAttribute("viewBox", `0 0 ${svg.clientWidth || 1000} ${svg.clientHeight || 1100}`); c.removeAttribute("width"); c.removeAttribute("height");
      const f = U.figures(ensure(u)), ft = (m) => Math.round(m * U.M2_FT2);
      const row = (l, m) => (m > 0 ? `<tr><td>${esc(l)}</td><td>${m.toFixed(3)} m²</td><td>${ft(m).toLocaleString("en-GB")} ft²</td></tr>` : "");
      pages.push(`<section class="pg"><header><h1>${esc(u.name || "Unit")}</h1><span>${esc(C.study().name || "")}</span></header>
        <div class="tb"><div><small>Saleable area</small><b>${f.saleableFt.toLocaleString("en-GB")} ft²</b><span>${f.saleable.toFixed(3)} m²</span></div><div><small>Type</small><b>${esc(["Studio", "1 bedroom", "2 bedrooms", "3 bedrooms"][Math.min(3, (u.rooms || []).filter((q) => q.kind === "BR" || q.kind === "MBR").length)] || "")}</b></div><div><small>Plan</small><b>Not to scale</b><span>scale bar on the plan</span></div></div><div class="plan">${c.outerHTML}</div>
        <table><tbody>${row("Saleable area", f.saleable)}${row("Balcony", f.bal)}${row("Utility platform", f.up)}${row("Air-conditioning plant platform", f.acp)}</tbody></table>
        <footer><svg width="34" height="44" viewBox="0 0 34 44"><path d="M17 2 L28 40 L17 32 L6 40 Z" fill="#222"/><text x="17" y="44" text-anchor="middle" font-size="9">N</text></svg><small>The saleable area as defined in the Residential Properties (First-hand Sales) Ordinance (Cap. 621): the unit's floor area to the outside of its external walls and the middle of the walls it shares; balcony, utility platform and A/C platform listed apart. For a scheme study, not for sale.</small></footer></section>`);
    });
  } finally {
    PRES = keep.pres; BRO = false; host.setAttribute("style", keep.style); st.sel = keep.sel; SEL = keep.SEL; TOOL = keep.TOOL; SELR = keep.SELR; ZFOR = keep.sel; try { Object.assign(ZM, JSON.parse(keep.z)); } catch (e) {} drawPlan();
  }
  const w = window.open("", "_blank"); if (!w) return toast("Allow pop-ups to print the brochure", true);
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Unit plans</title><style>
    @page { size: A4; margin: 12mm; } body { font: 12px/1.4 system-ui, sans-serif; color: #222; margin: 0; }
    .pg { page-break-after: always; display: flex; flex-direction: column; height: 270mm; } .pg:last-child { page-break-after: auto; }
    header { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1.5px solid #222; margin-bottom: 3mm; } h1 { font-size: 20px; margin: 0 0 2mm; }
    .tb { display: flex; gap: 10mm; margin-bottom: 4mm; } .tb div { display: flex; flex-direction: column; } .tb small { font-size: 9px; color: #777; text-transform: uppercase; letter-spacing: .05em; } .tb b { font-size: 15px; } .tb span { font-size: 10px; color: #555; }
    .plan { flex: 1; min-height: 0; } .plan svg { width: 100%; height: 100%; }
    table { border-collapse: collapse; margin: 4mm 0; } td { padding: 2px 14px 2px 0; } td:nth-child(2), td:nth-child(3) { text-align: right; font-variant-numeric: tabular-nums; }
    footer { display: flex; gap: 12px; align-items: flex-end; color: #555; } footer small { font-size: 9px; }
    @media screen { body { background: #e8eaed; } .pg { background: #fff; width: 186mm; margin: 10mm auto; padding: 12mm; box-shadow: 0 2px 10px rgba(0,0,0,.15); } }
  </style></head><body>${pages.join("")}<script>setTimeout(() => window.print(), 400);<\/script></body></html>`);
  w.document.close();
}
/* the furniture placed again, clear of the doors with a way through (furnplace.js) */
function refurnish(room) {
  const u = cur(); if (!u || !C.can()) return;
  const r = FP.placeFurniture(ensure(u), room ? { room } : {});
  u.fixtures = r.fixtures;
  changed();
  const lc = FP.routeChecks(u).length + U.layoutChecks(u).filter((c) => c.k === "door").length;
  toast(r.left.length ? `Furniture re-arranged; ${r.left.length} piece${r.left.length > 1 ? "s" : ""} found no better place (left where ${r.left.length > 1 ? "they were" : "it was"}): ${[...new Set(r.left.map((q) => FIXK[q.kind] || q.kind))].join(", ")}` : lc ? `Furniture re-arranged; ${lc} check${lc > 1 ? "s" : ""} still to look at (the fittings or the doors themselves)` : "Furniture re-arranged: clear of the doors, a way through to every room");
}
/* the unit schedule: every unit in 3 · Units with its areas (Excel) */
async function unitsXlsx() {
  const st = store(); if (!st.list.length) return toast("No unit", true);
  const r3 = (v) => Math.round((Number(v) || 0) * 1000) / 1000;
  const rows = st.list.map((u) => { const f = U.figures(ensure(u)); return [u.name || "Unit", r3(f.saleable), f.saleableFt, r3(f.gfa), r3(f.bal), r3(f.up), r3(f.acp), r3(f.balEx + f.upEx + f.acpCapEx), f.efficiency != null ? r3(f.efficiency * 100) : ""]; });
  const sheets = [{ name: "Units", title: "Unit schedule", note: "Saleable to Cap. 621; GFA and exemptions as in 3 · Units", head: ["Unit", "Saleable m2", "Saleable ft2", "GFA m2", "Balcony m2", "UP m2", "A/C m2", "Exempt m2", "Internal ÷ GFA %"], widths: [36, 12, 12, 12, 12, 10, 10, 12, 14], rows }];
  try {
    const res = await fetch("/api/gbp/xlsx", { method: "POST", headers: headers(true), body: JSON.stringify({ name: "Unit schedule", sheets }) });
    if (!res.ok) { let m = "HTTP " + res.status; try { m = (await res.json()).detail || m; } catch (e) {} throw new Error(m); }
    const blob = await res.blob(), a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "Unit schedule.xlsx"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast("Saved the unit schedule (Excel)");
  } catch (e) { toast("No Excel: " + e.message, true); }
}

/* the results on the right: the saleable area large, GFA / concessions / usable, the parts by area, the warnings, how
   the areas are measured */
/* the layout checks (doors, getting in, the bath, the kitchen, the fittings): an amber card each, Show picks what it is about */
let LASTLC = [];
function lcHtml(u) {
  LASTLC = U.layoutChecks(u).concat(FP.routeChecks(u));
  if (!LASTLC.length) return `<section class="un-okcard" title="Doors and their swings, getting into every room, the bathroom's fittings and clear spaces, the kitchen counter, fittings overlapping or across walls">✓ Layout: doors, rooms, bath and kitchen usable</section>`;
  const KL = { door: "Door", access: "Getting in", bath: "Bathroom", kitchen: "Kitchen", fit: "Fitting", route: "Way through" };
  return `<div class="un-lchead">Layout · ${LASTLC.length} to look at</div>` + LASTLC.map((c, i) => `<section class="un-warncard un-lc"><b>▲</b><span><small>${KL[c.k] || ""}</small>${esc(c.msg)}</span>${c.ref ? `<button type="button" class="linkbtn" data-lcshow="${i}">Show</button>` : ""}</section>`).join("")
    + (C.can() && LASTLC.some((c) => c.k === "route" || c.k === "door") ? `<button type="button" class="un-add" data-refurn="1" title="Each piece of furniture against a wall of its room, clear of the doors' swings and the 600 mm in front of them, keeping a 600 mm way to every door and bed (the fittings stay)">⟲ Re-arrange the furniture</button>` : "");
}
function lcShow(i) {
  const c = LASTLC[i]; if (!c || !c.ref) return;
  if (c.ref.t === "room") { SEL = null; SELR = c.ref.id; render(); }
  else { SEL = { t: c.ref.t, i: c.ref.i }; SELR = null; drawPlan(); }
  const el = c.ref.t === "door" ? document.querySelector(`#st-uplan [data-di="${c.ref.i}"]`) : c.ref.t === "fix" ? document.querySelector(`#st-uplan .un-fix[data-fi="${c.ref.i}"]`) : null;
  if (el) { el.classList.add("un-flash"); setTimeout(() => el.classList.remove("un-flash"), 1600); }
}
function areasHtml(u, f) {
  const conc = f.balEx + f.upEx + f.acpFree + f.acpCapEx + f.cwEx + f.pcEx, within = f.enclosed;
  const rows = [["Within the line", within, within, Math.max(0, f.gfaIn), "#ebcb86"], ["Balcony", f.bal, f.bal, f.bal - f.balEx, "#8fbf8f"], ["Utility platform", f.up, f.up, f.up - f.upEx, "#8faedc"], ["A/C platform", f.acp, null, null, "#b5b1aa"]].filter((r) => r[1] > 1e-6 || r[0] === "Within the line");
  const tot = rows.reduce((a, r) => a + r[1], 0) || 1, sum = (k) => rows.reduce((a, r) => a + (r[k] || 0), 0);
  const c = (v) => (v == null ? "—" : f3(v));
  return `<section class="st-card un-areas">
      <div class="un-sa"><small>Saleable area</small><div><b>${f.saleableFt}</b> <i>ft²</i><span>${f3(f.saleable)} m²</span></div><small class="muted">Includes ${f.up ? `UP ${f3(f.up)} m²` : "no UP"} · balcony ${f3(f.bal)} m²</small></div>
      <div class="un-kpis"><div><small>Unit GFA</small><b>${f3(f.gfa)}</b><span>m²</span></div><div><small>Concessions</small><b>${f3(conc)}</b><span>${f.capped ? `${f3(f.capped)} under the 10% cap` : "under the 10% cap"}</span></div><div><small>Usable</small><b>${f1(f.internal)}</b><span>${f.efficiency ? Math.round(f.efficiency * 100) + "% of GFA" : "m²"}</span></div></div>
      <div class="un-bar2" title="The parts by area">${rows.map((r) => `<i style="width:${(r[1] / tot * 100).toFixed(1)}%;background:${r[4]}" title="${esc(r[0])} ${f3(r[1])} m²"></i>`).join("")}</div>
      <table class="un-parts-t"><thead><tr><th>Part</th><th>m²</th><th>Saleable</th><th>GFA</th></tr></thead><tbody>
        ${rows.map((r) => `<tr><td><i class="sw" style="background:${r[4]}"></i>${esc(r[0])}</td><td>${f3(r[1])}</td><td>${c(r[2])}</td><td>${c(r[3])}</td></tr>`).join("")}
        <tr class="tot"><td>Total</td><td>${f3(sum(1))}</td><td>${f3(sum(2))}</td><td>${f3(f.gfa)}</td></tr></tbody></table>
    </section>
    ${f.warn.map((w) => `<section class="un-warncard"><b>▲</b><span>${esc(w)}</span></section>`).join("") || `<section class="un-okcard">✓ No warnings</section>`}
    ${lcHtml(u)}
    <section class="st-card un-how"><details><summary>How the areas are measured</summary>
      <p><b>Saleable area</b> (First-hand Sales Ordinance s.8): to the outside of external walls and the middle of party walls, partitions included; balcony and utility platform added; A/C platform, pipe duct and features not.</p>
      <p><b>Concessions</b>: balcony ${esc(U.RULES.bal.src)}; utility platform ${esc(U.RULES.up.src)}; A/C platform ${esc(U.RULES.acp.src)}.</p>
      <p><b>Façades</b>: curtain wall ${esc(U.FACADES.cw.src)}; precast ${esc(U.FACADES.pc.src)}.</p></details></section>`;
}
/* the walls as built (their rects, lines and offsets): for the plan and for the panel's clear sizes */
function wallRects(u, f) {
  const wall = +(u.wall ?? 0.15), pt = +(u.part ?? 0.075), party = +(u.party ?? 0.15);
  const tOf = (e) => (e.t != null ? e.t : e.kind === "ext" ? (U.FACADES[e.facade] && U.FACADES[e.facade].t != null ? U.FACADES[e.facade].t : wall) : e.kind === "party" ? party : pt);
  const OPS = [];
  for (const w of u.windows || []) { const r = u.rooms.find((q) => q.id === w.room); if (r) { const [a, b] = U.openSeg(r, w, 1); OPS.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] }); } }
  for (const d of u.doors || []) { const r = u.rooms.find((q) => q.id === d.room); if (r) { const [a, b] = U.openSeg(r, d, 0.8); OPS.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] }); } }
  return (U.hasPoly(u) ? polyWallGeom : wallGeom)(u, f.edges, { tOf, isOpen: (e) => U.isOpen(u, e), solid: (e) => U.solidPart(u, e), openings: OPS });
}
/* a figure typed: the wall line moves by D (to the mm), the rooms on it with it (as a drag); refused when a room would be
   under 0.5 m inside its walls */
function typedMove(u, axis, at, D, seed) {
  if (Math.abs(D) < 2.5e-4) return false;
  let v;
  if (U.hasPoly(u)) {
    // the seed room's edge on that line, moved out (or in) along its normal
    const r = u.rooms.find((q) => (seed || []).includes(q.id)); if (!r) return false;
    const P = U.ptsOf(r); let hit = null;
    for (let i = 0; i < P.length; i++) { const E = U.edgeOf(r, i); if (axis === "x" ? Math.abs(E.p[0] - at) < 0.01 && Math.abs(E.q[0] - at) < 0.01 : Math.abs(E.p[1] - at) < 0.01 && Math.abs(E.q[1] - at) < 0.01) { hit = { i, sg: axis === "x" ? E.nrm[0] : E.nrm[1] }; break; } }
    if (!hit) return false;
    v = U.moveEdge(u, r.id, hit.i, D * hit.sg, true);
    if (v === u) return false;
  } else { v = U.moveWall(u, axis, at, D, seed, null, null, true); if (v === u) v = U.moveLine(u, axis, at, D, null, null, seed, true); }
  const cl = clearAll(v);
  if (cl.boxes.some((c) => c.x1 - c.x0 < 0.5 - 1e-6 || c.y1 - c.y0 < 0.5 - 1e-6)) { toast("A room is 0.5 m inside its walls at least", true); return false; }
  const st0 = store(); st0.list[st0.sel] = v; changed(); return true;
}
/* a number typed over a dimension on the plan (Enter: apply, Esc or away: cancel) */
function dimInput(el, value, apply) {
  const host = $("#st-uplan"), hb = host.getBoundingClientRect(), b = el.getBoundingClientRect();
  const old = host.querySelector(".un-dimin"); if (old) old.remove();
  const inp = document.createElement("input");
  inp.type = "number"; inp.step = stepL(); inp.className = "un-dimin"; inp.value = value; inp.title = "In " + uL();
  inp.style.left = (b.left + b.width / 2 - hb.left - 36) + "px"; inp.style.top = (b.top + b.height / 2 - hb.top - 12) + "px";
  host.appendChild(inp); inp.focus(); inp.select();
  let done = false;
  const close = () => { if (done) return; done = true; inp.remove(); };
  inp.addEventListener("keydown", (ev) => {
    ev.stopPropagation();
    if (ev.key === "Escape") { ev.preventDefault(); close(); }
    else if (ev.key === "Enter") { ev.preventDefault(); const x = pL(inp.value); close(); if (isFinite(x)) apply(Math.round(x * 2000) / 2000); }
  });
  inp.addEventListener("blur", close);
  inp.addEventListener("pointerdown", (ev) => ev.stopPropagation());
}
/* a dimension clicked: a temporary one of the selected wall ("b" the room before it, "a" after) or a chain's room piece */
function onDimClick(el) {
  const u0 = cur(); if (!u0 || !C.can()) return;
  if (el.dataset.ud != null) {
    // a dimension of the user's: the wall at its second point moves (its rooms only), the dimension with it
    const i = +el.dataset.ud, d = (u0.dimsUser || [])[i]; if (!d) return;
    const G = udGeom(d), now = RP(G.len), uu = ensure(u0), f = U.figures(uu);
    const h = G.h, sg = h ? Math.sign(d.b[0] - d.a[0]) || 1 : Math.sign(d.b[1] - d.a[1]) || 1;
    const e = f.edges.find((q) => !U.isOpen(uu, q) && !q.angled && (h ? q.x1 === q.x2 && Math.abs(q.x1 - d.b[0]) <= U.tOfU(uu, q) / 2 + 0.011 && Math.min(q.y1, q.y2) - 0.01 <= d.b[1] && Math.max(q.y1, q.y2) + 0.01 >= d.b[1]
      : q.y1 === q.y2 && Math.abs(q.y1 - d.b[1]) <= U.tOfU(uu, q) / 2 + 0.011 && Math.min(q.x1, q.x2) - 0.01 <= d.b[0] && Math.max(q.x1, q.x2) + 0.01 >= d.b[0]));
    dimInput(el, iL(now), (x) => {
      const D = (x - now) * sg;
      if (!e) { toast("No wall at this dimension's second point to move", true); return; }
      const ok = typedMove(uu, h ? "x" : "y", h ? e.x1 : e.y1, D, [e.a, e.b].filter(Boolean));
      if (ok) { const v = cur(), dd = v && (v.dimsUser || [])[i]; if (dd) { dd.b[h ? 0 : 1] = RP(dd.b[h ? 0 : 1] + D); changed(); } }
    });
    return;
  }
  if (el.dataset.pe) {
    const [rid, k] = el.dataset.pe.split(":"), r = u0.rooms.find((q) => q.id === rid); if (!r) return;
    const E = U.edgeOf(r, +k);
    dimInput(el, iL(E.len), (x) => { if (!(x > 0.2)) return toast("An edge is 0.2 m at least", true); const v = U.setEdgeLen(u0, rid, +k, x); if (v === u0) return toast("That would fold the room", true); const st0 = store(); st0.list[st0.sel] = v; changed(); });
    return;
  }
  const u = ensure(u0), f = U.figures(u), rects = wallRects(u, f).rects;
  if (el.dataset.td) {
    const [side, rid] = el.dataset.td.split(":"), e = SEL && SEL.t === "wall" && f.edges.find((q) => q.key === SEL.key), r = u.rooms.find((q) => q.id === rid);
    if (!e || !r) return;
    const v = e.x1 === e.x2, c = clearBox(r, rects), now = v ? RP(c.x1) - RP(c.x0) : RP(c.y1) - RP(c.y0);
    dimInput(el, iL(now), (x) => { const D = x - now; typedMove(u, v ? "x" : "y", v ? e.x1 : e.y1, side === "b" ? D : -D, [e.a, e.b].filter(Boolean)); });
    return;
  }
  if (el.dataset.cd && /^z\d+:/.test(el.dataset.cd)) {
    // a zone's own width / depth (an open kitchen): its far edge moves, the walls do not
    const [zs, k] = el.dataset.cd.split(":"), zi = +zs.slice(1), z = (u0.zones || [])[zi]; if (!z) return;
    const shown = pL(el.textContent) || RP(k === "w" ? z.w : z.h), kk = k === "w" ? "w" : "h";
    dimInput(el, iL(shown), (x) => { const v = Math.round((+z[kk] + x - shown) * 1000) / 1000; if (!(v > 0.3)) return toast("A zone is 0.3 m at least", true); z[kk] = v; changed(); });
    return;
  }
  if (el.dataset.cd) {
    const [rid, k] = el.dataset.cd.split(":"), r = u.rooms.find((q) => q.id === rid); if (!r) return;
    const c = clearBox(r, rects), now = k === "w" ? RP(c.x1) - RP(c.x0) : RP(c.y1) - RP(c.y0);
    // on the unit's outline: the whole straight wall (the façade stays straight); inside: that piece of partition
    const at = k === "w" ? r.x + r.w : r.y + r.h, outer = Math.abs(at - (k === "w" ? f.box[2] : f.box[3])) < 0.01;
    dimInput(el, iL(now), (x) => typedMove(u, k === "w" ? "x" : "y", at, x - now, outer ? null : [r.id]));
  }
}
/* each room's clear box, and the unit's inside corner (the least clear x and y): what the panel shows */
function clearAll(u) {
  const f = U.figures(u), rects = wallRects(u, f).rects, boxes = u.rooms.map((r) => clearBox(r, rects));
  return { boxes, x0: Math.min(...boxes.map((b) => b.x0)), y0: Math.min(...boxes.map((b) => b.y0)) };
}
/* a room inside its walls (as built, the walls' rects): its clear box {x0, y0, x1, y1}; a side with no wall (open) stays
   on its line. Probed at a quarter, the middle and three quarters along each side (a door cuts the wall at one) */
let GEOR = [];
function clearBox(r, rects) {
  const e = 1e-6, fr = [0.25, 0.5, 0.75], R = rects || [];
  let x0 = r.x, y0 = r.y, x1 = r.x + r.w, y1 = r.y + r.h;
  for (const k of fr) {
    const px = r.x + r.w * k, py = r.y + r.h * k;
    for (const q of R) {
      if (q.x0 <= px + e && q.x1 >= px - e) {
        if (q.y0 <= r.y + e && q.y1 >= r.y - e && q.y1 < r.y + r.h / 2) y0 = Math.max(y0, q.y1);
        if (q.y0 <= r.y + r.h + e && q.y1 >= r.y + r.h - e && q.y0 > r.y + r.h / 2) y1 = Math.min(y1, q.y0);
      }
      if (q.y0 <= py + e && q.y1 >= py - e) {
        if (q.x0 <= r.x + e && q.x1 >= r.x - e && q.x1 < r.x + r.w / 2) x0 = Math.max(x0, q.x1);
        if (q.x0 <= r.x + r.w + e && q.x1 >= r.x + r.w - e && q.x0 > r.x + r.w / 2) x1 = Math.min(x1, q.x0);
      }
    }
  }
  // a side no probe found a wall on (a door across most of it): the wall pieces anywhere along it, away from its corners
  const m = 0.2, along = (a0, a1, b0, b1) => Math.min(a1, b1) - Math.max(a0, b0) > 0.01;
  if (y0 === r.y) for (const q of R) if (along(q.x0, q.x1, r.x + m, r.x + r.w - m) && q.y0 <= r.y + e && q.y1 >= r.y - e && q.y1 < r.y + r.h / 2) y0 = Math.max(y0, q.y1);
  if (y1 === r.y + r.h) for (const q of R) if (along(q.x0, q.x1, r.x + m, r.x + r.w - m) && q.y0 <= r.y + r.h + e && q.y1 >= r.y + r.h - e && q.y0 > r.y + r.h / 2) y1 = Math.min(y1, q.y0);
  if (x0 === r.x) for (const q of R) if (along(q.y0, q.y1, r.y + m, r.y + r.h - m) && q.x0 <= r.x + e && q.x1 >= r.x - e && q.x1 < r.x + r.w / 2) x0 = Math.max(x0, q.x1);
  if (x1 === r.x + r.w) for (const q of R) if (along(q.y0, q.y1, r.y + m, r.y + r.h - m) && q.x0 <= r.x + r.w + e && q.x1 >= r.x + r.w - e && q.x0 > r.x + r.w / 2) x1 = Math.min(x1, q.x0);
  // still open (no wall on it: open to the next room): to the far face of the wall that carries its line on beyond the
  // room (the kitchen open to the living room ends where the living room starts, under the bath's partition)
  const carry = (line, horiz, lo, hi) => {
    let best = null;
    for (const q of R) {
      const th = horiz ? q.y1 - q.y0 : q.x1 - q.x0, a0 = horiz ? q.x0 : q.y0, a1 = horiz ? q.x1 : q.y1, b0 = horiz ? q.y0 : q.x0, b1 = horiz ? q.y1 : q.x1;
      // a wall that ends in the room's corner (by up to half a wall) still carries the line on; one across the room does not
      if (th > 0.4 || b0 > line + e || b1 < line - e || Math.min(a1, hi) - Math.max(a0, lo) > 0.2) continue;
      const d = Math.max(0, a1 <= (lo + hi) / 2 ? lo - a1 : a0 - hi);
      if (d <= 0.6 && (!best || d < best.d)) best = { d, b0, b1 };
    }
    return best;
  };
  if (y0 === r.y) { const c = carry(r.y, true, r.x, r.x + r.w); if (c) y0 = c.b0; }
  if (y1 === r.y + r.h) { const c = carry(r.y + r.h, true, r.x, r.x + r.w); if (c) y1 = c.b1; }
  if (x0 === r.x) { const c = carry(r.x, false, r.y, r.y + r.h); if (c) x0 = c.b0; }
  if (x1 === r.x + r.w) { const c = carry(r.x + r.w, false, r.y, r.y + r.h); if (c) x1 = c.b1; }
  return { x0, y0, x1, y1 };
}
/* a unit with polygon rooms: each side of the outline at the walls' outer faces gets an aligned dimension outside it;
   the selected room's edges (wall centre to centre) inside, each to click and type (its far corner moves along it) */
function polyDims(u, f, sx, sy) {
  let g = "";
  const DO = Math.max(14, Math.min(26, SC * 0.45)), dfs = Math.max(8, Math.min(10, SC * 0.22));
  const CH = (window.__unChains = []);
  const al = (A, B, off, txt, attr, col = "#333") => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L * SC < 18) return "";
    const nx = -(B[1] - A[1]) / L, ny = (B[0] - A[0]) / L;           // left of A -> B, in plan (y down: outward for the ring's order)
    const a = [sx(A[0]) + nx * off, sy(A[1]) + ny * off], b = [sx(B[0]) + nx * off, sy(B[1]) + ny * off], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
    const tk = (P) => `<line x1="${P[0] - 4}" y1="${P[1] + 4}" x2="${P[0] + 4}" y2="${P[1] - 4}" stroke="${col}" />`;
    return `<g pointer-events="none"><line x1="${sx(A[0])}" y1="${sy(A[1])}" x2="${a[0]}" y2="${a[1]}" stroke="#999" stroke-width="0.4" /><line x1="${sx(B[0])}" y1="${sy(B[1])}" x2="${b[0]}" y2="${b[1]}" stroke="#999" stroke-width="0.4" />`
      + `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${col}" stroke-width="0.8" />${tk(a)}${tk(b)}</g>`
      + `<text x="${m[0]}" y="${m[1] - 3}" text-anchor="middle" font-size="${dfs}" fill="${col}" transform="rotate(${ang.toFixed(3)} ${m[0]} ${m[1]})"${attr || ""}>${txt}</text>`;
  };
  // the outline at the walls' outer faces (the saleable line, which is that for external walls)
  for (const ring of f.ringS.rings) {
    const s2 = U.polyArea(ring) > 0 ? -1 : 1;    // the ring's order: put the dimension outside it
    const figs = [];
    ring.forEach((A, k) => { const B = ring[(k + 1) % ring.length], L = Math.hypot(B[0] - A[0], B[1] - A[1]); figs.push(fL(L)); g += al(A, B, s2 * DO, fL(L)); });
    CH.push({ dir: "ring", figs });
  }
  // the selected polygon room: its edges, inside it
  const r = SELR && u.rooms.find((q) => q.id === SELR);
  if (r && U.isPoly(r)) {
    const P = U.ptsOf(r);
    P.forEach((A, k) => { const B = P[(k + 1) % P.length]; g += al(A, B, DO * 0.55, fL(Math.hypot(B[0] - A[0], B[1] - A[1])), ` data-pe="${esc(r.id)}:${k}" class="un-cd"`, "#1f6feb"); });
  }
  return g;
}
/* the dimension chains: a tick at every wall line along each side, the room spans between, the overall outside */
function dims(u, f, sx, sy) {
  const mode = DIMS(); if (mode === "off") return "";
  if (U.hasPoly(u)) return polyDims(u, f, sx, sy);
  const [x0, y0, x1, y1] = f.box, R = u.rooms, e = 0.01;
  const ex = U.expandBays(u.extras || []);
  const ox0 = Math.min(x0, ...ex.map((q) => q.x)), ox1 = Math.max(x1, ...ex.map((q) => q.x + q.w)), oy0 = Math.min(y0, ...ex.map((q) => q.y)), oy1 = Math.max(y1, ...ex.map((q) => q.y + q.h));
  let g = "";
  const DO = Math.max(14, Math.min(26, SC * 0.45)), dfs = Math.max(8, Math.min(10, SC * 0.22));
  const tick = (X, Y, v) => (v ? `<line x1="${X - 4}" y1="${Y + 4}" x2="${X + 4}" y2="${Y - 4}" stroke="#333" />` : `<line x1="${X - 4}" y1="${Y + 4}" x2="${X + 4}" y2="${Y - 4}" stroke="#333" />`);
  // the ticks at the faces' places to the mm: each piece is the difference of two of them, so the pieces add up to the overall
  const uniq = (vals) => { const v = vals.filter((q) => isFinite(q)).map(RP).sort((a, b) => a - b), out = []; for (const q of v) if (!out.length || q - out[out.length - 1] > 5e-4) out.push(q); return out; };
  // a piece that is a room's clear width / depth (pieces: [{a, b, cd}]) is clickable: type a figure to move its wall
  const cdOf = (pieces, a, b) => { const p = (pieces || []).find((q) => Math.abs(RP(q.a) - a) < 6e-4 && Math.abs(RP(q.b) - b) < 6e-4); return p ? ` data-cd="${esc(p.cd)}" class="un-cd"` : ""; };
  const tw = (t) => t.length * dfs * 0.6 + 4;
  // a piece too narrow for its figure: the figure outside the chain (away from the plan), near and far by turns, with a short leader
  const CH = (window.__unChains = []);   // for the tests: each chain's figures
  const HIDE = new Set(u.dimsHide || []);
  const chainH = (vals, Y, pieces, out = -1, key) => {
    const v = uniq(vals); if (v.length < 2) return;
    if (key && HIDE.has(key)) return;
    const g0 = g.length;
    CH.push({ dir: "h", Y, figs: v.slice(1).map((q, i) => fL(q - v[i])) });
    g += `<line x1="${sx(v[0])}" y1="${Y}" x2="${sx(v[v.length - 1])}" y2="${Y}" stroke="#333" stroke-width="0.8" />`;
    let k = 0;
    v.forEach((q, i) => {
      g += tick(sx(q), Y, true); if (!i) return;
      const t = fL(q - v[i - 1]), X = (sx(q) + sx(v[i - 1])) / 2, fits = (q - v[i - 1]) * SC > tw(t);
      if (fits) { g += `<text x="${X}" y="${Y - 3}" text-anchor="middle" font-size="${dfs}"${cdOf(pieces, v[i - 1], q)}>${t}</text>`; return; }
      const dy = out * (dfs + 3) * (k++ % 2 ? 1.9 : 1), ty = Y + dy + (dy > 0 ? dfs * 0.8 : -2);
      g += `<line x1="${X}" y1="${Y}" x2="${X}" y2="${Y + dy * 0.6}" stroke="#666" stroke-width="0.5" /><text x="${X}" y="${ty}" text-anchor="middle" font-size="${dfs * 0.9}" fill="#444"${cdOf(pieces, v[i - 1], q)}>${t}</text>`;
    });
    if (key) g = g.slice(0, g0) + `<g data-dk="${key}"><rect x="${sx(v[0])}" y="${Y - 6}" width="${sx(v[v.length - 1]) - sx(v[0])}" height="12" fill="transparent" data-dk="${key}" />` + g.slice(g0) + `</g>`;
  };
  const chainV = (vals, X, pieces, out = -1, key) => {
    const v = uniq(vals); if (v.length < 2) return;
    if (key && HIDE.has(key)) return;
    const g0 = g.length;
    CH.push({ dir: "v", X, figs: v.slice(1).map((q, i) => fL(q - v[i])) });
    g += `<line x1="${X}" y1="${sy(v[0])}" x2="${X}" y2="${sy(v[v.length - 1])}" stroke="#333" stroke-width="0.8" />`;
    let k = 0;
    v.forEach((q, i) => {
      g += tick(X, sy(q), false); if (!i) return;
      const t = fL(q - v[i - 1]), Y = (sy(q) + sy(v[i - 1])) / 2, fits = (q - v[i - 1]) * SC > tw(t);
      if (fits) { g += `<text x="${X - 4}" y="${Y}" text-anchor="middle" font-size="${dfs}" transform="rotate(-90 ${X - 4} ${Y})"${cdOf(pieces, v[i - 1], q)}>${t}</text>`; return; }
      const dx = out * (dfs + 3) * (k++ % 2 ? 1.9 : 1), tx = X + dx + (dx > 0 ? dfs * 0.8 : -2);
      g += `<line x1="${X}" y1="${Y}" x2="${X + dx * 0.6}" y2="${Y}" stroke="#666" stroke-width="0.5" /><text x="${tx}" y="${Y}" text-anchor="middle" font-size="${dfs * 0.9}" fill="#444" transform="rotate(-90 ${tx} ${Y})"${cdOf(pieces, v[i - 1], q)}>${t}</text>`;
    });
    if (key) g = g.slice(0, g0) + `<g data-dk="${key}"><rect x="${X - 6}" y="${sy(v[0])}" width="12" height="${sy(v[v.length - 1]) - sy(v[0])}" fill="transparent" data-dk="${key}" />` + g.slice(g0) + `</g>`;
  };
  const top = sy(oy0) - DO, bot = sy(oy1) + DO, lef = sx(ox0) - DO, rig = sx(ox1) + DO;
  // the walls' outer faces (the overall), from the walls as built
  const WR = GEOR || [], ofx0 = Math.min(x0, ...WR.map((q) => q.x0)), ofx1 = Math.max(x1, ...WR.map((q) => q.x1)), ofy0 = Math.min(y0, ...WR.map((q) => q.y0)), ofy1 = Math.max(y1, ...WR.map((q) => q.y1));
  if (mode === "chains") {
    // inside each room (its clear width) and the walls between, to the outer faces: as the sales brochures
    const C = (r) => clearBox(r, WR);
    // a space's pieces (an L-shaped living room, its foyer) side by side: one clear width, inner face to inner face, not
    // ticked where its pieces meet (no wall there); a kitchen / zone drawn in it gets its own ticks
    const side = (rs, k, edge) => {
      const raw = rs.map((r) => { const c = C(r); return k === "w" ? { a: c.x0, b: c.x1, cd: r.id + ":w", sp: U.spaceOf(r) } : { a: c.y0, b: c.y1, cd: r.id + ":h", sp: U.spaceOf(r) }; }).sort((p, q) => p.a - q.a);
      const ps = [];
      for (const p of raw) { const l = ps[ps.length - 1]; if (l && l.sp === p.sp && p.a <= l.b + 0.02) { l.b = Math.max(l.b, p.b); l.cd = l.joined ? l.cd : l.cd; l.joined = true; } else ps.push(Object.assign({}, p)); }
      for (const p of ps) if (p.joined) delete p.cd;
      // the zones (an open kitchen) on this side: their own extent, clear of the walls
      (u.zones || []).forEach((z, zi) => {
        const zx0 = +z.x, zx1 = +z.x + +z.w, zy0 = +z.y, zy1 = +z.y + +z.h;
        const onSide = edge === "t" ? Math.abs(zy0 - y0) < 0.05 : edge === "b" ? Math.abs(zy1 - y1) < 0.05 : edge === "l" ? Math.abs(zx0 - x0) < 0.05 : Math.abs(zx1 - x1) < 0.05;
        if (!onSide) return;
        let a = k === "w" ? zx0 : zy0, b = k === "w" ? zx1 : zy1;
        const host = ps.find((p) => Math.min(p.b, b) - Math.max(p.a, a) > 0.05); if (!host) return;
        a = Math.max(a, host.a); b = Math.min(b, host.b);
        if (b - a > 0.05) ps.push({ a, b, cd: "z" + zi + ":" + k, zone: true });
      });
      return { vals: ps.flatMap((p) => [p.a, p.b]), ps };
    };
    const T = side(R.filter((r) => Math.abs(r.y - y0) < e), "w", "t"), B = side(R.filter((r) => Math.abs(r.y + r.h - y1) < e), "w", "b");
    const Lf = side(R.filter((r) => Math.abs(r.x - x0) < e), "h", "l"), Rt = side(R.filter((r) => Math.abs(r.x + r.w - x1) < e), "h", "r");
    chainH([ofx0, ofx1, ...T.vals], top, T.ps, -1, "chain:t"); chainH([ofx0, ofx1, ...B.vals], bot, B.ps, 1, "chain:b");
    chainV([ofy0, ofy1, ...Lf.vals], lef, Lf.ps, -1, "chain:l"); chainV([ofy0, ofy1, ...Rt.vals], rig, Rt.ps, 1, "chain:r");
    // a room on no outer chain (set back on a stepped outline, or inside): its clear width / depth inside it, face to face
    const onW = new Set([...T.ps, ...B.ps].map((p) => p.cd)), onH = new Set([...Lf.ps, ...Rt.ps].map((p) => p.cd));
    const seenSp = new Set();
    for (const r of R) {
      if (U.isPoly(r) || r.w * SC < 50 || r.h * SC < 50) continue;
      const sp = U.spaceOf(r); if (R.some((q) => q !== r && U.spaceOf(q) === sp)) continue;   // a piece of a bigger space: its outline is not one box
      if (seenSp.has(sp)) continue; seenSp.add(sp);
      const c = C(r), hide = new Set(u.dimsHide || []);
      if (!onW.has(r.id + ":w") && !hide.has("in:" + r.id + ":w")) { const Y = sy(c.y0) + Math.min(22, (c.y1 - c.y0) * SC * 0.18); g += inDim(sx(c.x0), Y, sx(c.x1), Y, fL(RP(c.x1) - RP(c.x0)), r.id + ":w", dfs, "in:" + r.id + ":w"); }
      if (!onH.has(r.id + ":h") && !hide.has("in:" + r.id + ":h")) { const X = sx(c.x0) + Math.min(22, (c.x1 - c.x0) * SC * 0.18); g += inDim(X, sy(c.y0), X, sy(c.y1), fL(RP(c.y1) - RP(c.y0)), r.id + ":h", dfs, "in:" + r.id + ":h"); }
    }
  } else if (mode === "centre") {
    chainH(R.filter((r) => Math.abs(r.y - y0) < e).flatMap((r) => [r.x, r.x + r.w]), top);
    chainH(R.filter((r) => Math.abs(r.y + r.h - y1) < e).flatMap((r) => [r.x, r.x + r.w]), bot);
    chainV(R.filter((r) => Math.abs(r.x - x0) < e).flatMap((r) => [r.y, r.y + r.h]), lef);
    chainV(R.filter((r) => Math.abs(r.x + r.w - x1) < e).flatMap((r) => [r.y, r.y + r.h]), rig);
  }
  // overall: to the walls' outer faces (to the centre lines with the centre-line chains)
  if (mode === "centre") { chainH([x0, x1], top - DO * 0.85); chainV([y0, y1], rig + DO * 0.85); }
  else { chainH([ofx0, ofx1], top - DO * 0.85, null, -1, "chain:ow"); chainV([ofy0, ofy1], rig + DO * 0.85, null, 1, "chain:oh"); }
  return g + userDims(u, sx, sy, dfs);
}

/* the dimensions the user adds (u.dimsUser: [{a, b, dir: h | v, off}], metres; off: the line's distance off a-b,
   + to the right / down): each with extension lines, its figure to click and type (the wall at its b end moves) */
let UD = null;   // a dimension being drawn: {a, hover}
function udGeom(d) {
  const h = d.dir !== "v", a = d.a, b = d.b, o = +d.off || 0;
  // horizontal: measured along x, the line at y = a.y + off; vertical: along y, at x = a.x + off
  const L = h ? [[a[0], a[1] + o], [b[0], a[1] + o]] : [[a[0] + o, a[1]], [a[0] + o, b[1]]];
  return { h, L, len: Math.abs(h ? b[0] - a[0] : b[1] - a[1]) };
}
function userDims(u, sx, sy, fs) {
  let g = "";
  const one = (d, i, ghost) => {
    const G = udGeom(d), [P, Q] = G.L, c = ghost ? "#1f6feb" : "#333";
    const X1 = sx(P[0]), Y1 = sy(P[1]), X2 = sx(Q[0]), Y2 = sy(Q[1]);
    let q = `<line x1="${sx(d.a[0])}" y1="${sy(d.a[1])}" x2="${X1}" y2="${Y1}" stroke="${c}" stroke-width="0.5" stroke-dasharray="2 2" pointer-events="none" /><line x1="${sx(d.b[0])}" y1="${sy(d.b[1])}" x2="${X2}" y2="${Y2}" stroke="${c}" stroke-width="0.5" stroke-dasharray="2 2" pointer-events="none" />`;
    q += `<line x1="${X1}" y1="${Y1}" x2="${X2}" y2="${Y2}" stroke="${c}" stroke-width="0.8" pointer-events="none" />`;
    for (const [X, Y] of [[X1, Y1], [X2, Y2]]) q += `<line x1="${X - 4}" y1="${Y + 4}" x2="${X + 4}" y2="${Y - 4}" stroke="${c}" pointer-events="none" />`;
    if (!ghost) q += `<line x1="${X1}" y1="${Y1}" x2="${X2}" y2="${Y2}" stroke="transparent" stroke-width="10" data-udl="${i}" class="un-udl"><title>Drag to move the dimension line; right-click to delete it</title></line>`;
    const mx = (X1 + X2) / 2, my = (Y1 + Y2) / 2, t = fL(RP(G.len));
    q += G.h ? `<text x="${mx}" y="${my - 3}" text-anchor="middle" font-size="${fs}" fill="${c}"${ghost ? ' pointer-events="none"' : ` data-ud="${i}" class="un-cd"`}>${t}</text>`
      : `<text x="${mx - 3}" y="${my}" text-anchor="middle" font-size="${fs}" fill="${c}" transform="rotate(-90 ${mx - 3} ${my})"${ghost ? ' pointer-events="none"' : ` data-ud="${i}" class="un-cd"`}>${t}</text>`;
    return `<g class="un-ud">${q}</g>`;
  };
  (u.dimsUser || []).forEach((d, i) => { g += one(d, i, false); });
  if (TOOL === "udim" && UD && UD.a && UD.hover) g += one(udNew(UD.a, UD.hover), -1, true);
  if (TOOL === "udim" && UD && UD.hover) g += `<circle cx="${sx(UD.hover[0])}" cy="${sy(UD.hover[1])}" r="4" fill="none" stroke="#1f6feb" stroke-width="1.5" pointer-events="none" />`;
  return g;
}
/* a new dimension from a to b: along the way they are further apart, its line 400 mm off a */
function udNew(a, b) {
  const h = Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]);
  return { a: a.map(RP), b: b.map(RP), dir: h ? "h" : "v", off: -0.4 };
}
/* a dimension inside a room, face to face (ticks at both ends), its figure clickable to type */
function inDim(xa, ya, xb, yb, t, cd, fs, key) {
  const v = Math.abs(xa - xb) < 0.5, mx = (xa + xb) / 2, my = (ya + yb) / 2;
  const tk = (X, Y) => `<line x1="${X - 3.5}" y1="${Y + 3.5}" x2="${X + 3.5}" y2="${Y - 3.5}" stroke="#555" stroke-width="0.8" />`;
  return `<g class="un-idim" data-dk="${esc(key || "")}"><line x1="${xa}" y1="${ya}" x2="${xb}" y2="${yb}" stroke="#555" stroke-width="3" stroke-opacity="0" data-dk="${esc(key || "")}" /><line x1="${xa}" y1="${ya}" x2="${xb}" y2="${yb}" stroke="#555" stroke-width="0.6" pointer-events="none" />${tk(xa, ya)}${tk(xb, yb)}<text x="${v ? mx - 3 : mx}" y="${v ? my : my - 3}" text-anchor="middle" font-size="${fs * 0.95}" fill="#333"${v ? ` transform="rotate(-90 ${mx - 3} ${my})"` : ""} data-cd="${esc(cd)}" class="un-cd">${t}</text></g>`;
}
/* a fitting or a piece of furniture as on the office's plans: drawn at rotation 0 in its own box, then turned */
/* a fitting or a piece of furniture for another plan (Floors): sx / sy its plan to screen, k its pixels a metre, faint */
export function fixtureSvg(x, sx, sy, k) { return `<g pointer-events="none" opacity="0.55">${fixture(x, sx, sy, false, -1, k).replace(/ class="un-fix"| class="un-fhit"| data-fi="-1"/g, "")}</g>`; }
/* a fitting turned to an angled wall (ang, degrees): drawn square, then turned about its middle */
function fixture(x, sx, sy, sel, i, k0) {
  const a = +x.ang || 0, s0 = fixture0(x, sx, sy, sel, i, k0);
  return a ? `<g transform="rotate(${a.toFixed(3)} ${sx(+x.x + +x.w / 2)} ${sy(+x.y + +x.h / 2)})">${s0}</g>` : s0;
}
function fixture0(x, sx, sy, sel, i, k0) {
  const SC_ = k0 || SC;
  const rot = ((+x.rot || 0) % 360 + 360) % 360, q = rot === 90 || rot === 270;
  const W = (q ? x.h : x.w) * SC_, H = (q ? x.w : x.h) * SC_, cx = sx(x.x + x.w / 2), cy = sy(x.y + x.h / 2);
  const st = sel ? "#f28022" : (CURS && CURS.furnInk) || "#2a2f35", fw = CURS ? PS.weight(CURS, "furn") : 1, sw = sel ? 1.6 : 0.6 * fw, th = 0.45 * fw;
  const R = (a, b, c, d, extra = "") => `<rect x="${a}" y="${b}" width="${Math.max(0, c)}" height="${Math.max(0, d)}" fill="#fff" stroke="${st}" stroke-width="${sw}"${extra} />`;
  const Ln = (a, b, c, d, w = th, dash = "") => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${st}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""} />`;
  const Ci = (a, b, r, w = th) => `<circle cx="${a}" cy="${b}" r="${Math.max(0.5, r)}" fill="none" stroke="${st}" stroke-width="${w}" />`;
  const m = Math.min(W, H);
  // a rounded box; the details (cushions, pillows, hangers) only where there is room on screen for them
  const RR = (a, b, c, e2, r, w = sw, fill = "#fff") => `<rect x="${a}" y="${b}" width="${Math.max(0, c)}" height="${Math.max(0, e2)}" rx="${Math.max(0, r)}" fill="${fill}" stroke="${st}" stroke-width="${w}" />`;
  const DET = SC_ >= 28, mm = (v) => v * SC_ / 1000;
  let d = "";
  switch (DRAWAS[x.kind] || x.kind) {
    case "tv": {
      // a low TV cabinet against the wall, the screen standing on it (thin, a little in from the back)
      d = RR(0, 0, W, H, mm(20)) + (DET ? Ln(W * 0.5, mm(30), W * 0.5, H - mm(30), th * 0.6, "2 2") : "");
      d += RR(W * 0.14, H * 0.22, W * 0.72, Math.max(mm(40), H * 0.16), mm(8), th * 1.2, "#e9ecef");
      break;
    }
    case "shoe": d = R(0, 0, W, H) + Ln(0, 0, W, H) + Ln(W, 0, 0, H); break;
    case "bath": {
      // a built-in bath: its rim, the tub rounded, the waste and the mixer at the foot
      const L = W >= H, inX = L ? W * 0.05 : W * 0.1, inY = L ? H * 0.1 : H * 0.05;
      d = R(0, 0, W, H) + RR(inX, inY, W - 2 * inX, H - 2 * inY, m * 0.32, th);
      d += L ? Ci(W * 0.88, H / 2, m * 0.05) + RR(W - inX * 0.8, H * 0.38, inX * 0.5, H * 0.24, 1, th * 0.8) : Ci(W / 2, H * 0.88, m * 0.05) + RR(W * 0.38, H - inY * 0.8, W * 0.24, inY * 0.5, 1, th * 0.8);
      break;
    }
    case "shower": {
      // a shower tray: its fall to a square grate, the glass screen along the open side (y = H), the head at the back
      d = R(0, 0, W, H) + RR(mm(30), mm(30), W - mm(60), H - mm(60), mm(30), th * 0.7, "none");
      const g2 = Math.max(mm(90), m * 0.1);
      d += `<rect x="${W / 2 - g2 / 2}" y="${H / 2 - g2 / 2}" width="${g2}" height="${g2}" fill="none" stroke="${st}" stroke-width="${th * 0.8}" />`;
      if (DET) { for (let k = 1; k < 4; k++) d += Ln(W / 2 - g2 / 2 + g2 * k / 4, H / 2 - g2 / 2, W / 2 - g2 / 2 + g2 * k / 4, H / 2 + g2 / 2, th * 0.4); d += Ln(mm(30), mm(30), W / 2 - g2 / 2, H / 2 - g2 / 2, th * 0.35) + Ln(W - mm(30), mm(30), W / 2 + g2 / 2, H / 2 - g2 / 2, th * 0.35) + Ln(mm(30), H - mm(30), W / 2 - g2 / 2, H / 2 + g2 / 2, th * 0.35) + Ln(W - mm(30), H - mm(30), W / 2 + g2 / 2, H / 2 + g2 / 2, th * 0.35); }
      d += Ln(0, H - mm(15), W, H - mm(15), th * 1.8) + Ci(W / 2, mm(90), Math.max(1.5, mm(70)), th * 0.8);
      break;
    }
    case "wc": {
      // a close-coupled WC: the cistern with its lid and push button against the wall, the pan narrowing to it, the seat and its opening
      const P = (x, y) => `${(W * x).toFixed(2)} ${(H * y).toFixed(2)}`;
      d = `<rect x="${W * 0.06}" y="0" width="${W * 0.88}" height="${H * 0.24}" rx="${m * 0.04}" fill="#fff" stroke="${st}" stroke-width="${sw}" />` +
        `<rect x="${W * 0.12}" y="${H * 0.035}" width="${W * 0.76}" height="${H * 0.17}" rx="${m * 0.03}" fill="none" stroke="${st}" stroke-width="${th * 0.8}" />` + Ci(W / 2, H * 0.12, m * 0.05, th * 0.8) +
        `<path d="M ${P(0.3, 0.24)} C ${P(0.16, 0.3)} ${P(0.1, 0.46)} ${P(0.1, 0.62)} C ${P(0.1, 0.85)} ${P(0.28, 0.99)} ${P(0.5, 0.99)} C ${P(0.72, 0.99)} ${P(0.9, 0.85)} ${P(0.9, 0.62)} C ${P(0.9, 0.46)} ${P(0.84, 0.3)} ${P(0.7, 0.24)} Z" fill="#fff" stroke="${st}" stroke-width="${sw}" />` +
        `<path d="M ${P(0.5, 0.36)} C ${P(0.29, 0.36)} ${P(0.21, 0.5)} ${P(0.21, 0.64)} C ${P(0.21, 0.8)} ${P(0.34, 0.9)} ${P(0.5, 0.9)} C ${P(0.66, 0.9)} ${P(0.79, 0.8)} ${P(0.79, 0.64)} C ${P(0.79, 0.5)} ${P(0.71, 0.36)} ${P(0.5, 0.36)} Z" fill="none" stroke="${st}" stroke-width="${th}" />` +
        Ln(W * 0.3, H * 0.3, W * 0.7, H * 0.3, th * 0.8);
      break;
    }
    case "basin": {
      // a basin in a vanity top: the bowl, its rim, the waste, the mixer at the back
      d = RR(0, 0, W, H, mm(15)) + `<ellipse cx="${W / 2}" cy="${H * 0.56}" rx="${W * 0.36}" ry="${H * 0.33}" fill="#fff" stroke="${st}" stroke-width="${th}" />`;
      if (DET) d += `<ellipse cx="${W / 2}" cy="${H * 0.58}" rx="${W * 0.28}" ry="${H * 0.25}" fill="none" stroke="${st}" stroke-width="${th * 0.5}" />` + Ci(W / 2, H * 0.6, m * 0.035, th * 0.6);
      d += RR(W / 2 - m * 0.05, H * 0.06, m * 0.1, H * 0.14, 1, th * 0.8) + Ln(W / 2, H * 0.2, W / 2, H * 0.3, th);
      break;
    }
    case "counter": {
      // a kitchen counter: its front line dashed (the wall cabinets above), a sink and a two-ring hob
      const L = W >= H, sw2 = L ? Math.min(W * 0.32, 0.55 * SC_) : W * 0.7, sh2 = L ? H * 0.7 : Math.min(H * 0.32, 0.55 * SC_);
      d = R(0, 0, W, H) + (L ? Ln(0, H * 0.9, W, H * 0.9, th, "4 2") : Ln(W * 0.9, 0, W * 0.9, H, th, "4 2"));
      const sxx = L ? W * 0.12 : (W - sw2) / 2, syy = L ? (H - sh2) / 2 : H * 0.12;
      // a sink and its drainer: the bowl, its waste, the ribs of the drainer beside it
      const bw2 = L ? sw2 * 0.55 : sw2, bh2 = L ? sh2 : sh2 * 0.55;
      d += `<rect x="${sxx}" y="${syy}" width="${sw2}" height="${sh2}" rx="3" fill="#fff" stroke="${st}" stroke-width="${th}" />` + RR(sxx + (L ? sw2 * 0.05 : sw2 * 0.08), syy + (L ? sh2 * 0.08 : sh2 * 0.05), bw2 - (L ? sw2 * 0.08 : sw2 * 0.16), bh2 - (L ? sh2 * 0.16 : sh2 * 0.08), 3, th * 0.7) + Ci(sxx + (L ? bw2 / 2 : sw2 / 2), syy + (L ? sh2 / 2 : bh2 / 2), m * 0.05);
      if (DET) for (let k = 1; k < 5; k++) d += L ? Ln(sxx + bw2 + (sw2 - bw2) * k / 5, syy + sh2 * 0.15, sxx + bw2 + (sw2 - bw2) * k / 5, syy + sh2 * 0.85, th * 0.45) : Ln(sxx + sw2 * 0.15, syy + bh2 + (sh2 - bh2) * k / 5, sxx + sw2 * 0.85, syy + bh2 + (sh2 - bh2) * k / 5, th * 0.45);
      const hx = L ? W * 0.72 : W / 2, hy = L ? H / 2 : H * 0.72, r1 = m * 0.17;
      d += L ? Ci(hx - r1 * 1.15, hy, r1) + Ci(hx + r1 * 1.15, hy, r1 * 0.8) : Ci(hx, hy - r1 * 1.15, r1) + Ci(hx, hy + r1 * 1.15, r1 * 0.8);
      break;
    }
    case "sink": d = R(0, 0, W, H) + `<rect x="${W * 0.1}" y="${H * 0.15}" width="${W * 0.8}" height="${H * 0.7}" rx="3" fill="none" stroke="${st}" stroke-width="${th}" />` + Ci(W / 2, H / 2, m * 0.07) + Ln(W / 2, 0, W / 2, H * 0.15); break;
    case "hob": d = R(0, 0, W, H) + Ci(W * 0.3, H / 2, m * 0.25) + Ci(W * 0.3, H / 2, m * 0.12) + Ci(W * 0.72, H / 2, m * 0.2) + Ci(W * 0.72, H / 2, m * 0.09); break;
    case "fridge": d = R(0, 0, W, H) + Ln(0, H * 0.12, W, H * 0.12) + `<text x="${W / 2}" y="${H * 0.62}" text-anchor="middle" font-size="${Math.max(5, m * 0.28)}" fill="${st}">REF</text>`; break;
    case "wm": d = R(0, 0, W, H) + Ci(W / 2, H / 2, m * 0.34) + Ci(W / 2, H / 2, m * 0.2) + `<text x="${W / 2}" y="${H * 0.95}" text-anchor="middle" font-size="${Math.max(4, m * 0.14)}" fill="${st}">${{ wd: "W/D", dryer: "D" }[x.kind] || "W/M"}</text>` + (x.kind === "wd" ? Ln(0, H * 0.08, W, H * 0.08) : ""); break;
    case "wardrobe": {
      // a wardrobe, its doors on y = H: the rail along the middle and the hangers on it, a little slanted
      d = R(0, 0, W, H) + Ln(mm(30), H / 2, W - mm(30), H / 2, th);
      if (DET) {
        const n2 = Math.max(3, Math.round(W / (0.09 * SC_)));
        for (let k = 1; k < n2; k++) { const X = W * k / n2, j = (k % 3 - 1) * mm(25); d += Ln(X - j, H * 0.15, X + j, H * 0.85, th * 0.55); }
      }
      d += Ln(0, H - mm(10), W, H - mm(10), th * 0.6, "4 2") + Ln(W / 2, H - mm(60), W / 2, H, th * 0.6);
      break;
    }
    case "bed": {
      // a bed, its head at the top: the headboard, soft pillows (two on a double), the duvet turned down and folded back at a corner
      const dbl = W > 1.2 * SC_, hb = Math.max(mm(50), H * 0.035), ph = Math.min(mm(330), H * 0.16), py = hb + mm(40);
      d = RR(0, 0, W, H, mm(40)) + RR(0, 0, W, hb, mm(15), sw, "#f1f3f5");
      const pil = (a, w2) => RR(a, py, w2, ph, Math.min(ph, w2) * 0.35, th) + (DET ? `<path d="M ${a + w2 * 0.15} ${py + ph * 0.5} q ${w2 * 0.35} ${-ph * 0.18} ${w2 * 0.7} 0" fill="none" stroke="${st}" stroke-width="${th * 0.45}" />` : "");
      d += dbl ? pil(W * 0.07, W * 0.4) + pil(W * 0.53, W * 0.4) : pil(W * 0.14, W * 0.72);
      const ty = py + ph + mm(60), fy = ty + Math.min(mm(220), H * 0.1);
      d += `<path d="M 0 ${ty} Q ${W / 2} ${ty - mm(30)} ${W} ${ty}" fill="none" stroke="${st}" stroke-width="${th}" />` + Ln(0, fy, W, fy, th * 0.8);
      d += `<path d="M ${W * 0.58} ${fy} L ${W} ${fy} L ${W} ${fy + (W * 0.42)}" fill="#fff" stroke="${st}" stroke-width="${th}" />` + `<path d="M ${W * 0.58} ${fy} Q ${W * 0.8} ${fy + W * 0.12} ${W} ${fy + W * 0.42}" fill="none" stroke="${st}" stroke-width="${th}" />`;
      if (DET) d += `<path d="M ${W * 0.12} ${H * 0.72} q ${W * 0.2} ${mm(40)} ${W * 0.38} 0" fill="none" stroke="${st}" stroke-width="${th * 0.4}" />` + `<path d="M ${W * 0.3} ${H * 0.86} q ${W * 0.18} ${mm(30)} ${W * 0.34} 0" fill="none" stroke="${st}" stroke-width="${th * 0.4}" />`;
      if (x.kind === "bunk") d += Ln(0, 0, W, H, th, "4 3") + Ln(W, 0, 0, H, th, "4 3");
      break;
    }
    case "sofa": case "armchair": {
      // a sofa, its back on y = 0: rounded arms, the back cushions, the seat cushions (one a seat, about 650 mm)
      const ar = Math.min(mm(200), W * (x.kind === "armchair" ? 0.18 : 0.1)), bk = Math.min(mm(220), H * 0.26), r0 = mm(60);
      d = RR(0, 0, W, H, r0);
      d += RR(0, 0, ar, H, r0, sw) + RR(W - ar, 0, ar, H, r0, sw);
      const n2 = x.kind === "armchair" ? 1 : Math.max(1, Math.round((W - 2 * ar) / (0.65 * SC_))), sw3 = (W - 2 * ar) / n2;
      for (let k = 0; k < n2; k++) {
        const a = ar + sw3 * k;
        d += RR(a + mm(10), mm(20), sw3 - mm(20), bk - mm(10), mm(50), th);
        d += RR(a + mm(10), bk + mm(20), sw3 - mm(20), H - bk - mm(60), mm(45), th);
        if (DET) d += `<path d="M ${a + sw3 * 0.25} ${bk + (H - bk) * 0.45} q ${sw3 * 0.25} ${mm(25)} ${sw3 * 0.5} 0" fill="none" stroke="${st}" stroke-width="${th * 0.4}" />`;
      }
      break;
    }
    case "sofal": {
      // an L-shaped sofa: its back along the top and down the right, a seat each way
      const dp = Math.min(0.9 * SC_, W * 0.45, H * 0.6), bk = dp * 0.25;
      d = `<path d="M 0 0 H ${W} V ${H} H ${W - dp} V ${dp} H 0 Z" fill="#fff" stroke="${st}" stroke-width="${sw}" />` + `<path d="M 0 ${bk} H ${W - bk} V ${H}" fill="none" stroke="${st}" stroke-width="${th}" />` + R(0, bk, dp * 0.18, dp - bk) + R(W - dp, H - dp * 0.18, dp - bk, dp * 0.18) + Ln((W - dp) / 2, bk, (W - dp) / 2, dp) + Ln(W - dp, dp, W - bk, dp);
      break;
    }
    case "coffee": d = `<rect x="0" y="0" width="${W}" height="${H}" rx="${m * 0.15}" fill="#fff" stroke="${st}" stroke-width="${sw}" />` + `<rect x="${W * 0.08}" y="${H * 0.15}" width="${W * 0.84}" height="${H * 0.7}" rx="${m * 0.1}" fill="none" stroke="${st}" stroke-width="${th}" />`; break;
    case "side": d = `<circle cx="${W / 2}" cy="${H / 2}" r="${m / 2}" fill="#fff" stroke="${st}" stroke-width="${sw}" />` + Ci(W / 2, H / 2, m * 0.3); break;
    case "bedside": d = R(0, 0, W, H) + Ci(W / 2, H / 2, m * 0.28) + Ln(W / 2 - m * 0.2, H / 2, W / 2 + m * 0.2, H / 2) + Ln(W / 2, H / 2 - m * 0.2, W / 2, H / 2 + m * 0.2); break;
    case "books": { d = R(0, 0, W, H); const n2 = Math.max(2, Math.round(W / (0.3 * SC_))); for (let k = 1; k < n2; k++) d += Ln(W * k / n2, 0, W * k / n2, H); d += Ln(0, H * 0.85, W, H * 0.85, th, "3 2"); break; }
    case "console": d = R(0, 0, W, H) + Ln(W * 0.05, H * 0.5, W * 0.95, H * 0.5, th, "3 2"); break;
    case "rug": d = `<rect x="0" y="0" width="${W}" height="${H}" rx="${m * 0.04}" fill="none" stroke="${st}" stroke-width="${th}" stroke-dasharray="5 3" />` + `<rect x="${W * 0.06}" y="${H * 0.08}" width="${W * 0.88}" height="${H * 0.84}" fill="none" stroke="${st}" stroke-width="${th * 0.7}" stroke-dasharray="2 3" />`; break;
    case "plant": { d = `<circle cx="${W / 2}" cy="${H / 2}" r="${m * 0.22}" fill="#fff" stroke="${st}" stroke-width="${sw}" />`; for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; d += `<ellipse cx="${W / 2 + Math.cos(a) * m * 0.3}" cy="${H / 2 + Math.sin(a) * m * 0.3}" rx="${m * 0.2}" ry="${m * 0.09}" transform="rotate(${a * 180 / Math.PI} ${W / 2 + Math.cos(a) * m * 0.3} ${H / 2 + Math.sin(a) * m * 0.3})" fill="none" stroke="${st}" stroke-width="${th}" />`; } break; }
    case "dinr4": {
      // a round table, a chair at each quarter
      const r0 = Math.min(W, H) * 0.32, cw = Math.min(0.42 * SC_, m * 0.38), ch = cw * 0.9;
      for (const [cx2, cy2, q] of [[W / 2, H / 2 - r0, 0], [W / 2, H / 2 + r0, 0], [W / 2 - r0, H / 2, 1], [W / 2 + r0, H / 2, 1]]) d += q ? R(cx2 - ch / 2 - (cx2 < W / 2 ? ch * 0.4 : -ch * 0.4), cy2 - cw / 2, ch, cw) : R(cx2 - cw / 2, cy2 - ch / 2 - (cy2 < H / 2 ? ch * 0.4 : -ch * 0.4), cw, ch);
      d += `<circle cx="${W / 2}" cy="${H / 2}" r="${r0}" fill="#fff" stroke="${st}" stroke-width="${sw}" />`;
      break;
    }
    case "island": { d = R(0, 0, W, H * 0.7); const n2 = Math.max(2, Math.round(W / (0.5 * SC_))); for (let k = 0; k < n2; k++) d += `<circle cx="${W * (k + 0.5) / n2}" cy="${H * 0.86}" r="${Math.min(H * 0.13, 0.18 * SC_)}" fill="#fff" stroke="${st}" stroke-width="${sw}" />`; break; }
    case "baltable": d = R(0, H * 0.15, W * 0.28, H * 0.7) + R(W * 0.72, H * 0.15, W * 0.28, H * 0.7) + `<circle cx="${W / 2}" cy="${H / 2}" r="${Math.min(W * 0.2, H * 0.42)}" fill="#fff" stroke="${st}" stroke-width="${sw}" />`; break;
    case "acu": { d = R(0, 0, W, H) + Ci(W * 0.35, H / 2, m * 0.4); for (let k = 1; k < 4; k++) d += Ln(W * (0.62 + k * 0.08), H * 0.15, W * (0.62 + k * 0.08), H * 0.85); break; }
    case "deskc": {
      // a corner desk: its two tops along the top and the left, a chair in the corner
      const dp = Math.min(0.6 * SC_, W * 0.45, H * 0.45);
      d = `<path d="M 0 0 H ${W} V ${dp} H ${dp} V ${H} H 0 Z" fill="#fff" stroke="${st}" stroke-width="${sw}" />` + `<rect x="${dp + dp * 0.2}" y="${dp + dp * 0.2}" width="${dp * 0.75}" height="${dp * 0.75}" rx="4" fill="#fff" stroke="${st}" stroke-width="${th}" />`;
      break;
    }
    case "dresser": d = R(0, 0, W, H) + Ln(W * 0.1, H * 0.1, W * 0.9, H * 0.1, th * 1.4) + `<circle cx="${W / 2}" cy="${H * 1.05}" r="${Math.min(H * 0.35, 0.2 * SC_)}" fill="#fff" stroke="${st}" stroke-width="${th}" />`; break;
    case "wardrobes": {
      // a sliding wardrobe: two leaves overlapping in the middle, the rail behind
      d = `<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="${st}" stroke-width="${sw}" />` + Ln(0, H * 0.72, W * 0.55, H * 0.72, th * 1.6) + Ln(W * 0.45, H * 0.84, W, H * 0.84, th * 1.6) + Ln(0, H * 0.35, W, H * 0.35, th, "3 2");
      const n2 = Math.max(2, Math.round(W / (0.12 * SC_))); for (let k = 1; k < n2; k++) d += Ln(W * k / n2, H * 0.15, W * k / n2, H * 0.55, 0.35);
      break;
    }
    case "vanity2": d = R(0, 0, W, H) + [0.27, 0.73].map((q) => `<ellipse cx="${W * q}" cy="${H * 0.55}" rx="${W * 0.16}" ry="${H * 0.3}" fill="none" stroke="${st}" stroke-width="${th}" />` + Ci(W * q, H * 0.14, m * 0.06)).join(""); break;
    case "towel": d = R(0, 0, W, H) + Ln(W * 0.05, H / 2, W * 0.95, H / 2, th * 1.5); break;
    case "counterl": {
      // an L-shaped counter: its long run along the top with the sink, the return down the left with the hob
      const dp = Math.min(0.6 * SC_, W * 0.45, H * 0.45);
      d = `<path d="M 0 0 H ${W} V ${dp} H ${dp} V ${H} H 0 Z" fill="#fff" stroke="${st}" stroke-width="${sw}" />` + `<path d="M ${W} ${dp * 0.9} H ${dp * 0.9} V ${H}" fill="none" stroke="${st}" stroke-width="${th}" stroke-dasharray="4 2" />`;
      const sw2 = Math.min((W - dp) * 0.5, 0.55 * SC_), sx2 = dp + (W - dp - sw2) * 0.55;
      d += `<rect x="${sx2}" y="${dp * 0.15}" width="${sw2}" height="${dp * 0.7}" rx="3" fill="#fff" stroke="${st}" stroke-width="${th}" />` + Ci(sx2 + sw2 / 2, dp / 2, dp * 0.08);
      const r1 = dp * 0.17, hy = dp + (H - dp) * 0.5; d += Ci(dp / 2, hy - r1 * 1.15, r1) + Ci(dp / 2, hy + r1 * 1.15, r1 * 0.8);
      break;
    }
    case "hood": d = `<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="${st}" stroke-width="${th}" stroke-dasharray="4 3" />` + Ln(0, 0, W, H, th, "4 3") + Ln(W, 0, 0, H, th, "4 3"); break;
    case "fridge2": d = R(0, 0, W, H) + Ln(0, H * 0.12, W, H * 0.12) + Ln(W / 2, H * 0.12, W / 2, H) + `<text x="${W / 2}" y="${H * 0.62}" text-anchor="middle" font-size="${Math.max(5, m * 0.24)}" fill="${st}">REF</text>`; break;
    case "oven": d = R(0, 0, W, H) + `<rect x="${W * 0.12}" y="${H * 0.2}" width="${W * 0.76}" height="${H * 0.6}" fill="none" stroke="${st}" stroke-width="${th}" />` + `<text x="${W / 2}" y="${H * 0.6}" text-anchor="middle" font-size="${Math.max(5, m * 0.24)}" fill="${st}">OV</text>`; break;
    case "dw": d = R(0, 0, W, H) + Ln(0, H * 0.15, W, H * 0.15) + `<text x="${W / 2}" y="${H * 0.65}" text-anchor="middle" font-size="${Math.max(5, m * 0.24)}" fill="${st}">DW</text>`; break;
    case "dining": {
      // the chairs tucked in evenly along each long side (2 a side for 4, 3 for 6): a rounded seat, its back away from the table
      const n = { dining2: 1, dining6: 3, dining8: 4 }[x.kind] || 2, slot = W / n, cw = Math.min(slot * 0.8, 0.44 * SC_), ch = Math.min(H * 0.34, 0.44 * SC_);
      const chair = (cx0, top) => {
        const y0 = top ? -ch * 0.7 : H - ch * 0.3, by = top ? y0 : y0 + ch - mm(60);
        return RR(cx0, y0, cw, ch, mm(60), sw) + RR(cx0 + mm(15), by, cw - mm(30), mm(60), mm(25), th, "#f1f3f5");
      };
      for (let k = 0; k < n; k++) { const cx0 = slot * (k + 0.5) - cw / 2; d += chair(cx0, true) + chair(cx0, false); }
      d += RR(0, 0, W, H, mm(25));
      if (DET) d += RR(mm(40), mm(40), W - mm(80), H - mm(80), mm(15), th * 0.4, "none");
      break;
    }
    case "desk": {
      // a desk on y = 0 and its chair pulled out (round seat, its back)
      d = RR(0, 0, W, H, mm(15));
      const cr = Math.min(mm(230), W * 0.22), cx0 = W / 2, cy0 = H + cr * 0.55;
      d += `<circle cx="${cx0}" cy="${cy0}" r="${cr}" fill="#fff" stroke="${st}" stroke-width="${sw}" />` + `<path d="M ${cx0 - cr * 0.85} ${cy0 + cr * 0.35} Q ${cx0} ${cy0 + cr * 1.25} ${cx0 + cr * 0.85} ${cy0 + cr * 0.35}" fill="none" stroke="${st}" stroke-width="${th * 1.6}" />`;
      if (DET) d += RR(W * 0.3, H * 0.15, W * 0.4, H * 0.3, 2, th * 0.6, "none");
      break;
    }
    default: d = R(0, 0, W, H);
  }
  return `<g class="un-fix" data-fi="${i}" transform="translate(${cx} ${cy}) rotate(${rot}) translate(${-W / 2} ${-H / 2})">${d}<rect class="un-fhit" data-fi="${i}" x="0" y="0" width="${W}" height="${H}" fill="transparent" /></g>`;
}

function toolbar() {
  if (!C.can()) return "";
  const b = (t, l, ti) => `<button type="button" data-tool="${t}" class="${TOOL === t ? "on" : ""}" title="${ti}">${l}</button>`;
  return `<div class="un-bar">${b("select", "↖ Select", "Click a wall, door, window, fitting, balcony or UP; drag a wall (Alt: the whole aligned line)")}${b("door", "+ Door", "Click a wall where the door goes")}${b("window", "+ Window", "Click an external wall")}${b("split-x", "✂ Split │", "Click a room: a new wall up and down at that point")}${b("split-y", "✂ Split ─", "Click a room: a new wall across at that point")}${b("room", "▭ + Room", "Drag a rectangle beside the rooms: a new room (snaps to the walls, 50 mm grid)")}
    <select data-roomk title="The kind of the room you draw">${Object.entries(U.KINDS).map(([k, q]) => `<option value="${k}"${ROOMK === k ? " selected" : ""}>${q.label}</option>`).join("")}</select>
    <select data-xadd title="Then click an external wall: it goes outside it"><option value="">+ Balcony / UP …</option>${Object.entries(XADD).map(([k, v]) => `<option value="${k}"${TOOL === "x:" + k ? " selected" : ""}>${v.label}</option>`).join("")}</select>
    <select data-fixadd data-pick="fix" title="Click a room to place it"><option value="">+ Fitting / furniture …</option>${fixOpts(TOOL.startsWith("fix:") ? TOOL.slice(4) : "")}</select>
    <select data-alines title="The saleable and GFA lines, to check the figures"><option value="off"${ALINES() === "off" ? " selected" : ""}>Area lines: off</option><option value="saleable"${ALINES() === "saleable" ? " selected" : ""}>Saleable line</option><option value="gfa"${ALINES() === "gfa" ? " selected" : ""}>GFA line</option><option value="both"${ALINES() === "both" ? " selected" : ""}>Saleable + GFA</option></select>
    <select data-dims title="Dimensions"><option value="chains"${DIMS() === "chains" ? " selected" : ""}>Dimensions: inside rooms</option><option value="centre"${DIMS() === "centre" ? " selected" : ""}>wall centres</option><option value="overall"${DIMS() === "overall" ? " selected" : ""}>overall</option><option value="off"${DIMS() === "off" ? " selected" : ""}>off</option></select></div>`;
}

/* a sliding door in the wall from a to b (t thick, its middle o off the line): a frame at each jamb, the leaves
   on two tracks overlapping, no swing; 2 leaves meet in the middle, 1 leaf slides along the wall; svg */
export function slideSvg(a, b, t, o, vert, st, d, sel, sx, sy) {
  const al = vert ? [0, 1] : [1, 0], nm = vert ? [1, 0] : [0, 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const P = (s2, nn) => [a[0] + al[0] * s2 + nm[0] * (o + nn), a[1] + al[1] * s2 + nm[1] * (o + nn)];
  const rect = (s0, s1, n0, n1, fill) => { const q = [P(s0, n0), P(s1, n0), P(s1, n1), P(s0, n1)]; return `<polygon points="${q.map((p) => sx(p[0]) + "," + sy(p[1])).join(" ")}" fill="${fill}" stroke="${st}" stroke-width="${sel ? 1.2 : 0.6}" />`; };
  const fw = 0.05, lt = Math.min(0.04, t / 4), gap = Math.min(0.01, t / 10), flip = d.hinge === "end";
  let g = rect(0, fw, -t / 2, t / 2, "#fff") + rect(L - fw, L, -t / 2, t / 2, "#fff");
  const a0 = fw, a1 = L - fw, ov = 0.05;
  if (d.type === "sliding2") {
    const m = (a0 + a1) / 2;
    g += rect(a0, m + ov, -lt - gap / 2, -gap / 2, "#fff") + rect(m - ov, a1, gap / 2, lt + gap / 2, "#fff");
  } else {
    // one leaf on the outer track, the fixed panel behind it; flip: from the other jamb
    const m = (a0 + a1) / 2;
    g += flip ? rect(m - ov, a1, -lt - gap / 2, -gap / 2, "#fff") + rect(a0, m + ov, gap / 2, lt + gap / 2, "#eef4fa") : rect(a0, m + ov, -lt - gap / 2, -gap / 2, "#fff") + rect(m - ov, a1, gap / 2, lt + gap / 2, "#eef4fa");
  }
  // the arrows: which way each leaf slides
  const ar = (s0, s1, nn) => { const p0 = P(s0, nn), p1 = P(s1, nn); return `<line x1="${sx(p0[0])}" y1="${sy(p0[1])}" x2="${sx(p1[0])}" y2="${sy(p1[1])}" stroke="${st}" stroke-width="0.5" marker-end="url(#un-ar)" />`; };
  const off = t / 2 + 0.12, mm = (a0 + a1) / 2, q = (a1 - a0) / 4;
  g += d.type === "sliding2" ? ar(mm - 0.05, mm - q, -off) + ar(mm + 0.05, mm + q, off) : flip ? ar(mm + q, mm - q, -off) : ar(mm - q, mm + q, -off);
  return g;
}

/* an outer wall's outward normal on the plan (y down) */
function faceNormal(e) {
  if (e.face === "n") return [0, -1]; if (e.face === "s") return [0, 1]; if (e.face === "e") return [1, 0]; if (e.face === "w") return [-1, 0];
  if (e.nx != null) return [e.nx, e.ny];
  const L = e.len || 1; return [(e.y2 - e.y1) / L, -(e.x2 - e.x1) / L];
}
/* the small menu by what is selected */
function popup(u, f, sx, sy, bw = 9999, bh = 9999) {
  if (!SEL || !C.can()) return "";
  let at = null, html = "";
  const mvBtns = `<button type="button" data-pmv="move" title="Move: click a base point and where it goes (or type the distance)">✥ Move</button><button type="button" data-pmv="rotate" title="Rotate: click the centre, then 90, 180 or 270">⟲ Rotate</button>`;
  if (selObjs().length > 1) {
    const L = selObjs(), q = objOf(u, L[0]) || {};
    at = [sx(+q.x + +q.w), sy(+q.y)];
    html = `<b>${L.length} selected</b>${mvBtns}<button type="button" data-pmv="del">Remove</button><small>drag one to move them together; arrows nudge 10 mm (Shift: 100)</small>`;
  } else if (SEL.t === "guide") {
    const gd = guidesU(u)[SEL.i]; if (!gd) return ""; const c = GD.clip(gd, unitBox(u, 4)); if (!c) return "";
    at = [sx((c[0][0] + c[1][0]) / 2), sy((c[0][1] + c[1][1]) / 2)];
    html = `<b>Reference line</b>${gd.src ? `<label>offset <input type="number" step="${stepL()}" data-pgdu value="${iL(Math.abs(GD.distTo(gd)))}"> ${uL()}</label>` : ""}<button type="button" data-pmv="delg">Delete</button><small>drag it across; everything snaps to it</small>`;
  }
  if (html) {
    const pw = Math.min(360, bw - 16), L2 = Math.max(8, Math.min(at[0] + 12, bw - pw - 8)), T2 = Math.max(56, Math.min(at[1] + 12, bh - 150));
    return `<div class="un-pop" style="left:${L2}px;top:${T2}px;max-width:${pw}px">${html}</div>`;
  }
  const gfaSel = (os, kinds) => {
    // the GFA line of these faces: the unit's setting, a face, or nudged (mm, outward)
    const tos = [...new Set(os.map((o) => (o.gfa && o.gfa.to) || ""))], offs = [...new Set(os.map((o) => Math.round(((o.gfa && o.gfa.off) || 0) * 1000)))];
    if (kinds.every((k) => k === "part")) return "";
    return `<label title="Where the GFA line runs on this face (the dashed blue line): drag its ↕ handle on the plan to nudge it">GFA line <select data-pwg>${[["", "unit setting"], ["outer", "outer face"], ["centre", "centre"], ["inner", "inner face"]].map(([k, l]) => `<option value="${k}"${tos.length === 1 && tos[0] === k ? " selected" : ""}>${l}</option>`).join("")}${tos.length > 1 ? `<option selected disabled>mixed</option>` : ""}</select></label><label>± <input type="number" step="10" data-pwgo value="${offs.length === 1 ? offs[0] : ""}" placeholder="${offs.length > 1 ? "mixed" : "0"}" style="width:5em"> mm</label>`;
  };
  const KS = selKeys();
  if (SEL.t === "wall" && KS.length > 1) {
    const es = KS.map((k) => f.edges.find((q) => q.key === k)).filter(Boolean); if (!es.length) return "";
    const e0 = es[0]; at = [sx((e0.x1 + e0.x2) / 2), sy((e0.y1 + e0.y2) / 2)];
    const os = es.map((e) => u.walls[e.key] || {}), kinds = es.map((e) => e.kind), outer = kinds.every((k) => k !== "part"), ext = kinds.every((k) => k === "ext");
    const ts = [...new Set(es.map((e) => iL((u.walls[e.key] || {}).t != null ? u.walls[e.key].t : U.tOfU(u, e))))], fs = [...new Set(os.map((o) => o.f || u.facadeType || "rc"))];
    html = `<b>${es.length} walls</b> <small>${fL(es.reduce((s2, e) => s2 + e.len, 0))} ${uL()} in all · Shift / Ctrl + click adds or takes out one</small>
      ${outer ? `<span class="un-seg"><button type="button" data-pw="kind-ext"${kinds.every((k) => k === "ext") ? ' class="on"' : ""}>External</button><button type="button" data-pw="kind-party"${kinds.every((k) => k === "party") ? ' class="on"' : ""}>Party</button></span>` : ""}
      ${ext ? `<label>façade <select data-pwf>${Object.entries(U.FACADES).map(([k, q]) => `<option value="${k}"${fs.length === 1 && fs[0] === k ? " selected" : ""}>${q.label}</option>`).join("")}${fs.length > 1 ? `<option selected disabled>mixed</option>` : ""}</select></label>` : ""}
      <label>thickness <input type="number" step="${stepL()}" min="0" data-pwt value="${ts.length === 1 ? ts[0] : ""}" placeholder="${ts.length > 1 ? "mixed" : ""}"> ${uL()}</label>
      ${gfaSel(os, kinds)}
      ${kinds.every((k) => k === "part") ? `<button type="button" data-pw="toggle">Delete walls</button>` : ""}
      <button type="button" data-pw="clear">Clear the selection</button>`;
  } else if (SEL.t === "wall") {
    const e = f.edges.find((q) => q.key === SEL.key); if (!e) return "";
    at = [sx((e.x1 + e.x2) / 2), sy((e.y1 + e.y2) / 2)];
    const o = u.walls[e.key] || {}, open = U.isOpen(u, e), def = e.kind === "ext" ? u.wall : e.kind === "party" ? u.party : u.part;
    html = `<b>${e.kind === "ext" ? "External wall" : e.kind === "party" ? "Party wall" : "Partition"}</b> ${fL(e.len)} ${uL()}
      ${e.kind === "part" ? `<button type="button" data-pw="toggle">${open ? "Put the wall back" : "Delete wall"}</button><button type="button" data-pw="join">Join the rooms</button><button type="button" data-pw="space">${(() => { const A = u.rooms.find((q) => q.id === e.a), B = u.rooms.find((q) => q.id === e.b); return A && B && U.spaceOf(A) === U.spaceOf(B) ? "Separate the spaces" : "One space (L-shaped)"; })()}</button>
        ${open ? "" : `<label>solid from <input type="number" step="${stepL()}" min="0" data-pws value="${iL(U.solidPart(u, e)[0])}"> to <input type="number" step="${stepL()}" min="0" data-pwe value="${iL(U.solidPart(u, e)[1])}"> ${uL()}</label>${o.s != null || o.e != null ? `<button type="button" data-pw="full">Full length</button>` : ""}<small>or drag its ends</small>`}
        ${open ? "" : `<label>line <select data-pwa><option value=""${!o.align ? " selected" : ""}>${u.join === "centre" ? "centre (unit setting)" : "flush (unit setting)"}</option><option value="c"${o.align === "c" ? " selected" : ""}>centre to centre</option><option value="flip"${o.align === "flip" ? " selected" : ""}>flush, the other face</option></select></label>`}` : ""}
      ${e.kind !== "part" ? `<span class="un-seg"><button type="button" data-pw="kind-ext"${e.kind === "ext" ? ' class="on"' : ""}>External</button><button type="button" data-pw="kind-party"${e.kind === "party" ? ' class="on"' : ""}>Party</button></span>${o.kind ? `<small>this wall only</small>` : ""}` : ""}
      ${e.kind === "ext" ? `<label>façade <select data-pwf>${Object.entries(U.FACADES).map(([k, q]) => `<option value="${k}"${(o.f || u.facadeType || "rc") === k ? " selected" : ""}>${q.label}</option>`).join("")}</select></label>` : ""}
      <label>thickness <input type="number" step="${stepL()}" min="0" data-pwt value="${o.t != null ? iL(o.t) : ""}" placeholder="${iL(e.kind === "ext" && U.FACADES[o.f || u.facadeType || "rc"].t != null ? U.FACADES[o.f || u.facadeType || "rc"].t : def)}"> ${uL()}</label>
      ${gfaSel([o], [e.kind])}
      <button type="button" data-pw="door">+ Door here</button>${e.kind !== "part" ? `<button type="button" data-pw="win">+ Window here</button>` : ""}<small>Shift + click: more walls</small>`;
  } else if (SEL.t === "door") {
    const d = u.doors[SEL.i], r = d && u.rooms.find((q) => q.id === d.room); if (!r) return "";
    const [a, b] = sideSeg(r, d.side, +d.at || 0, +d.w || 0.8); at = [sx((a[0] + b[0]) / 2), sy((a[1] + b[1]) / 2)];
    const dt = d.type || "hinged";
    html = `<b>Door</b> <label>type <select data-pdt>${[["hinged", "Hinged"], ["door2", "French (double)"], ["sliding", "Sliding, 1 leaf"], ["sliding2", "Sliding, 2 leaves"], ["opening", "Opening (no leaf)"], ["panel", "Access panel"]].map(([k, l]) => `<option value="${k}"${dt === k ? " selected" : ""}>${l}</option>`).join("")}</select></label>${dt === "hinged" || dt === "door2" ? `<button type="button" data-pd="hinge">⇋ Flip hinge</button><button type="button" data-pd="swing">${d.swing === "out" ? "Swing in" : "Swing out"}</button>` : dt === "opening" ? "" : `<button type="button" data-pd="hinge">⇋ Flip leaves</button>`}<label>w <input type="number" step="${stepL()}" data-pdw value="${iL(d.w)}"> ${uL()}</label><button type="button" data-pd="pushs" title="Its start against the wall it is nearest (its face)">⇤ Push to the wall</button><button type="button" data-pd="pushe" title="Its end against the wall it is nearest (its face)">Push to the wall ⇥</button><label title="How far a pushed door stands off the wall's face">nib <select data-pdnib>${[0, 0.1].map((v) => `<option value="${v}"${+(u.doorNib || 0) === v ? " selected" : ""}>${v * 1000} mm</option>`).join("")}</select></label><button type="button" data-pd="del">Remove</button><small>drag it along the wall: it stops at the walls' faces (Alt: free)</small>`;
  } else if (SEL.t === "win") {
    const w = u.windows[SEL.i], r = w && u.rooms.find((q) => q.id === w.room); if (!r) return "";
    const [a, b] = sideSeg(r, w.side, +w.at || 0, +w.w || 1); at = [sx((a[0] + b[0]) / 2), sy((a[1] + b[1]) / 2)];
    html = `<b>Window</b> <label>w <input type="number" step="${stepL()}" data-pww value="${iL(w.w)}"> ${uL()}</label><button type="button" data-pwin="del">Remove</button><small>drag it along the wall</small>`;
  } else if (SEL.t === "z") {
    const z = (u.zones || [])[SEL.i]; if (!z) return "";
    at = [sx(z.x + z.w), sy(z.y)];
    html = `<b>${esc((U.KINDS[z.kind] || {}).label || z.kind)}</b> <label><input type="number" step="${stepL()}" data-pzw value="${iL(z.w)}"> × <input type="number" step="${stepL()}" data-pzh value="${iL(z.h)}"> ${uL()}</label><button type="button" data-pz2="del">Remove</button><small>a zone in the room: drag it, or its corners - no wall moves</small>`;
  } else if (SEL.t === "x") {
    const e = (u.extras || [])[SEL.i]; if (!e) return "";
    at = [sx(e.x + e.w), sy(e.y)];
    const nm = e.kind === "bay" ? "Balcony / UP / A/C bay" : (U.EXTRAS[e.kind] || {}).label || e.kind;
    html = `<b>${esc(nm)}</b> <label><input type="number" step="${stepL()}" data-pxw value="${iL(e.w)}"> × <input type="number" step="${stepL()}" data-pxh value="${iL(e.h)}"> ${uL()}</label>
      ${e.kind === "bay" ? `<span class="un-parts">${e.parts.map((q, k) => `<span class="un-chip">${esc((U.EXTRAS[q.kind] || {}).ab || q.kind)} ${fL(q.len)}<button type="button" data-pxd="${k}" title="Omit this part">×</button></span>`).join("")}</span>` : ""}
      ${["bal", "up", "acp"].includes(e.kind) || e.kind === "bay" ? `<button type="button" data-pxp="bal">+ BAL</button><button type="button" data-pxp="up">+ UP</button><button type="button" data-pxp="acp">+ A/C</button>` : ""}
      ${["bal", "up", "acp", "bay"].includes(e.kind) ? `<label class="st-chk" title="Balcony 2.0, UP 1.5, A/C platform 0.8 m²: change one side, the other follows"><input type="checkbox" data-pxfree${e.free ? "" : " checked"}> keep area</label>` : ""}
      <button type="button" data-px="rot">⟳ Rotate</button>${mvBtns}<button type="button" data-px="del">Remove</button><small>drag it to move (it snaps to the walls and the others, edge to edge); its distances in blue: click one to type it</small>`;
  } else if (SEL.t === "fix") {
    const x = u.fixtures[SEL.i]; if (!x) return "";
    at = [sx(x.x + x.w), sy(x.y)];
    html = `<b>${esc(FIXK[x.kind] || x.kind)}</b> <button type="button" data-pf="rot">⟳ Rotate 90°</button><label><input type="number" step="${stepL()}" data-pfw value="${iL(x.w)}"> × <input type="number" step="${stepL()}" data-pfh value="${iL(x.h)}"> ${uL()}</label><button type="button" data-pf="del">Remove</button>${FURN.has(x.kind) ? `<button type="button" data-pf="keep" class="${x.fixed ? "on" : ""}" title="Kept where it is when the furniture is re-arranged (a piece moved by hand is kept)">${x.fixed ? "✓ Kept here" : "Keep here"}</button>` : ""}<small>drag to move</small>`;
  }
  if (!at) return "";
  const pw = Math.min(360, bw - 16), L = Math.max(8, Math.min(at[0] + 12, bw - pw - 8)), T = Math.max(56, Math.min(at[1] + 12, bh - 150));
  return `<div class="un-pop" style="left:${Math.round(L)}px;top:${Math.round(T)}px;max-width:${pw}px">${html}</div>`;
}

/* where a click on the plan is, in plan metres */
const toPlan = (ev) => { const r = $("#st-uplan").getBoundingClientRect(); return [BX + (ev.clientX - r.left - OX) / SC, BY + (ev.clientY - r.top - OY) / SC]; };
/* a wall edge: the room on it and that room's side */
function edgeRoomSide(e) {
  const vert = e.x1 === e.x2;
  // a polygon room's edge (or any edge of a unit with polygon rooms whose room is one): by its edge number
  const u0 = cur(), rr = e.ri && u0 && u0.rooms.find((q) => q.id === e.ri);
  if (rr && U.isPoly(rr)) { const E = U.edgeOf(rr, e.ei); return { room: rr.id, edge: e.ei, from: (e.x1 - E.p[0]) * E.d[0] + (e.y1 - E.p[1]) * E.d[1], poly: true }; }
  if (rr && !e.angled) {
    const f2 = e.nx > 0.5 ? "e" : e.nx < -0.5 ? "w" : e.ny > 0.5 ? "s" : "n";
    return { room: rr.id, side: f2, from: f2 === "e" || f2 === "w" ? Math.min(e.y1, e.y2) : Math.min(e.x1, e.x2) };
  }
  if (e.kind === "part" || e.face) {
    if (vert) return { room: e.a, side: e.face ? e.face : "e", from: Math.min(e.y1, e.y2) };
    return { room: e.a, side: e.face ? e.face : "s", from: Math.min(e.x1, e.x2) };
  }
  return null;
}

/* a point for a new room: to an existing wall line within 0.25 m, else the 50 mm grid */
function snapRoom(u, P) {
  const xs = [], ys = [];
  for (const r of (u && u.rooms) || []) { xs.push(+r.x, +r.x + +r.w); ys.push(+r.y, +r.y + +r.h); }
  const s1 = (v, L) => { let b = null; for (const a of L) if (Math.abs(a - v) <= 0.25 && (b == null || Math.abs(a - v) < Math.abs(b - v))) b = a; return b != null ? b : Math.round(v * 20) / 20; };
  return [s1(P[0], xs), s1(P[1], ys)];
}
/* a polygon room's corner: to a room's corner within 10 px, else onto a room's edge within 8 px, else the 50 mm grid (Alt: free) */
function snapPoly(u, P, alt, self) {
  if (alt) return [Math.round(P[0] * 1000) / 1000, Math.round(P[1] * 1000) / 1000];
  const tol = 10 / SC, tol2 = 8 / SC;
  let best = null;
  for (const r of (u && u.rooms) || []) for (const q of U.ptsOf(r)) { if (self && Math.abs(q[0] - self[0]) < 1e-6 && Math.abs(q[1] - self[1]) < 1e-6) continue; const d = Math.hypot(q[0] - P[0], q[1] - P[1]); if (d < tol && (!best || d < best.d)) best = { d, q }; }
  if (best) return best.q.slice();
  for (const r of (u && u.rooms) || []) {
    const Q = U.ptsOf(r);
    for (let k = 0; k < Q.length; k++) {
      const a = Q[k], b = Q[(k + 1) % Q.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-6) continue;
      const t = ((P[0] - a[0]) * (b[0] - a[0]) + (P[1] - a[1]) * (b[1] - a[1])) / (L * L); if (t <= 0 || t >= 1) continue;
      const X = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], d = Math.hypot(X[0] - P[0], X[1] - P[1]);
      if (d < tol2 && (!best || d < best.d)) {
        // on the edge, at the 50 mm step along it
        const s2 = Math.round(t * L * 20) / 20 / L;
        best = { d, q: [Math.round((a[0] + (b[0] - a[0]) * s2) * 1e4) / 1e4, Math.round((a[1] + (b[1] - a[1]) * s2) * 1e4) / 1e4] };
      }
    }
  }
  if (best) return best.q;
  return [Math.round(P[0] * 20) / 20, Math.round(P[1] * 20) / 20];
}
function finishPoly() {
  const u = cur(); if (!u || !PDRAW || PDRAW.pts.length < 3) { PDRAW = null; return drawPlan(); }
  const v = U.addPolyRoom(u, PDRAW.pts, ROOMK);
  if (!v) { toast("A polygon room is 0.36 m² at least, does not cross itself and does not overlap another room", true); return drawPlan(); }
  PDRAW = null; TOOL = "select";
  const nr = v.rooms[v.rooms.length - 1];
  { const st0 = store(); st0.list[st0.sel] = v; }
  SELR = nr.id; SEL = null; return changed();
}
/* the rubber-band rectangle while a room is drawn, with its size */
function roomPreview(d) {
  const svg = $("#st-uplan svg"); if (!svg || !d.P1) return;
  let g = svg.querySelector(".un-newroom");
  if (!g) { g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "un-newroom"); svg.appendChild(g); }
  const x0 = Math.min(d.P0[0], d.P1[0]), y0 = Math.min(d.P0[1], d.P1[1]), w = Math.abs(d.P1[0] - d.P0[0]), h = Math.abs(d.P1[1] - d.P0[1]);
  const X = OX + (x0 - BX) * SC, Y = OY + (y0 - BY) * SC;
  const ok = ROOMK === "OKIT" || ROOMK === "KIT" ? w >= 0.3 && h >= 0.3 : U.addRoom(cur(), { x: x0, y: y0, w, h }, ROOMK);
  g.innerHTML = `<rect x="${X}" y="${Y}" width="${w * SC}" height="${h * SC}" fill="${ok ? "rgba(242,128,34,.18)" : "rgba(200,40,40,.15)"}" stroke="${ok ? "#f28022" : "#c62828"}" stroke-width="1.5" stroke-dasharray="6 3" />
    <text x="${X + w * SC / 2}" y="${Y + h * SC / 2}" text-anchor="middle" dominant-baseline="middle" font-size="12" font-weight="700" fill="#b4520a">${fL(w)} × ${fL(h)} ${uL()} · ${f3(w * h)} m²</text>`;
}

/* along a room's side or edge from its start, and that side's length */
function alongOf(r, rs, P) {
  if (rs.edge != null) { const E = U.edgeOf(r, rs.edge); return { along: (P[0] - E.p[0]) * E.d[0] + (P[1] - E.p[1]) * E.d[1], L: E.len }; }
  const hz = rs.side === "n" || rs.side === "s";
  return { along: hz ? P[0] - r.x : P[1] - r.y, L: hz ? r.w : r.h };
}
const where = (rs) => (rs.edge != null ? { edge: rs.edge } : { side: rs.side });
/* the unit's wall under the pointer (within tol m): {e, rs, along (m from the room's corner on that side)} */
function wallUnder(ev, tol) {
  const u = cur(); if (!u) return null;
  const b = $("#st-uplan").getBoundingClientRect();
  if (ev.clientX < b.left || ev.clientX > b.right || ev.clientY < b.top || ev.clientY > b.bottom) return null;
  const P = toPlan(ev), f = U.figures(u);
  let best = null;
  for (const e of f.edges) {
    const L = e.len || 1e-9, dx = (e.x2 - e.x1) / L, dy = (e.y2 - e.y1) / L, s = (P[0] - e.x1) * dx + (P[1] - e.y1) * dy, d = Math.abs((P[0] - e.x1) * -dy + (P[1] - e.y1) * dx);
    if (s < -0.05 || s > L + 0.05 || d > tol || U.isOpen(u, e)) continue;
    if (!best || d < best.d) best = { e, d };
  }
  if (!best) return null;
  const rs = edgeRoomSide(best.e), r = u.rooms.find((q) => q.id === rs.room);
  return { e: best.e, rs, along: alongOf(r, rs, P).along, r };
}
/* an opening of the library's (or the menu's) kind put on that wall */
function placeOpening(hit, id, w) {
  const u = cur(); if (!u || !C.can()) return;
  const { e, rs, along, r } = hit, L = alongOf(r, rs, [0, 0]).L;
  const ww = Math.min(Number(w) || 0.9, e.len - 0.1), at = +Math.max(0, Math.min(L - ww, along - ww / 2)).toFixed(2);
  if (id === "window" || id === "cw") {
    if (e.kind === "part") return toast("A window goes on an external wall", true);
    if (id === "cw") { const o = u.walls[e.key] = u.walls[e.key] || {}; o.f = "cw"; SEL = { t: "wall", key: e.key }; return changed(); }
    u.windows.push(Object.assign({ room: rs.room }, where(rs), { at, w: +ww.toFixed(2) })); SEL = { t: "win", i: u.windows.length - 1 }; return changed();
  }
  const type = { door: null, door2: "door2", doorU: "door2", sliding: "sliding", sliding2: "sliding2", opening: "opening", panel: "panel" }[id];
  u.doors.push(Object.assign({ room: rs.room }, where(rs), { at, w: +ww.toFixed(2), hinge: "start", swing: "in" }, type ? { type } : {}));
  SEL = { t: "door", i: u.doors.length - 1 }; return changed();
}
/* the right-click menu: on a wall, a door or window, a room, a fitting or balcony */
function onContext(ev) {
  const u0 = cur(); if (!u0 || !C.can()) return;
  ev.preventDefault();
  // what is under the pointer (a drag in progress captures the pointer: the event then names the plan, not the thing)
  const u = ensure(u0), t = (document.elementFromPoint && document.elementFromPoint(ev.clientX, ev.clientY)) || ev.target, f = U.figures(u), hit = wallUnder(ev, 0.4), M2 = [];
  const del = (fn) => ({ label: "Delete", key: "Del", danger: true, action: () => { fn(); SEL = null; changed(); } });
  const dk = t.closest && t.closest("[data-dk]"), udl = t.dataset.udl != null ? +t.dataset.udl : t.dataset.ud != null ? +t.dataset.ud : null;
  if (udl != null) { M2.push({ label: "Delete this dimension", danger: true, action: () => { u0.dimsUser.splice(udl, 1); changed(); } }); PT.ctx(ev, M2); return; }
  if (dk && dk.dataset.dk) {
    M2.push({ label: "Hide this dimension", action: () => { (u0.dimsHide = u0.dimsHide || []).push(dk.dataset.dk); changed(); } });
    if ((u0.dimsHide || []).length) M2.push({ label: `Show the hidden dimensions again (${u0.dimsHide.length})`, action: () => { delete u0.dimsHide; changed(); } });
    M2.push({ label: "Add a dimension (K)", action: () => { TOOL = "udim"; UD = null; SEL = null; drawPlan(); } });
    PT.ctx(ev, M2); return;
  }
  if (t.dataset.pv != null && SELR) { const k = +t.dataset.pv; M2.push({ label: "Take this corner out", action: () => { const v = U.removeVertex(u, SELR, k); if (v === u) return toast("A room keeps three corners at least, and does not fold", true); const st0 = store(); st0.list[st0.sel] = v; changed(); } }); PT.ctx(ev, M2); return; }
  if (t.dataset.di != null) { const i = +t.dataset.di; SEL = { t: "door", i }; drawPlan(); M2.push(...[["hinged", "Hinged door"], ["door2", "French door (double)"], ["sliding2", "Sliding door"], ["opening", "Opening"]].map(([k, l]) => ({ label: "Make it: " + l, action: () => { if (k === "hinged") delete u.doors[i].type; else u.doors[i].type = k; changed(); } })), { label: "Flip the hinge", action: () => { const dd = u.doors[i]; dd.hinge = dd.hinge === "end" ? "start" : "end"; changed(); } },
      ...["start", "end"].map((en) => ({ label: en === "start" ? "⇤ Push to the wall" : "Push to the wall ⇥", action: () => { const dd = u.doors[i], st = U.doorStops(u, dd).filter((q) => q.end === en); if (!st.length) return toast("No wall meets this side", true); const at0 = +dd.at || 0; dd.at = st.reduce((m, q) => (Math.abs(q.at - at0) < Math.abs(m.at - at0) ? q : m)).at; changed(); } })), "-", del(() => u.doors.splice(i, 1))); }
  else if (t.dataset.wi != null) { const i = +t.dataset.wi; SEL = { t: "win", i }; drawPlan(); M2.push(del(() => u.windows.splice(i, 1))); }
  else if (t.dataset.fi != null) { const i = +t.dataset.fi; SEL = { t: "fix", i }; drawPlan();
    // the angled wall nearest it: turn it to that wall
    const x0 = u.fixtures[i], c = [+x0.x + +x0.w / 2, +x0.y + +x0.h / 2];
    let near2 = null;
    for (const e of f.edges) { if (!e.angled) continue; const L = e.len || 1, dx = (e.x2 - e.x1) / L, dy = (e.y2 - e.y1) / L, s2 = Math.max(0, Math.min(L, (c[0] - e.x1) * dx + (c[1] - e.y1) * dy)), d = Math.hypot(e.x1 + dx * s2 - c[0], e.y1 + dy * s2 - c[1]); if (d < 2.5 && (!near2 || d < near2.d)) near2 = { d, a: Math.atan2(dy, dx) * 180 / Math.PI }; }
    if (near2) { let a = near2.a; while (a > 45) a -= 90; while (a < -45) a += 90; M2.push({ label: "Turn it to the wall nearby", action: () => { u.fixtures[i].ang = +a.toFixed(3); changed(); } }); }
    if (x0.ang) M2.push({ label: "Square it again", action: () => { delete u.fixtures[i].ang; changed(); } });
    M2.push({ label: "Rotate 90°", action: () => { u.fixtures[i] = U.rotateFixture(u.fixtures[i]); changed(); } }, { label: "Copy", action: () => PT.clip.set("fixture", u.fixtures[i]) }, del(() => u.fixtures.splice(i, 1))); }
  else if (t.dataset.xi != null) { const i = +t.dataset.xi; SEL = { t: "x", i }; drawPlan(); M2.push({ label: "Rotate", action: () => { const e = u.extras[i]; [e.w, e.h] = [e.h, e.w]; changed(); } }, del(() => u.extras.splice(i, 1))); }
  else if (hit) {
    const e = hit.e; SEL = { t: "wall", key: e.key }; drawPlan();
    M2.push({ label: "Add a door here", action: () => placeOpening(hit, "door", 0.8) }, { label: "Add a sliding door here", action: () => placeOpening(hit, "sliding2", Math.min(2.0, e.len - 0.4)) }, { label: "Add a French door here (double)", action: () => placeOpening(hit, "door2", Math.min(1.5, e.len - 0.2)) }, { label: "Add an opening here", action: () => placeOpening(hit, "opening", 0.9) });
    if (e.kind !== "part") M2.push({ label: "Add a window here", action: () => placeOpening(hit, "window", 1.2) }, "-", { label: e.kind === "party" ? "Make it external" : "Make it a party wall", action: () => { const o = u.walls[e.key] = u.walls[e.key] || {}, k = e.kind === "party" ? "ext" : "party", side = (u.partySides || []).includes(e.face) ? "party" : "ext"; if (k === side) delete o.kind; else o.kind = k; changed(); } });
    else M2.push("-", { label: U.isOpen(u, e) ? "Put the wall back" : "Delete the wall", action: () => { const o = u.walls[e.key] = u.walls[e.key] || {}; o.open = !U.isOpen(u, e); changed(); } }, { label: "Join the two rooms", action: () => { const v = U.joinRooms(u, e.a, e.b); if (!v) return toast("These two rooms do not make one rectangle", true); const st0 = store(); st0.list[st0.sel] = v; SEL = null; changed(); } });
  } else if (t.dataset.rid) {
    const P = toPlan(ev), r = u.rooms.find((q) => q.id === t.dataset.rid);
    const sp = (ax) => () => { const v = U.splitRoom(u, r.id, ax, ax === "x" ? P[0] - r.x : P[1] - r.y); if (v === u) return toast("Too near the room's edge", true); const st0 = store(); st0.list[st0.sel] = v; changed(); };
    if (U.isPoly(r)) M2.push({ label: "Select it (drag its corners)", action: () => { SELR = r.id; SEL = null; render(); } });
    else M2.push({ label: "Split │ here", action: sp("x") }, { label: "Split ─ here", action: sp("y") }, { label: "Make it a polygon (drag its corners)", action: () => { const v = JSON.parse(JSON.stringify(u)); U.toPoly(v, r.id); const st0 = store(); st0.list[st0.sel] = v; SELR = r.id; changed(); } });
    if ((u0.dimsHide || []).length) M2.push({ label: `Show the hidden dimensions again (${u0.dimsHide.length})`, action: () => { delete u0.dimsHide; changed(); } });
    const fc = PT.clip.get("fixture"); if (fc) M2.push({ label: "Paste the fitting here", action: () => { const q = fc.data; u.fixtures.push(Object.assign({}, q, { x: +(P[0] - q.w / 2).toFixed(2), y: +(P[1] - q.h / 2).toFixed(2) })); changed(); } });
  } else return;
  void f;
  PT.ctx(ev, M2);
}
function wirePlan() {
  const host = $("#st-uplan"), top = $("#st-ptop");
  let drag = null;
  const planChange = (ev) => {
    const t = ev.target, u = cur(); if (!u) return;
    if (t.dataset.alines != null) { try { localStorage.setItem("lwk-viewer:un-alines", t.value); } catch (e) {} return drawPlan(); }
    if (t.dataset.dims != null) { try { localStorage.setItem("lwk-viewer:un-dims", t.value); } catch (e) {} return drawPlan(); }
    if (t.dataset.ulang != null) { try { localStorage.setItem("lwk-viewer:un-lang", t.value); } catch (e) {} return drawPlan(); }
    if (t.dataset.ulen != null) { try { localStorage.setItem("lwk-viewer:un-len", t.value); } catch (e) {} render(); return drawPlan(); }
    if (t.dataset.roomk != null) { ROOMK = t.value; TOOL = "room"; return drawPlan(); }
    if (t.dataset.xadd != null) { TOOL = t.value ? "x:" + t.value : "select"; SEL = null; return drawPlan(); }
    if (t.dataset.pxw != null || t.dataset.pxh != null) { const e = u.extras[SEL.i]; const v = Math.max(0.2, Math.round((pL(t.value) || 0) * 1000) / 1000); if (t.dataset.pxw != null) e.w = v; else e.h = v; keepArea(e, t.dataset.pxw != null ? "w" : "h"); return changed(); }
    if (t.dataset.pgdu != null && SEL && SEL.t === "guide") { const gd = guidesU(u)[SEL.i]; if (gd) guidesU(u)[SEL.i] = GD.setDist(gd, Math.max(0, pL(t.value) || 0)); return changed(); }
    if (t.dataset.pxfree != null) { const e = u.extras[SEL.i]; if (t.checked) delete e.free; else e.free = true; if (!e.free) keepArea(e, e.h >= e.w ? "w" : "h"); return changed(); }
    if (t.dataset.fixadd != null) { TOOL = t.value ? "fix:" + t.value : "select"; FIXROT = 0; GHOST = null; SEL = null; return drawPlan(); }
    if (t.dataset.pwf != null) { for (const k of selKeys()) { const o = u.walls[k] = u.walls[k] || {}; o.f = t.value; if (t.value === "cw") u.windows = u.windows.filter((w) => !(w.room === k.split(":")[0] && w.side === k.split(":")[1])); } return changed(); }
    if (t.dataset.pwg != null) { for (const k of selKeys()) { const o = u.walls[k] = u.walls[k] || {}, g0 = o.gfa || {}; if (t.value) g0.to = t.value; else delete g0.to; if (g0.to || g0.off) o.gfa = g0; else delete o.gfa; } return changed(); }
    if (t.dataset.pwgo != null) { const v = Math.round(Number(t.value) || 0) / 1000; for (const k of selKeys()) { const o = u.walls[k] = u.walls[k] || {}, g0 = o.gfa || {}; if (v) g0.off = v; else delete g0.off; if (g0.to || g0.off) o.gfa = g0; else delete o.gfa; } return changed(); }
    if (t.dataset.pws != null || t.dataset.pwe != null) {
      const e = U.figures(u).edges.find((q) => q.key === SEL.key); if (!e) return;
      const o = u.walls[SEL.key] = u.walls[SEL.key] || {}, [a, b] = U.solidPart(u, e), v = Math.round((pL(t.value) || 0) * 20) / 20;
      if (t.dataset.pws != null) o.s = Math.max(0, Math.min(v, b - 0.1)); else o.e = Math.min(e.len, Math.max(v, a + 0.1));
      if (o.s === 0) delete o.s; if (o.e != null && Math.abs(o.e - e.len) < 1e-6) delete o.e;
      return changed();
    }
    if (t.dataset.pzw != null || t.dataset.pzh != null) { const z = u.zones[SEL.i]; const v = Math.max(0.3, Math.round((pL(t.value) || 0) * 20) / 20); if (t.dataset.pzw != null) z.w = v; else z.h = v; return changed(); }
    if (t.dataset.pwa != null) { const o = u.walls[SEL.key] = u.walls[SEL.key] || {}; if (t.value) o.align = t.value; else delete o.align; return changed(); }
    if (t.dataset.pwt != null) { for (const k of selKeys()) { const o = u.walls[k] = u.walls[k] || {}; if (t.value === "") delete o.t; else o.t = Math.max(0, pL(t.value)); } return changed(); }
    if (t.dataset.pdt != null) { const dd = u.doors[SEL.i]; if (t.value === "hinged") delete dd.type; else dd.type = t.value; return changed(); }
    if (t.dataset.pdnib != null) { u.doorNib = +t.value || 0; if (!u.doorNib) delete u.doorNib; return changed(); }
    if (t.dataset.pdw != null) { u.doors[SEL.i].w = Math.max(0.5, pL(t.value) || 0.8); return changed(); }
    if (t.dataset.pww != null) { u.windows[SEL.i].w = Math.max(0.3, pL(t.value) || 1); return changed(); }
    if (t.dataset.pfw != null) { u.fixtures[SEL.i].w = Math.max(0.2, pL(t.value) || 0.5); return changed(); }
    if (t.dataset.pfh != null) { u.fixtures[SEL.i].h = Math.max(0.2, pL(t.value) || 0.5); return changed(); }
  };
  host.addEventListener("change", planChange);
  if (top) top.addEventListener("change", (ev) => { if (ON && !INPLACE) planChange(ev); });
  const planClick = (ev) => {
    const t = ev.target.closest("button"); const u = cur(); if (!t || !u) return;
    if (t.dataset.pz) return PZ.barClick(ZM, t, host.getBoundingClientRect(), drawPlan);
    const d = t.dataset;
    if (d.tool) { TOOL = d.tool; SEL = null; PDRAW = null; return drawPlan(); }
    const f = U.figures(u);
    if (d.pw === "clear") { SELW = []; SEL = null; return drawPlan(); }
    if (d.pw && selKeys().length > 1 && (d.pw === "kind-ext" || d.pw === "kind-party" || d.pw === "toggle")) {
      for (const k of selKeys()) {
        const e = f.edges.find((q) => q.key === k); if (!e) continue;
        const o = u.walls[e.key] = u.walls[e.key] || {};
        if (d.pw === "toggle") { if (e.kind === "part") o.open = true; continue; }
        if (e.kind === "part") continue;
        const kk = d.pw.slice(5), side = (u.partySides || []).includes(e.face) ? "party" : "ext";
        if (kk === side) delete o.kind; else o.kind = kk;
      }
      if (d.pw === "toggle") { SEL = null; SELW = []; }
      return changed();
    }
    if (d.pw) {
      const e = f.edges.find((q) => q.key === SEL.key); if (!e) return;
      if (d.pw === "space") {
        const A = u.rooms.find((q) => q.id === e.a), B = u.rooms.find((q) => q.id === e.b); if (!A || !B) return;
        if (U.spaceOf(A) === U.spaceOf(B)) { for (const r of [A, B]) if (r.space && r.space !== r.id) delete r.space; if (!A.space && !B.space) { /* the main one keeps the rest */ } }
        else { const main = (A.kind === "LD" || A.w * A.h >= B.w * B.h) ? A : B, other = main === A ? B : A, sp = U.spaceOf(main), was = U.spaceOf(other); for (const r of u.rooms) if (U.spaceOf(r) === was) r.space = sp; if (main.space === main.id) delete main.space; }
        return changed();
      }
      if (d.pw === "kind-ext" || d.pw === "kind-party") {
        // this wall alone; the same as its side's setting: no override kept
        const k = d.pw.slice(5), o = u.walls[e.key] = u.walls[e.key] || {}, side = (u.partySides || []).includes(e.face) ? "party" : "ext";
        if (k === side) delete o.kind; else o.kind = k;
        return changed();
      }
      if (d.pw === "full") { const o = u.walls[e.key] || {}; delete o.s; delete o.e; return changed(); }
      if (d.pw === "toggle") { const o = u.walls[e.key] = u.walls[e.key] || {}; o.open = !U.isOpen(u, e); return changed(); }
      if (d.pw === "join") { const v = U.joinRooms(u, e.a, e.b); if (!v) return toast("These two rooms do not make one rectangle", true); { const st0 = store(); st0.list[st0.sel] = v; } SEL = null; return changed(); }
      const rs = edgeRoomSide(e);
      if (d.pw === "door") {
        // to a balcony or utility platform: a sliding door, 2 leaves, as wide as the wall allows (to 2.4 m)
        const sl = U.byOutdoor(u, e), dw = sl ? +Math.max(0.8, Math.min(2.4, e.len - 0.4)).toFixed(2) : 0.8;
        const r0 = u.rooms.find((q) => q.id === rs.room);
        const st2 = rs.edge != null ? rs.from : rs.from - (rs.side === "n" || rs.side === "s" ? r0.x : r0.y);
        u.doors.push(Object.assign({ room: rs.room }, where(rs), { at: +(Math.max(0, (e.len - dw) / 2) + st2).toFixed(2), w: dw, hinge: "start", swing: "in" }, sl ? { type: "sliding2" } : {}));
        SEL = { t: "door", i: u.doors.length - 1 }; return changed();
      }
      if (d.pw === "win") { const r = u.rooms.find((q) => q.id === rs.room), ww = Math.min(1.5, e.len - 0.4), st2 = rs.edge != null ? rs.from : rs.from - (rs.side === "n" || rs.side === "s" ? r.x : r.y); u.windows.push(Object.assign({ room: rs.room }, where(rs), { at: +(st2 + (e.len - ww) / 2).toFixed(2), w: +ww.toFixed(2) })); SEL = { t: "win", i: u.windows.length - 1 }; return changed(); }
    }
    if (d.pd) { const dd = u.doors[SEL.i]; if (d.pd === "hinge") dd.hinge = dd.hinge === "end" ? "start" : "end"; if (d.pd === "swing") dd.swing = dd.swing === "out" ? "in" : "out"; if (d.pd === "del") { u.doors.splice(SEL.i, 1); SEL = null; }
      if (d.pd === "pushs" || d.pd === "pushe") { const st = U.doorStops(u, dd).filter((q) => q.end === (d.pd === "pushs" ? "start" : "end")); if (!st.length) return toast("No wall meets this side", true); const at0 = +dd.at || 0; dd.at = st.reduce((m, q) => (Math.abs(q.at - at0) < Math.abs(m.at - at0) ? q : m)).at; }
      return changed(); }
    if (d.pmv) {
      if (d.pmv === "move" || d.pmv === "rotate") { TOOL = d.pmv; MV = null; return drawPlan(); }
      if (d.pmv === "delg") { guidesU(u).splice(SEL.i, 1); SEL = null; return changed(); }
      if (d.pmv === "del") { const by = { x: u.extras, fix: u.fixtures, z: u.zones }; for (const o of selObjs().sort((a, b) => b.i - a.i)) if (by[o.t]) by[o.t].splice(o.i, 1); SEL = null; SELO = []; return changed(); }
    }
    if (d.px) {
      const e = u.extras[SEL.i]; if (!e) return;
      if (d.px === "rot") { [e.w, e.h] = [e.h, e.w]; return changed(); }
      if (d.px === "del") { u.extras.splice(SEL.i, 1); SEL = null; return changed(); }
    }
    if (d.pxp) { const e = u.extras[SEL.i]; if (!e) return; if (e.kind !== "bay") { e.parts = [{ kind: e.kind in PART_LEN ? e.kind : "bal", len: +(Math.max(e.w, e.h)).toFixed(3) }]; e.kind = "bay"; } const L = e.free ? PART_LEN[d.pxp] : U.exactPair(XAREA[d.pxp], e.h >= e.w ? e.w : e.h)[1]; e.parts.push({ kind: d.pxp, len: L }); if (e.h >= e.w) e.h = +(e.h + L).toFixed(3); else e.w = +(e.w + L).toFixed(3); return changed(); }
    if (d.pxd != null) {
      const e = u.extras[SEL.i]; if (!e || e.kind !== "bay") return;
      const [q] = e.parts.splice(+d.pxd, 1), L = +q.len || 0;
      if (!e.parts.length) { u.extras.splice(SEL.i, 1); SEL = null; return changed(); }
      if (e.h >= e.w) e.h = +Math.max(0.3, e.h - L).toFixed(3); else e.w = +Math.max(0.3, e.w - L).toFixed(3);
      return changed();
    }
    if (d.pz2 === "del") { u.zones.splice(SEL.i, 1); SEL = null; return changed(); }
    if (d.pwin === "del") { u.windows.splice(SEL.i, 1); SEL = null; return changed(); }
    if (d.pf === "keep") { const x = u.fixtures[SEL.i]; if (x.fixed) delete x.fixed; else x.fixed = true; return changed(); }
    if (d.pf) { if (d.pf === "rot") u.fixtures[SEL.i] = U.rotateFixture(u.fixtures[SEL.i]); if (d.pf === "del") { u.fixtures.splice(SEL.i, 1); SEL = null; } return changed(); }
  };
  host.addEventListener("click", planClick);
  if (top) top.addEventListener("click", (ev) => { if (ON && !INPLACE && !ev.target.closest("[data-pt]")) planClick(ev); });
  // the top bar's tools, the library dropped onto a wall
  PT.handlers("units", {
    tool: (id) => {
      if (id === "lib") { PT.toggleLibrary(); return drawPlan(); }
      if (id === "undo") return undo(-1);
      if (id === "refurn") { const e2 = window.event; return refurnish(e2 && e2.shiftKey && SELR ? SELR : null); }
      if (id === "redo") return undo(1);
      if (id === "move" || id === "rotate") { TOOL = TOOL === id ? "select" : id; MV = null; if (TOOL !== "select" && !selObjs().length) toast("Select what to " + id + " first: a balcony, UP, A/C platform, fitting or zone (Shift + click for more)", true); return drawPlan(); }
      if (id === "guide" || id === "offset") { TOOL = TOOL === id ? "select" : id; GDRAW = null; SEL = null; return drawPlan(); }
      if (id === "guides") { try { localStorage.setItem("lwk-viewer:un-guides", guidesOnU() ? "off" : "on"); } catch (e) { /* private */ } return drawPlan(); }
      if (id === "brochure") { const st = store(), bt = document.querySelector('[data-pt="brochure"]'), r0 = bt ? bt.getBoundingClientRect() : { left: 400, bottom: 120 }; return PT.ctx({ preventDefault() {}, clientX: r0.left, clientY: r0.bottom + 4 }, [{ label: `Brochure, this unit: ${(cur() || {}).name || "Unit"}`, action: () => brochure([st.sel]) }, { label: `Brochure, all ${st.list.length} units`, action: () => brochure(st.list.map((_, i) => i)) }, "-", { label: "The plan as SVG (clean, the patterns with it)", action: () => exportPlan("svg") }, { label: "The plan as PNG, 2x", action: () => exportPlan("png", 2) }, { label: "The plan as PNG, 3x (print, about 300 dpi at A4)", action: () => exportPlan("png", 3) }, "-", { label: "Unit schedule (Excel): every unit's areas", action: () => unitsXlsx() }]); }
      if (id === "uxlsx") return unitsXlsx();
      if (id === "pview") { const bt = document.querySelector('[data-pt="pview"]'), r0 = bt ? bt.getBoundingClientRect() : { left: 400, bottom: 120 }; return PT.ctx({ preventDefault() {}, clientX: r0.left, clientY: r0.bottom + 4 }, [{ label: PRES ? "✓ Presentation view - click to edit again" : "Presentation view", action: () => { PRES = !PRES; TOOL = "select"; drawPlan(); } }, { label: "Plan style …", action: () => styleCard(r0) }]); }
      if (id === "pstyle") { const bt = document.querySelector('[data-pt="pstyle"]'), r0 = bt ? bt.getBoundingClientRect() : { left: 400, bottom: 120 }; return PSCARD ? closeStyleCard() : styleCard(r0); }
      if (id === "present") { PRES = !PRES; TOOL = "select"; return drawPlan(); }
      TOOL = TOOL === id && id !== "select" ? "select" : id; SEL = null; drawPlan();
    },
    refresh: () => drawPlan(),
    drag: {
      over: (item, ev) => { HOVW = ON ? wallUnder(ev, 0.5) : null; drawPlan(); },
      drop: (item, ev) => { HOVW = null; const hit = ON ? wallUnder(ev, 0.5) : null; if (!hit) { drawPlan(); return toast("Drop it on a wall of the unit", true); } placeOpening(hit, item.id, item.w); },
    },
  });
  host.addEventListener("contextmenu", (ev) => onContext(ev));
  host.addEventListener("mousedown", (ev) => { if (ev.button === 1) ev.preventDefault(); });   // no autoscroll
  host.addEventListener("pointerdown", (ev) => {
    const t = ev.target, u0 = cur(); if (!u0 || ev.target.closest(".un-bar,.un-pop,.pz-bar,.un-dimin")) return;
    // a dimension: type its figure
    // a balcony's distance, or a reference line's: type it
    const xt = ev.button === 0 && C.can() && t.closest && t.closest("[data-xtd],[data-gdu]");
    if (xt) {
      ev.preventDefault(); ev.stopPropagation();
      const uu = ensure(u0);
      if (xt.dataset.xtd != null) { const D = XTD[+xt.dataset.xtd]; if (D) setTimeout(() => dimInput(xt, iL(D.len), (v) => { moveObjs(uu, TD.moveFor(D, v), [SEL]); changed(); }), 0); }
      else { const i = +xt.dataset.gdu, gd = guidesU(uu)[i]; if (gd) setTimeout(() => dimInput(xt, iL(Math.abs(GD.distTo(gd))), (v) => { guidesU(uu)[i] = GD.setDist(gd, v); changed(); }), 0); }
      return;
    }
    const dm = ev.button === 0 && t.closest && t.closest("[data-td],[data-cd],[data-ud]");
    if (dm && C.can()) { ev.preventDefault(); ev.stopPropagation(); setTimeout(() => onDimClick(dm), 0); return; }
    // a second finger: whatever was being dragged goes back, and the two pinch the plan
    if (PZ.down(ZM, ev)) {
      if (drag) { if (drag.u0) { const st0 = store(); st0.list[st0.sel] = drag.u0; } drag = null; LIVE = null; }
      cap(host, ev); ev.preventDefault(); drawPlan(); return;
    }
    // the middle button: pan, whatever is under it
    if (ev.button === 1) { ev.preventDefault(); drag = { kind: "pan", x: ev.clientX, y: ev.clientY, px: ZM.px, py: ZM.py, moved: false }; cap(host, ev); return; }
    if (TOOL === "udim" && ev.button === 0 && C.can()) {
      ev.preventDefault();
      const S0 = ME.snap(toPlan(ev), measureGeo(ensure(u0)), 12 / SC), Pp = S0 && S0.p ? S0.p : S0 && S0.length ? S0 : toPlan(ev);
      if (!UD || !UD.a) { UD = { a: Pp, hover: Pp }; return drawPlan(); }
      if (Math.hypot(Pp[0] - UD.a[0], Pp[1] - UD.a[1]) < 0.05) return;
      (u0.dimsUser = u0.dimsUser || []).push(udNew(UD.a, Pp)); UD = null; return changed();
    }
    if (TOOL === "measure" && ev.button === 0) { ev.preventDefault(); ME.click(MEAS, ME.snap(toPlan(ev), measureGeo(ensure(u0)), 12 / SC)); drawPlan(); return; }
    const u = ensure(u0), f = U.figures(u), P = toPlan(ev), can = C.can();
    if (can && ev.button === 0 && (TOOL === "move" || TOOL === "rotate")) { ev.preventDefault(); return mvClick(u, P, ev); }
    if (can && ev.button === 0 && TOOL === "guide") {
      ev.preventDefault();
      let q = snapU(u, P, null, ev.altKey); if (GDRAW && ev.shiftKey) q = GD.ortho(GDRAW.a, q, 45);
      if (!GDRAW) { GDRAW = { a: q, hover: q }; return drawPlan(); }
      if (Math.hypot(q[0] - GDRAW.a[0], q[1] - GDRAW.a[1]) < 0.02) return;
      guidesU(u).push(GD.through(GDRAW.a, q)); GDRAW = null; SEL = { t: "guide", i: guidesU(u).length - 1 }; return changed();
    }
    if (can && ev.button === 0 && TOOL === "offset") { ev.preventDefault(); return offsetClickU(u, P, ev); }
    // the polygon tool: each click a corner (to the 50 mm grid, or a room's corner or edge near); the first again, or Enter: done
    if (can && TOOL === "poly" && ev.button === 0) {
      ev.preventDefault();
      const Q = snapPoly(u, P, ev.altKey);
      PDRAW = PDRAW || { pts: [], hover: null };
      if (PDRAW.pts.length >= 3 && Math.hypot(Q[0] - PDRAW.pts[0][0], Q[1] - PDRAW.pts[0][1]) * SC < 10) return finishPoly();
      PDRAW.pts.push(Q); return drawPlan();
    }
    if (can && TOOL === "select" && t.dataset.pm != null && SELR) {
      ev.preventDefault();
      const r = u.rooms.find((q) => q.id === SELR), E = r && U.edgeOf(r, +t.dataset.pm); if (!E) return;
      const v = U.insertVertex(u, SELR, +t.dataset.pm, [(E.p[0] + E.q[0]) / 2, (E.p[1] + E.q[1]) / 2]);
      if (v === u) return toast("That edge is too short for another corner", true);
      { const st0 = store(); st0.list[st0.sel] = v; } return changed();
    }
    if (can && TOOL === "select" && t.dataset.pv != null && SELR && ev.button === 0) {
      const r = u.rooms.find((q) => q.id === SELR), P0 = r && U.ptsOf(r)[+t.dataset.pv]; if (!P0) return;
      drag = { kind: "pv", P0, u0: JSON.parse(JSON.stringify(u)), moved: false }; cap(host, ev); ev.preventDefault(); return;
    }
    // tools that click a room or a wall
    if (can && TOOL !== "select") {
      if ((TOOL === "door" || TOOL === "window") && t.dataset.ek) {
        const e = f.edges.find((q) => q.key === t.dataset.ek), rs = e && edgeRoomSide(e);
        if (!e || (TOOL === "window" && e.kind === "part")) return toast("A window goes on an external wall", true);
        const r = u.rooms.find((q) => q.id === rs.room), along = alongOf(r, rs, P).along;
        if (TOOL === "door") { const sl = U.byOutdoor(u, e), dw = sl ? +Math.max(0.8, Math.min(2.4, e.len - 0.4)).toFixed(2) : 0.8; u.doors.push(Object.assign({ room: rs.room }, where(rs), { at: +Math.max(0, along - dw / 2).toFixed(2), w: dw, hinge: "start", swing: "in" }, sl ? { type: "sliding2" } : {})); SEL = { t: "door", i: u.doors.length - 1 }; }
        else { u.windows.push(Object.assign({ room: rs.room }, where(rs), { at: +Math.max(0, along - 0.6).toFixed(2), w: 1.2 })); SEL = { t: "win", i: u.windows.length - 1 }; }
        TOOL = "select"; return changed();
      }
      if (TOOL.startsWith("split") && t.dataset.rid) {
        const r = u.rooms.find((q) => q.id === t.dataset.rid), ax = TOOL === "split-x" ? "x" : "y";
        if (U.isPoly(r)) return toast("Split works on a rectangle room: a polygon gets its corners dragged or added", true);
        const v = U.splitRoom(u, r.id, ax, ax === "x" ? P[0] - r.x : P[1] - r.y);
        if (v === u) return toast("Too near the room's edge", true);
        { const st0 = store(); st0.list[st0.sel] = v; } TOOL = "select"; return changed();
      }
      // the wall clicked: its line, or a window / door in it
      const wi = t.dataset.wi != null ? u.windows[+t.dataset.wi] : t.dataset.di != null ? u.doors[+t.dataset.di] : null;
      const ek = t.dataset.ek || (wi ? wi.room + ":" + wi.side : "");
      if (TOOL.startsWith("x:") && ek) {
        const e = f.edges.find((q) => q.key === ek || (q.kind !== "part" && q.a === wi?.room && q.face === wi?.side && (q.x1 === q.x2 ? P[1] >= q.y1 - 0.05 && P[1] <= q.y2 + 0.05 : P[0] >= q.x1 - 0.05 && P[0] <= q.x2 + 0.05)));
        if (!e || e.kind === "part") return toast("Click an external wall: it goes outside it", true);
        if (e.angled) return toast("A balcony or platform goes on a wall square to the plan", true);
        const k = TOOL.slice(2), X = XADD[k], vert = e.x1 === e.x2;
        const len = X.parts ? X.parts.reduce((s2, q) => s2 + q.len, 0) : X.len, dep = X.depth;
        const out = e.face === "e" || e.face === "s" ? 1 : -1, wallAt = (vert ? e.x1 : e.y1) + out * U.extWallT(u, e) / 2;   // its outer face
        const mid = Math.round(((vert ? P[1] : P[0]) - len / 2) * 20) / 20, lo = vert ? e.y1 : e.x1, hi = vert ? e.y2 : e.x2;
        const a = Math.max(lo - len / 2, Math.min(mid, hi - len / 2));
        const ex = vert ? { x: out > 0 ? wallAt : wallAt - dep, y: a, w: dep, h: len } : { x: a, y: out > 0 ? wallAt : wallAt - dep, w: len, h: dep };
        for (const q of ["x", "y", "w", "h"]) ex[q] = +ex[q].toFixed(3);
        u.extras = u.extras || [];
        const nx2 = Object.assign({ kind: X.parts ? "bay" : k }, ex, X.parts ? { parts: X.parts.map((q) => Object.assign({}, q)) } : {});
        keepArea(nx2, vert ? "w" : "h");   // at its area: balcony 2.0, UP 1.5, A/C 0.8 m²
        u.extras.push(nx2);
        SEL = { t: "x", i: u.extras.length - 1 }; TOOL = "select"; return changed();
      }
      if (TOOL === "room") {
        drag = { kind: "newroom", P0: snapRoom(u, P), P1: null };
        cap(host, ev); ev.preventDefault(); return;
      }
      if (TOOL.startsWith("fix:") && t.dataset.rid) {
        u.fixtures.push(ghostFix(TOOL.slice(4), P));
        SEL = { t: "fix", i: u.fixtures.length - 1 }; TOOL = "select"; GHOST = null; FIXROT = 0; return changed();
      }
      return;
    }
    if (t.dataset.udl != null && can) { const i = +t.dataset.udl, d0 = (u.dimsUser || [])[i]; if (d0) { drag = { kind: "udl", i, P, off0: +d0.off || 0, h: d0.dir !== "v", moved: false }; cap(host, ev); ev.preventDefault(); return; } }
    if (t.dataset.gh && can) {
      const e = f.edges.find((q) => q.key === t.dataset.gh);
      if (e) { drag = { kind: "gh", key: e.key, e, N: faceNormal(e), P, off0: U.faceOff(u, e, "gfa"), base: U.faceOff(u, e, "gfa", true), u0: JSON.parse(JSON.stringify(u)), moved: false }; cap(host, ev); ev.preventDefault(); return; }
    }
    if (t.dataset.fh && can) { const [fi, c] = t.dataset.fh.split(":"); drag = { kind: "fh", i: +fi, c, P, u0: JSON.parse(JSON.stringify(u)), moved: false }; cap(host, ev); ev.preventDefault(); return; }
    if (t.dataset.zh && can) { const [zi, c] = t.dataset.zh.split(":"); drag = { kind: "zh", i: +zi, c, P, u0: JSON.parse(JSON.stringify(u)), moved: false }; }
    else if (t.dataset.gu != null) { const i = +t.dataset.gu; SEL = { t: "guide", i }; if (can) drag = { kind: "guide", i, P, g0: JSON.parse(JSON.stringify(guidesU(u)[i])), u0: JSON.parse(JSON.stringify(u)), moved: false }; drawPlan(); }
    else if ((t.dataset.zi != null || t.dataset.xi != null || t.dataset.fi != null) && (ev.shiftKey || ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); return toggleObj(t.dataset.zi != null ? { t: "z", i: +t.dataset.zi } : t.dataset.xi != null ? { t: "x", i: +t.dataset.xi } : { t: "fix", i: +t.dataset.fi }); }
    else if (t.dataset.zi != null) { if (!inSel("z", +t.dataset.zi)) { SEL = { t: "z", i: +t.dataset.zi }; SELO = []; } if (can) drag = { kind: "zone", i: +t.dataset.zi, P, u0: JSON.parse(JSON.stringify(u)), moved: false }; drawPlan(); }
    else if (t.dataset.xi != null) { if (!inSel("x", +t.dataset.xi)) { SEL = { t: "x", i: +t.dataset.xi }; SELO = []; } if (can) drag = { kind: "x", i: +t.dataset.xi, P, u0: JSON.parse(JSON.stringify(u)), moved: false }; drawPlan(); }
    else if (t.dataset.wend && WENDS && can) { drag = { kind: "wend", key: WENDS.key, end: t.dataset.wend, u0: JSON.parse(JSON.stringify(u)), moved: false }; }
    else if (t.dataset.di != null) { SEL = { t: "door", i: +t.dataset.di }; if (can) drag = { kind: "door", i: +t.dataset.di, P, u0: JSON.parse(JSON.stringify(u)), moved: false }; drawPlan(); }
    else if (t.dataset.wi != null) { SEL = { t: "win", i: +t.dataset.wi }; if (can) drag = { kind: "win", i: +t.dataset.wi, P, u0: JSON.parse(JSON.stringify(u)), moved: false }; drawPlan(); }
    else if (t.dataset.fi != null) { if (!inSel("fix", +t.dataset.fi)) { SEL = { t: "fix", i: +t.dataset.fi }; SELO = []; } if (can) drag = { kind: "fix", i: +t.dataset.fi, P, u0: JSON.parse(JSON.stringify(u)), moved: false }; drawPlan(); }
    else if (t.dataset.ek && (ev.shiftKey || ev.ctrlKey || ev.metaKey)) {
      // add or take out a wall from the selection
      const k = t.dataset.ek, ks = selKeys();
      if (!ks.length) { SEL = { t: "wall", key: k }; SELW = []; }
      else if (ks.includes(k)) { const rest = ks.filter((q) => q !== k); SEL = rest.length ? { t: "wall", key: rest[0] } : null; SELW = rest.slice(1); }
      else SELW = ks.slice(1).concat(k);
      return drawPlan();
    }
    else if (t.dataset.ek) {
      const e = f.edges.find((q) => q.key === t.dataset.ek);
      if (!selKeys().includes(t.dataset.ek)) SELW = [];
      if (can && e) drag = { kind: "wall", e, key: e.key, x: ev.clientX, y: ev.clientY, u0: JSON.parse(JSON.stringify(u)), alt: ev.altKey, moved: false };
      else { SEL = { t: "wall", key: t.dataset.ek }; drawPlan(); }
    } else if (t.dataset.rid) { SELR = t.dataset.rid; SEL = null; render(); return; }
    else if (ev.shiftKey && can) { drag = { kind: "box", P0: P, moved: false }; }
    else { drag = { kind: "pan", x: ev.clientX, y: ev.clientY, px: ZM.px, py: ZM.py, moved: false }; }
    if (drag) { cap(host, ev); ev.preventDefault(); }
  });
  host.addEventListener("pointermove", (ev) => {
    if (PZ.move(ZM, ev, host.getBoundingClientRect())) return drawPlan();
    MOUSEU = toPlan(ev);
    if (!drag && (TOOL === "move" || TOOL === "rotate") && MV && MV.base && cur()) { let q = snapU(cur(), MOUSEU, selObjs(), ev.altKey); if (ev.shiftKey && TOOL === "move") q = orthoAx(MV.base, q); MV.hover = q; if (!drawPlan.raf) drawPlan.raf = requestAnimationFrame(() => { drawPlan.raf = 0; drawPlan(); }); return; }
    if (!drag && TOOL === "guide" && GDRAW && cur()) { let q = snapU(cur(), MOUSEU, null, ev.altKey); if (ev.shiftKey) q = GD.ortho(GDRAW.a, q, 45); GDRAW.hover = q; if (!drawPlan.raf) drawPlan.raf = requestAnimationFrame(() => { drawPlan.raf = 0; drawPlan(); }); return; }
    if (!drag && TOOL.startsWith("fix:") && cur()) { GHOST = toPlan(ev); if (!drawPlan.raf) drawPlan.raf = requestAnimationFrame(() => { drawPlan.raf = 0; drawPlan(); }); return; }
    if (!drag && TOOL === "poly" && cur() && PDRAW && PDRAW.pts.length) { PDRAW.hover = snapPoly(cur(), toPlan(ev), ev.altKey); if (!drawPlan.raf) drawPlan.raf = requestAnimationFrame(() => { drawPlan.raf = 0; drawPlan(); }); return; }
    if (!drag && TOOL === "udim" && cur()) { const S0 = ME.snap(toPlan(ev), measureGeo(ensure(cur())), 12 / SC); UD = Object.assign(UD || {}, { hover: S0 && S0.p ? S0.p : S0 && S0.length ? S0 : toPlan(ev) }); if (!drawPlan.raf) drawPlan.raf = requestAnimationFrame(() => { drawPlan.raf = 0; drawPlan(); }); return; }
    if (!drag && TOOL === "measure" && cur()) { MEAS.hover = ME.snap(toPlan(ev), measureGeo(ensure(cur())), 12 / SC); if (!drawPlan.raf) drawPlan.raf = requestAnimationFrame(() => { drawPlan.raf = 0; drawPlan(); }); return; }
    if (!drag) return;
    if (drag.kind === "pan") {
      const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 4) return;
      drag.moved = true; ZM.px = drag.px + dx; ZM.py = drag.py + dy; return drawPlan();
    }
    const st = store(), P = toPlan(ev);
    if (drag.kind === "udl") {
      const u2 = cur(), d0 = u2 && (u2.dimsUser || [])[drag.i]; if (!d0) return;
      const dd = drag.h ? P[1] - drag.P[1] : P[0] - drag.P[0];
      if (!drag.moved && Math.abs(dd) * SC < 3) return;
      drag.moved = true; d0.off = Math.round((drag.off0 + dd) * 20) / 20; return drawPlan();
    }
    if (drag.kind === "gh") {
      const dist = (P[0] - drag.P[0]) * drag.N[0] + (P[1] - drag.P[1]) * drag.N[1];
      if (!drag.moved && Math.abs(dist) * SC < 3) return;
      drag.moved = true;
      const v = JSON.parse(JSON.stringify(drag.u0)), o = v.walls[drag.key] = v.walls[drag.key] || {}, g0 = Object.assign({}, o.gfa || {});
      const off = Math.round((drag.off0 + dist) * 100) / 100 - drag.base;
      if (Math.abs(off) < 1e-6) delete g0.off; else g0.off = +off.toFixed(3);
      if (g0.to || g0.off) o.gfa = g0; else delete o.gfa;
      st.list[st.sel] = v; return render();
    }
    if (drag.kind === "box") { BOX = [drag.P0[0], drag.P0[1], P[0], P[1]]; drag.moved = Math.hypot(P[0] - drag.P0[0], P[1] - drag.P0[1]) > 0.05; if (!drawPlan.raf) drawPlan.raf = requestAnimationFrame(() => { drawPlan.raf = 0; drawPlan(); }); return; }
    if (drag.kind === "newroom") { drag.P1 = snapRoom(cur(), P); return roomPreview(drag); }
    if (drag.kind === "pv") {
      const Q = snapPoly(drag.u0, P, ev.altKey, drag.P0);
      if (!drag.moved && Math.hypot(Q[0] - drag.P0[0], Q[1] - drag.P0[1]) < 0.02) return;
      const v = U.moveVertex(drag.u0, drag.P0, Q); if (!v) return;
      drag.moved = true; st.list[st.sel] = v; return drawPlan();
    }
    if (drag.kind === "wall" && (drag.e.angled || U.hasPoly(drag.u0))) {
      // along the wall's normal; the room whose edge it is moves it, the rooms meeting it follow
      const e = drag.e, nx = e.nx != null ? e.nx : 0, ny = e.ny != null ? e.ny : 0, dist = ((ev.clientX - drag.x) * nx + (ev.clientY - drag.y) * ny) / SC;
      if (!drag.moved && Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) < 5) return;   // a click (a little jitter) selects, a drag moves
      drag.moved = true;
      st.list[st.sel] = U.moveEdge(drag.u0, e.ri || e.a, e.ei, dist);
      LIVE = { d: Math.round(dist * 200) / 200 };
      return render();
    }
    if (drag.kind === "wall") {
      const e = drag.e, v = e.x1 === e.x2, dist = v ? (ev.clientX - drag.x) / SC : (ev.clientY - drag.y) / SC;
      if (!drag.moved && Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) < 5) return;   // a click (a little jitter) selects, a drag moves
      drag.moved = true;
      // this wall only (a room beside it longer than the wall steps); Alt: the whole line it is aligned with
      st.list[st.sel] = drag.alt ? U.moveLine(drag.u0, v ? "x" : "y", v ? e.x1 : e.y1, dist, null, null, null)
        : U.moveWall(drag.u0, v ? "x" : "y", v ? e.x1 : e.y1, dist, [e.a, e.b].filter(Boolean), v ? Math.min(e.y1, e.y2) : Math.min(e.x1, e.x2), v ? Math.max(e.y1, e.y2) : Math.max(e.x1, e.x2));
      LIVE = { axis: v ? "x" : "y", at: (v ? e.x1 : e.y1) + Math.round(dist * 20) / 20, d: Math.round(dist * 20) / 20 };
      return render();
    }
    if (drag.kind === "wend") {
      const v = JSON.parse(JSON.stringify(drag.u0)), e = U.figures(v).edges.find((q) => q.key === drag.key); if (!e) return;
      const along = Math.round((((P[0] - e.x1) * (e.x2 - e.x1) + (P[1] - e.y1) * (e.y2 - e.y1)) / (e.len || 1)) * 20) / 20, [a, b] = U.solidPart(v, e), o = v.walls[e.key] = v.walls[e.key] || {};
      if (drag.end === "s") o.s = Math.max(0, Math.min(along, b - 0.1)); else o.e = Math.min(e.len, Math.max(along, a + 0.1));
      if (o.s === 0) delete o.s; if (o.e != null && Math.abs(o.e - e.len) < 1e-6) delete o.e;
      drag.moved = true; st.list[st.sel] = v; return drawPlan();
    }
    const dx = P[0] - drag.P[0], dy = P[1] - drag.P[1];
    if (Math.hypot(dx, dy) < 0.03 && !drag.moved) return;
    drag.moved = true;
    const v = JSON.parse(JSON.stringify(drag.u0)), snapv = (q) => Math.round(q * 20) / 20;
    if (drag.kind === "door" || drag.kind === "win") {
      const o = (drag.kind === "door" ? v.doors : v.windows)[drag.i], r = v.rooms.find((q) => q.id === o.room);
      const E2 = o.edge != null && U.isPoly(r) ? U.edgeOf(r, o.edge) : null;
      const L = E2 ? E2.len : o.side === "n" || o.side === "s" ? r.w : r.h, delta = E2 ? dx * E2.d[0] + dy * E2.d[1] : o.side === "n" || o.side === "s" ? dx : dy;
      const raw = (+o.at || 0) + delta, sn = drag.kind === "door" && !ev.altKey ? U.snapDoorAt(v, o, raw) : null;
      o.at = Math.max(0, Math.min(L - (+o.w || 0.8), sn != null ? sn : snapv(raw)));
    } else if (drag.kind === "fix") {
      // to the wall lines, the balconies' and the other fittings' edges and the reference lines near (0.15 m), else 10 mm (Alt: free 10 mm)
      const x = v.fixtures[drag.i], x0 = drag.u0.fixtures[drag.i], { xs, ys } = snapLines(v), moving = new Set(selObjs().map(selKey));
      for (const [k, q] of [...(v.extras || []).map((q, k) => ["x:" + k, q]), ...v.fixtures.map((q, k) => ["fix:" + k, q])]) if (!moving.has(k) && k !== "fix:" + drag.i) { xs.push(+q.x, +q.x + +q.w); ys.push(+q.y, +q.y + +q.h); }
      const r2 = (q) => Math.round(q * 100) / 100, sn = (p, w, L) => { let b = null; for (const a of L) for (const c of [a - p, a - (p + w)]) if (Math.abs(c) <= 0.15 && (b == null || Math.abs(c) < Math.abs(b))) b = c; return ev.altKey || b == null ? r2(p) : +(p + b).toFixed(4); };
      x.x = sn(+x0.x + dx, +x.w, xs); x.y = sn(+x0.y + dy, +x.h, ys); if (FURN.has(x.kind)) x.fixed = true; /* moved by hand: kept when the furniture is re-arranged */
      moveObjs(v, [x.x - x0.x, x.y - x0.y], selObjs().filter((o) => !(o.t === "fix" && o.i === drag.i)));
    }
    else if (drag.kind === "guide") {
      // a reference line across: through the point it snaps to
      const g0 = drag.g0, off0 = GD.side(g0.a, g0.b, drag.P), keep = v.guides; v.guides = keep.filter((_, k) => k !== drag.i);
      const q = snapU(v, P, null, ev.altKey); v.guides = keep;
      v.guides[drag.i] = GD.moveBy(g0, GD.side(g0.a, g0.b, q) - off0);
    }
    else if (drag.kind === "fh") {
      // one edge of a fitting pulled: the other stays; to a wall face or centre line near (0.15 m), else 10 mm
      const x = v.fixtures[drag.i], B = fixBox(x), { xs, ys } = snapLines(v), c = drag.c;
      const s1 = (p, L) => { let b = null; for (const a of L) if (Math.abs(a - p) <= 0.15 && (b == null || Math.abs(a - p) < Math.abs(b - p))) b = a; return ev.altKey || b == null ? Math.round(p * 100) / 100 : +b.toFixed(3); };
      if (c === "w") B.x0 = Math.min(B.x1 - 0.2, s1(B.x0 + dx, xs)); if (c === "e") B.x1 = Math.max(B.x0 + 0.2, s1(B.x1 + dx, xs));
      if (c === "n") B.y0 = Math.min(B.y1 - 0.2, s1(B.y0 + dy, ys)); if (c === "s") B.y1 = Math.max(B.y0 + 0.2, s1(B.y1 + dy, ys));
      const bw = +(B.x1 - B.x0).toFixed(3), bh = +(B.y1 - B.y0).toFixed(3), cx = (B.x0 + B.x1) / 2, cy = (B.y0 + B.y1) / 2;
      x.w = bw; x.h = bh; x.x = +(cx - x.w / 2).toFixed(3); x.y = +(cy - x.h / 2).toFixed(3);
    }
    else if (drag.kind === "zone" || drag.kind === "zh") {
      // a zone: moved or a corner pulled, to the wall lines near (0.25 m) or the 50 mm grid; no room changes
      const z = v.zones[drag.i], { xs, ys } = snapLines(v);
      const s1 = (p, L) => { let b = null; for (const a of L) if (Math.abs(a - p) <= 0.25 && (b == null || Math.abs(a - p) < Math.abs(b - p))) b = a; return ev.altKey || b == null ? snapv(p) : +b.toFixed(3); };
      if (drag.kind === "zone") { const z0 = drag.u0.zones[drag.i], sn = (p, w, L) => { let b = null; for (const a of L) for (const c of [a - p, a - (p + w)]) if (Math.abs(c) <= 0.25 && (b == null || Math.abs(c) < Math.abs(b))) b = c; return ev.altKey || b == null ? snapv(p) : +(p + b).toFixed(3); }; z.x = sn(z.x + dx, z.w, xs); z.y = sn(z.y + dy, z.h, ys); moveObjs(v, [z.x - z0.x, z.y - z0.y], selObjs().filter((o) => !(o.t === "z" && o.i === drag.i))); }
      else {
        let x0 = z.x, y0 = z.y, x1 = z.x + z.w, y1 = z.y + z.h;
        if (drag.c.includes("w")) x0 = s1(x0 + dx, xs); else if (drag.c.includes("e")) x1 = s1(x1 + dx, xs);
        if (drag.c.includes("n")) y0 = s1(y0 + dy, ys); else if (drag.c.includes("s")) y1 = s1(y1 + dy, ys);
        if (x1 - x0 >= 0.3 && y1 - y0 >= 0.3) Object.assign(z, { x: +x0.toFixed(3), y: +y0.toFixed(3), w: +(x1 - x0).toFixed(3), h: +(y1 - y0).toFixed(3) });
      }
    }
    else if (drag.kind === "x") {
      // a balcony / UP / bay: to the wall lines near (0.25 m), else the 50 mm grid
      // to the rooms' lines, the external walls' outer faces, the other balconies / UPs / A/C platforms (edge to edge) and the
      // reference lines near (0.25 m), exactly; else 10 mm (Alt: free, 10 mm); the rest of the selection with it
      const x = v.extras[drag.i], x0 = drag.u0.extras[drag.i], xs = [], ys = [], moving = new Set(selObjs().map(selKey));
      for (const r of v.rooms) { xs.push(r.x, r.x + r.w); ys.push(r.y, r.y + r.h); }
      for (const e of U.edges(v)) if (e.kind === "ext") { const t = U.extWallT(v, e) / 2; if (e.x1 === e.x2) xs.push(e.x1 + (e.face === "e" ? t : -t)); else ys.push(e.y1 + (e.face === "s" ? t : -t)); }
      (v.extras || []).forEach((q, k) => { if (k !== drag.i && !moving.has("x:" + k)) { xs.push(+q.x, +q.x + +q.w); ys.push(+q.y, +q.y + +q.h); } });
      if (guidesOnU()) for (const gd of v.guides || []) { if (Math.abs(gd.a[0] - gd.b[0]) < 1e-6) xs.push(gd.a[0]); else if (Math.abs(gd.a[1] - gd.b[1]) < 1e-6) ys.push(gd.a[1]); }
      const r2 = (q) => Math.round(q * 100) / 100;
      const sn = (p, w, L) => { let b = null; for (const a of L) for (const c of [a - p, a - (p + w)]) if (Math.abs(c) <= 0.25 && (b == null || Math.abs(c) < Math.abs(b))) b = c; return b != null ? +(p + b).toFixed(4) : r2(p); };
      x.x = ev.altKey ? r2(+x0.x + dx) : sn(+x0.x + dx, +x.w, xs); x.y = ev.altKey ? r2(+x0.y + dy) : sn(+x0.y + dy, +x.h, ys);
      moveObjs(v, [x.x - x0.x, x.y - x0.y], selObjs().filter((o) => !(o.t === "x" && o.i === drag.i)));
    }
    st.list[st.sel] = v;
    drawPlan();
  });
  const end = () => {
    if (!drag) return;
    const d = drag; drag = null; LIVE = null;
    if (d.kind === "pan") { if (!d.moved) SEL = null; return drawPlan(); }
    if (d.kind === "newroom") {
      const u = cur(); if (!u || !d.P1) return drawPlan();
      const rect = { x: Math.min(d.P0[0], d.P1[0]), y: Math.min(d.P0[1], d.P1[1]), w: Math.abs(d.P1[0] - d.P0[0]), h: Math.abs(d.P1[1] - d.P0[1]) };
      if (rect.w < 0.05 && rect.h < 0.05) return drawPlan();
      if (ROOMK === "OKIT" || ROOMK === "KIT") {
        if (rect.w < 0.3 || rect.h < 0.3) return drawPlan();
        const q = (a) => Math.round(a * 20) / 20;
        (u.zones = u.zones || []).push({ kind: ROOMK, x: q(rect.x), y: q(rect.y), w: q(rect.w), h: q(rect.h) });
        SEL = { t: "z", i: u.zones.length - 1 }; return changed();
      }
      const v = U.addRoom(u, rect, ROOMK);
      if (!v) { toast("A room is at least 0.6 × 0.6 m and does not overlap another room", true); return drawPlan(); }
      const nr = v.rooms[v.rooms.length - 1];
      if (Array.isArray(v.fixtures)) v.fixtures.push(...U.genFixtures({ rooms: [nr] }));
      { const st0 = store(); st0.list[st0.sel] = v; }
      SELR = nr.id; SEL = null;
      return changed();
    }
    if (d.kind === "wall" && !d.moved) { if (!(SEL && SEL.t === "wall" && selKeys().includes(d.key) && SELW.length)) { SEL = { t: "wall", key: d.key }; SELW = []; } else SEL = { t: "wall", key: d.key }; return drawPlan(); }
    if (d.kind === "box") {
      const B = BOX; BOX = null; if (!B || !d.moved) return drawPlan();
      const x0 = Math.min(B[0], B[2]), x1 = Math.max(B[0], B[2]), y0 = Math.min(B[1], B[3]), y1 = Math.max(B[1], B[3]);
      const inB = (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
      // every wall the box takes in or crosses: a point along it inside
      const hit = U.figures(cur()).edges.filter((e) => { for (let k = 0; k <= 20; k++) { const q = k / 20; if (inB(e.x1 + (e.x2 - e.x1) * q, e.y1 + (e.y2 - e.y1) * q)) return true; } return false; }).map((e) => e.key);
      const u2 = cur(), inBox = (q) => { const P2 = rectPts(q); return P2.every((p) => inB(p[0], p[1])); };
      const objs = [...(u2.extras || []).map((q, i) => (inBox(q) ? { t: "x", i } : null)), ...u2.fixtures.map((q, i) => (inBox(q) ? { t: "fix", i } : null)), ...(u2.zones || []).map((q, i) => (inBox(q) ? { t: "z", i } : null))].filter(Boolean);
      if (objs.length) { const L0 = selObjs(), all = [...L0, ...objs.filter((o) => !L0.some((q) => selKey(q) === selKey(o)))]; SEL = { t: all[0].t, i: all[0].i }; SELO = all.slice(1).map((o) => ({ t: o.t, i: o.i, of: selKey(SEL) })); SELW = []; return drawPlan(); }
      const ks = [...new Set(selKeys().concat(hit))];
      if (ks.length) { SEL = { t: "wall", key: ks[0] }; SELW = ks.slice(1); }
      return drawPlan();
    }
    if (d.moved) changed(); else drawPlan();
  };
  host.addEventListener("pointerup", (ev) => { PZ.up(ZM, ev); end(); });
  host.addEventListener("pointercancel", (ev) => { PZ.up(ZM, ev); end(); });
  host.addEventListener("wheel", (ev) => {
    if (ev.target.closest(".un-pop,.un-bar,.pz-bar")) return;
    ev.preventDefault(); if (PZ.wheel(ZM, ev, host.getBoundingClientRect())) drawPlan();
  }, { passive: false });
  document.addEventListener("keydown", (ev) => {
    if (!ON || INPLACE || ev.ctrlKey || ev.metaKey || (ev.target.closest && ev.target.closest("input,select,textarea"))) return;
    if ((TOOL === "move" || TOOL === "rotate") && mvKey(ev)) { ev.preventDefault(); ev.stopImmediatePropagation(); }
  }, true);
  document.addEventListener("keydown", (ev) => {
    if (!ON || ev.target.closest("input,select,textarea")) return;
    if (ev.key === "Escape" && (MV || GDRAW || TOOL === "move" || TOOL === "rotate" || TOOL === "guide" || TOOL === "offset")) { const had = MV && MV.base || GDRAW; MV = null; GDRAW = null; if (!had) TOOL = "select"; return drawPlan(); }
    if (TOOL === "poly" && PDRAW && (ev.key === "Enter" || ev.key === "Backspace")) { ev.preventDefault(); if (ev.key === "Enter") return finishPoly(); PDRAW.pts.pop(); return drawPlan(); }
    if (ev.key === "Escape" && PDRAW) { PDRAW = null; return drawPlan(); }
    if (ev.key === "Escape" && TOOL === "udim" && UD && UD.a) { UD = null; return drawPlan(); }
    if (ev.key === "Escape") { if (TOOL === "measure" && (MEAS.a || MEAS.list.length)) { if (MEAS.a) MEAS.a = null; else ME.clear(MEAS); return drawPlan(); } TOOL = "select"; SEL = null; drawPlan(); }
    const u = cur(); if (!u || !C.can()) return;
    // Space (as in Revit): turn what is about to be placed, or the selected: a fitting 90°, a door's swing round its four ways
    if ((ev.key === " " || ev.key.toLowerCase() === "r") && TOOL.startsWith("fix:") && !ev.ctrlKey && !ev.metaKey) { ev.preventDefault(); FIXROT = (FIXROT + 1) % 4; return drawPlan(); }
    if (!SEL) return;
    // the arrows nudge the selected 10 mm (Shift: 100 mm)
    const ar = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key];
    if (ar && selObjs().length) { ev.preventDefault(); const st2 = ev.shiftKey ? 0.1 : 0.01; moveObjs(u, [ar[0] * st2, ar[1] * st2]); return changed(); }
    if (ar && SEL.t === "guide" && guidesU(u)[SEL.i]) { ev.preventDefault(); const gd = guidesU(u)[SEL.i], L2 = Math.hypot(gd.b[0] - gd.a[0], gd.b[1] - gd.a[1]) || 1, st2 = ev.shiftKey ? 0.1 : 0.01; guidesU(u)[SEL.i] = GD.moveBy(gd, (ar[0] * -(gd.b[1] - gd.a[1]) + ar[1] * (gd.b[0] - gd.a[0])) / L2 * st2); return changed(); }
    if ((ev.key === "Delete" || ev.key === "Backspace") && (SEL.t === "guide" || selObjs().length > 1)) {
      if (SEL.t === "guide") guidesU(u).splice(SEL.i, 1);
      else { const by = { x: u.extras, fix: u.fixtures, z: u.zones }; for (const o of selObjs().sort((a, b) => b.i - a.i)) if (by[o.t]) by[o.t].splice(o.i, 1); }
      SEL = null; SELO = []; return changed();
    }
    if (ev.key === " " && !ev.ctrlKey && !ev.metaKey) {
      if (SEL.t === "fix") { ev.preventDefault(); u.fixtures[SEL.i] = U.rotateFixture(u.fixtures[SEL.i]); return changed(); }
      if (SEL.t === "x") { ev.preventDefault(); const e = u.extras[SEL.i]; [e.w, e.h] = [e.h, e.w]; return changed(); }
      if (SEL.t === "door") { ev.preventDefault(); const dd = u.doors[SEL.i], k = (dd.hinge === "end" ? 1 : 0) + (dd.swing === "out" ? 2 : 0), n2 = [1, 3, 0, 2][k]; dd.hinge = n2 & 1 ? "end" : "start"; dd.swing = n2 & 2 ? "out" : "in"; return changed(); }
    }
    if (ev.key === "Delete" || ev.key === "Backspace") {
      if (SEL.t === "door") u.doors.splice(SEL.i, 1); else if (SEL.t === "win") u.windows.splice(SEL.i, 1); else if (SEL.t === "fix") u.fixtures.splice(SEL.i, 1); else if (SEL.t === "x") u.extras.splice(SEL.i, 1); else if (SEL.t === "z") u.zones.splice(SEL.i, 1);
      else if (SEL.t === "wall") { for (const k of selKeys()) { const e = U.figures(u).edges.find((q) => q.key === k); if (e && (e.kind === "part" || selKeys().length === 1)) (u.walls[k] = u.walls[k] || {}).open = true; } }
      SEL = null; SELW = []; changed();
    }
    if (ev.key.toLowerCase() === "r" && SEL.t === "x") { const e = u.extras[SEL.i]; [e.w, e.h] = [e.h, e.w]; changed(); }
    if (ev.key.toLowerCase() === "r" && SEL.t === "fix") { u.fixtures[SEL.i] = U.rotateFixture(u.fixtures[SEL.i]); changed(); }
    if (ev.key.toLowerCase() === "f" && SEL.t === "door") { const dd = u.doors[SEL.i]; dd.hinge = dd.hinge === "end" ? "start" : "end"; changed(); }
  });
  window.addEventListener("resize", () => ON && drawPlan());
}
/* for the browser tests: the plan's view */
export const _view = () => ({ SC, OX, OY, BX, BY, SEL, SELO, TOOL, GDRAW });
