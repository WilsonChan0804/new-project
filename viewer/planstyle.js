/* The project's plan style: how the walls are hatched by material, the rooms' fills and the line weights, used on
 * 3 · Units, 4 · Floors, the brochure and the exports (study.unitsStyle). A style is a preset with its own changes on top:
 *   { preset, mat: { rc|blk|pc: { pat, color, bg, scale } }, rooms: "warm" | "cream" | "soft" | "grey" | "none", weights: { cut, furn, dims } }
 * The patterns are drawn in screen units (px), so a hatch reads the same at any zoom, as in CAD paper space. */

export const PATTERNS = {
  solid: "Solid",
  diag: "Diagonal (ANSI31)",
  dense: "Dense diagonal",
  cross: "Cross-hatch (ANSI37)",
  conc: "Concrete (AR-CONC)",
  brick: "Brick (AR-B816)",
  insul: "Insulation",
  dots: "Dots",
  dash: "Diagonal and dashed",
  none: "Outline only",
};
export const MATS = { rc: "RC (structure)", blk: "Block / partition", pc: "Precast façade" };
export const ROOMSETS = {
  warm: { label: "Warm (working)", LD: "#fbf3d5", MBR: "#fbf3d5", BR: "#fbf3d5", STUDY: "#fbf3d5", BATH: "#eef6f4", ENS: "#eef6f4", LOBBY: "#fbf3d5", OKIT: "#fbf3d5", KIT: "#f9efd8", STORE: "#f3f1ea" },
  cream: { label: "Cream", LD: "#fbf7ec", MBR: "#fbf7ec", BR: "#fbf7ec", STUDY: "#fbf7ec", BATH: "#f1f5f6", ENS: "#f1f5f6", LOBBY: "#fbf7ec", OKIT: "#fbf7ec", KIT: "#f8f2e6", STORE: "#f4f2ed" },
  soft: { label: "Soft, by room type", LD: "#f3eee5", MBR: "#ece9f1", BR: "#e9eef0", STUDY: "#eef0e7", BATH: "#e3eef2", ENS: "#e3eef2", LOBBY: "#f4f2ee", OKIT: "#f4ebe1", KIT: "#f4ebe1", STORE: "#efede9" },
  grey: { label: "Light grey", LD: "#f4f4f4", MBR: "#f4f4f4", BR: "#f4f4f4", STUDY: "#f4f4f4", BATH: "#ececec", ENS: "#ececec", LOBBY: "#f4f4f4", OKIT: "#f4f4f4", KIT: "#efefef", STORE: "#efefef" },
  none: { label: "None (white)" },
};
export const PRESETS = {
  working: {
    label: "Working (hatched)",
    mat: { rc: { pat: "diag", color: "#5c6166", bg: "#8b9096", scale: 1 }, blk: { pat: "diag", color: "#4a4f55", bg: "#ffffff", scale: 0.9 }, pc: { pat: "dash", color: "#4a4f55", bg: "#ffffff", scale: 1.4 } },
    rooms: "warm", weights: { cut: 1, furn: 1, dims: 1 }, ink: "#111111", furnInk: "#2a2f35",
  },
  brochure: {
    label: "Sales brochure",
    mat: { rc: { pat: "solid", color: "#1f2226", bg: "#ffffff", scale: 1 }, blk: { pat: "solid", color: "#c9cbce", bg: "#ffffff", scale: 1 }, pc: { pat: "solid", color: "#6d7177", bg: "#ffffff", scale: 1 } },
    rooms: "cream", weights: { cut: 1.15, furn: 0.8, dims: 0.8 }, ink: "#111111", furnInk: "#4a4f55",
  },
  rayon: {
    label: "Rayon-like (soft poché)",
    mat: { rc: { pat: "solid", color: "#3a3e44", bg: "#ffffff", scale: 1 }, blk: { pat: "solid", color: "#a9adb2", bg: "#ffffff", scale: 1 }, pc: { pat: "dots", color: "#3a3e44", bg: "#e6e7e9", scale: 1 } },
    rooms: "soft", weights: { cut: 0.9, furn: 0.65, dims: 0.7 }, ink: "#2b2f34", furnInk: "#6a7078",
  },
  mono: {
    label: "Monochrome print",
    mat: { rc: { pat: "cross", color: "#000000", bg: "#ffffff", scale: 1 }, blk: { pat: "diag", color: "#000000", bg: "#ffffff", scale: 1.2 }, pc: { pat: "conc", color: "#000000", bg: "#ffffff", scale: 1 } },
    rooms: "none", weights: { cut: 1.1, furn: 0.8, dims: 0.9 }, ink: "#000000", furnInk: "#000000",
  },
};

