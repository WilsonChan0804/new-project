/* The sheet register (Excel): an uploaded set's sheet numbers and names
   changed from a table - this set's own register filled in (matched by
   sheet), or someone's drawing list applied in the order the Sheets list
   shows. Sheets from Revit are renamed in Revit. The server works out the
   changes (POST .../register/preview) and makes them at once (.../apply). */

const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* What a preview says, for the card: counts and one line per sheet. Pure. */
export function summary(res) {
  const plan = (res && res.plan) || [];
  const by = (st) => plan.filter((p) => p.status === st);
  const ok = by("ok"), clash = by("clash"), same = by("unchanged");
  const notes = [];
  if (res && res.mode === "order") {
    if (res.extra_rows) notes.push(`The table has ${res.extra_rows} row(s) more than the set has sheets: they are left out.`);
    if (res.rows < res.sheets) notes.push(`The table has ${res.rows} row(s) for ${res.sheets} sheets: the last ${res.sheets - res.rows} keep their numbers and names.`);
  }
  for (const u of (res && res.unmatched) || []) {
    notes.push(u.why === "revit" ? `${u.cur || u.number}: a sheet from Revit - rename it in Revit.` : `${u.cur || u.number || "A row"}: no sheet of this set has this number.`);
  }
  const line = (p) => ({ key: p.key, status: p.status, why: p.why || "",
    from: p.from.number + (p.from.name ? " - " + p.from.name : ""),
    to: p.to.number + (p.to.name ? " - " + p.to.name : ""),
    toNum: p.to.number, toName: p.to.name,
    numChanged: p.to.number !== p.from.number, nameChanged: p.to.name !== p.from.name });
  return { changes: ok.length, clashes: clash.length, unchanged: same.length, notes,
    lines: clash.concat(ok).map(line), same: same.map(line),
    headline: !plan.length ? "No sheets in this set."
      : `${ok.length} sheet(s) to rename` + (clash.length ? `, ${clash.length} with a number already used` : "") + (same.length ? `, ${same.length} unchanged` : "") + "." };
}

function readB64(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] || "");
    r.onerror = () => reject(new Error("Could not read the file"));
    r.readAsDataURL(file);
  });
}

/* The card. ctx: { set, numbers() (the list's order now), headers(), dialog,
   status(msg), done(result) }. */
function style() {
  if (document.getElementById("sr-style")) return;
  const st = document.createElement("style");
  st.id = "sr-style";
  st.textContent = `.cad.sr-card{width:min(760px,100%)}
  .sr-step{margin:10px 0;display:flex;flex-wrap:wrap;gap:6px;align-items:baseline}
  .sr-modes{flex-basis:100%;display:grid;gap:4px;margin:4px 0 6px 18px}
  .sr-modes label{display:flex;gap:6px;align-items:baseline;font-weight:normal}
  .sr-modes input{width:auto;flex:none;margin:0}
  .sr-tab input{width:auto;margin:0}
  .sr-step input[type=file]{margin-left:18px}
  .sr-prev{border-top:1px solid var(--line,#e5e7eb);padding-top:8px;margin-top:6px}
  .sr-head{font-weight:600;margin-bottom:4px}
  .sr-notes{margin:4px 0 6px 18px;padding:0;color:#9a5b00;font-size:12px}
  .sr-tab{max-height:300px;overflow:auto;border:1px solid var(--line,#e5e7eb);border-radius:6px}
  .sr-tab table{border-collapse:collapse;width:100%;font-size:12px}
  .sr-tab td{padding:3px 6px;border-bottom:1px solid var(--line,#eef0f3);vertical-align:top}
  .sr-tab td:nth-child(1){width:20px}.sr-tab td:nth-child(3){width:14px;color:#888}
  .sr-clash{background:#fff4e0}.sr-clash td:first-child{color:#b45309}
  .sr-why{color:#b45309;font-size:11px}
  .sr-unchanged td{color:#777}
  .sr-bad{color:#b42318;margin:4px 0}
  details summary{cursor:pointer;margin:6px 0;font-size:12px;color:#555}`;
  document.head.appendChild(st);
}