/* the style in full: the preset's values, each changed material, room set and weight over them */
export function styleOf(s) {
  const P = PRESETS[(s && s.preset) || "working"] || PRESETS.working, o = s || {};
  const mat = {}; for (const m of Object.keys(MATS)) mat[m] = Object.assign({}, P.mat[m], (o.mat || {})[m] || {});
  return { preset: o.preset || "working", mat, rooms: o.rooms || P.rooms, weights: Object.assign({}, P.weights, o.weights || {}), ink: o.ink || P.ink, furnInk: o.furnInk || P.furnInk };
}
const esc = (c) => String(c).replace(/[^#0-9a-zA-Z(),. %-]/g, "");

/* one material's <pattern> (none for solid / outline): id `${prefix}-${mat}` */
function patternDef(id, m) {
  const k = Math.max(0.4, Math.min(4, +m.scale || 1)), c = esc(m.color || "#444"), bg = esc(m.bg || "#fff");
  const box = (w, h, inner, rot) => `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${w}" height="${h}"${rot ? ` patternTransform="rotate(${rot})"` : ""}><rect width="${w}" height="${h}" fill="${bg}"/>${inner}</pattern>`;
  switch (m.pat) {
    case "diag": { const s = 5 * k; return box(s, s, `<line x1="0" y1="0" x2="0" y2="${s}" stroke="${c}" stroke-width="${(0.55 + 0.25 * k).toFixed(2)}"/>`, 45); }
    case "dense": { const s = 2.6 * k; return box(s, s, `<line x1="0" y1="0" x2="0" y2="${s}" stroke="${c}" stroke-width="0.5"/>`, 45); }
    case "cross": { const s = 5 * k; return box(s, s, `<line x1="0" y1="0" x2="0" y2="${s}" stroke="${c}" stroke-width="0.55"/><line x1="0" y1="0" x2="${s}" y2="0" stroke="${c}" stroke-width="0.55"/>`, 45); }
    case "dash": { const s = 7 * k; return box(s, s, `<line x1="0" y1="0" x2="0" y2="${s}" stroke="${c}" stroke-width="0.6"/><line x1="${s / 2}" y1="0" x2="${s / 2}" y2="${s}" stroke="${c}" stroke-width="0.6" stroke-dasharray="${(1.4 * k).toFixed(2)} ${(1.4 * k).toFixed(2)}"/>`, 45); }
    case "dots": { const s = 4 * k; return box(s, s, `<circle cx="${s / 2}" cy="${s / 2}" r="${(0.55 * k).toFixed(2)}" fill="${c}"/>`, 0); }
    case "conc": {
      // concrete: aggregate (small triangles) and sand (dots), scattered over a 16 px tile
      const s = 16 * k, P = (x, y) => `${(x * k).toFixed(2)},${(y * k).toFixed(2)}`;
      const tri = (x, y, r) => `<polygon points="${P(x, y - r)} ${P(x + r * 0.9, y + r * 0.6)} ${P(x - r * 0.9, y + r * 0.6)}" fill="none" stroke="${c}" stroke-width="0.45"/>`;
      const dot = (x, y) => `<circle cx="${(x * k).toFixed(2)}" cy="${(y * k).toFixed(2)}" r="0.45" fill="${c}"/>`;
      return box(s, s, tri(4, 4, 1.8) + tri(11.5, 10, 1.5) + tri(5, 12.5, 1.1) + dot(9, 3) + dot(14, 5) + dot(2, 8.5) + dot(8.5, 7.5) + dot(13, 14) + dot(1.5, 14.5) + dot(10, 13), 0);
    }
    case "brick": { const w = 12 * k, h = 6 * k; return box(w, h, `<path d="M0 0 H${w} M0 ${h / 2} H${w} M0 0 V${h / 2} M${w / 2} ${h / 2} V${h}" fill="none" stroke="${c}" stroke-width="0.5"/>`, 0); }
    case "insul": { const w = 8 * k, h = 8 * k; return box(w, h, `<path d="M0 ${h / 2} Q${w / 4} 0 ${w / 2} ${h / 2} T${w} ${h / 2}" fill="none" stroke="${c}" stroke-width="0.5"/>`, 0); }
    default: return "";
  }
}
/* the <pattern>s for a style, ids `${prefix}-rc|blk|pc` */
export function defs(s, prefix) {
  const S = s && s.mat ? s : styleOf(s);
  return Object.keys(MATS).map((m) => patternDef(`${prefix}-${m}`, S.mat[m])).join("");
}
/* the fill of a wall of material m */
export function fill(s, m, prefix) {
  const S = s && s.mat ? s : styleOf(s), q = S.mat[m] || S.mat.rc;
  if (q.pat === "solid") return esc(q.color);
  if (q.pat === "none") return "#ffffff";
  return `url(#${prefix}-${m})`;
}
export function roomFill(s, kind) {
  const S = s && s.mat ? s : styleOf(s), set = ROOMSETS[S.rooms] || ROOMSETS.warm;
  return S.rooms === "none" ? "#ffffff" : set[kind] || set.LD || "#fbf3d5";
}
export const weight = (s, k) => { const S = s && s.mat ? s : styleOf(s); return +S.weights[k] || 1; };
/* a swatch of a pattern for the style card (an <svg> 34 × 18) */
export function swatch(m) {
  const id = "sw" + Math.random().toString(36).slice(2, 8);
  const f = m.pat === "solid" ? esc(m.color) : m.pat === "none" ? "#fff" : `url(#${id})`;
  return `<svg width="34" height="18" viewBox="0 0 34 18" aria-hidden="true"><defs>${patternDef(id, m)}</defs><rect x="0.5" y="0.5" width="33" height="17" fill="${f}" stroke="#333" stroke-width="1"/></svg>`;
}