export async function openRegister(ctx) {
  style();
  const d = ctx.dialog(`<h3>Sheet register (Excel): ${esc(ctx.set)}</h3>
    <div class="muted" style="font-size:12px">Renumber and rename this set's sheets from a table. Sheets from Revit are renamed in Revit.</div>
    <div class="sr-step"><b>1.</b> <button type="button" data-a="dl">Download this set's register</button>
      <small class="muted">The sheets in the list's order: fill in <b>New Sheet No.</b> and <b>New Sheet Name</b> (an empty cell keeps it).</small></div>
    <div class="sr-step"><b>2.</b> Upload the filled register, or any drawing list (.xlsx or .csv):
      <div class="sr-modes"><label><input type="radio" name="sr-mode" value="match" checked> <b>Match by sheet</b> <small class="muted">- this set's register: each row finds its sheet</small></label>
      <label><input type="radio" name="sr-mode" value="order"> <b>Apply in the list's order</b> <small class="muted">- an outside table: row 1 to the first sheet as the list shows it now, row 2 to the second ... (reorder the list first if needed)</small></label></div>
      <input type="file" data-a="file" accept=".xlsx,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv"></div>
    <div class="sr-prev" hidden></div>
    <div class="cad-foot"><button type="button" data-a="cancel">Close</button><button type="button" class="pri" data-a="apply" disabled>Apply</button></div>`);
  d.querySelector(".cad").classList.add("sr-card");
  const $ = (s) => d.querySelector(s);
  const H = () => Object.assign({ "content-type": "application/json" }, ctx.headers());
  let last = null, file64 = "";
  const body = (extra) => Object.assign({ set: ctx.set, numbers: ctx.numbers(), mode: d.querySelector("[name=sr-mode]:checked").value, file: file64 }, extra || {});
  const call = async (url, b) => {
    const res = await fetch(url, { method: "POST", headers: H(), body: JSON.stringify(b) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j.detail || "HTTP " + res.status);
    return j;
  };
  const paint = (res) => {
    last = res;
    const s = summary(res), box = $(".sr-prev");
    box.hidden = false;
    const row = (l) => `<tr class="sr-${l.status}"><td>${l.status === "ok" ? `<input type="checkbox" data-k="${esc(l.key)}" checked>` : "&#9888;"}</td>`
      + `<td>${esc(l.from)}</td><td>&rarr;</td><td>${l.numChanged ? `<b>${esc(l.toNum)}</b>` : esc(l.toNum)}${l.toName ? " - " + (l.nameChanged ? `<b>${esc(l.toName)}</b>` : esc(l.toName)) : ""}`
      + `${l.why ? `<div class="sr-why">${esc(l.why)}</div>` : ""}</td></tr>`;
    box.innerHTML = `<div class="sr-head">${esc(s.headline)}</div>`
      + (s.notes.length ? `<ul class="sr-notes">${s.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : "")
      + (s.lines.length ? `<div class="sr-tab"><table>${s.lines.map(row).join("")}</table></div>` : "")
      + (s.same.length ? `<details><summary>${s.same.length} unchanged</summary><div class="sr-tab"><table>${s.same.map(row).join("")}</table></div></details>` : "");
    const ap = $("[data-a=apply]");
    const n = () => box.querySelectorAll("input[data-k]:checked").length;
    const label = () => { ap.disabled = !n(); ap.textContent = n() ? `Apply ${n()} change(s)` : "Apply"; };
    box.onchange = label; label();
  };
  const preview = async () => {
    if (!file64) return;
    $(".sr-prev").hidden = false; $(".sr-prev").textContent = "Reading the table ...";
    try { paint(await call("/api/import/sheets/register/preview", body())); }
    catch (e) { last = null; $(".sr-prev").innerHTML = `<div class="sr-bad">${esc(e.message)}</div>`; $("[data-a=apply]").disabled = true; }
  };
  $("[data-a=file]").onchange = async (ev) => {
    const f = ev.target.files[0]; if (!f) return;
    try { file64 = await readB64(f); } catch (e) { ctx.status(e.message); return; }
    preview();
  };
  d.querySelectorAll("[name=sr-mode]").forEach((r) => { r.onchange = preview; });
  return new Promise((resolve) => {
    const close = (v) => { d.remove(); resolve(v); };
    d.addEventListener("keydown", (ev) => { if (ev.key === "Escape") close(null); });
    $("[data-a=cancel]").onclick = () => close(null);
    $("[data-a=dl]").onclick = async () => {
      try {
        const res = await fetch("/api/import/sheets/register.xlsx", { method: "POST", headers: H(), body: JSON.stringify({ set: ctx.set, numbers: ctx.numbers() }) });
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).detail || "HTTP " + res.status);
        const a = document.createElement("a");
        a.href = URL.createObjectURL(await res.blob());
        a.download = `Sheet register - ${ctx.set}.xlsx`;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      } catch (e) { ctx.status("Register not downloaded: " + e.message); }
    };
    $("[data-a=apply]").onclick = async () => {
      if (!last) return;
      const keys = [...d.querySelectorAll(".sr-prev input[data-k]:checked")].map((x) => x.dataset.k);
      const ap = $("[data-a=apply]"); ap.disabled = true; ap.textContent = "Renaming ...";
      try {
        const r = await call("/api/import/sheets/register/apply", body({ keys }));
        close(r);
        ctx.done(r);
      } catch (e) {
        ap.textContent = "Apply"; ap.disabled = false;
        $(".sr-prev").insertAdjacentHTML("afterbegin", `<div class="sr-bad">Not renamed: ${esc(e.message)}</div>`);
      }
    };
  });
}
