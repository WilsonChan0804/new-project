/* Review models from SketchUp, Rhino and others: glTF / GLB and Rhino .3dm,
   shown as consultant models (refs.py). No conversion on the server: the
   file is read here with three.js's GLTFLoader / Rhino3dmLoader
   (vendor/three-addons.js, rhino3dm in vendor/rhino3dm/ - all offline).

   meshAdapter() answers the same calls model.js makes of a fragments or a
   fast 3D (lwkm.js) model - picking, boxes, hiding, colours, see-through,
   section cuts, categories (layers), properties - for a plain three.js
   scene. Each mesh is one element: its id is its number in the file.
   There are no GUIDs, so a review model takes pinned issues, not issues
   linked to elements, and Model Doctor does not apply. */

const UNITS = { // Rhino's unit systems, to metres
  0: 1, 1: 1e-6, 2: 0.001, 3: 0.01, 4: 1, 5: 1000, 6: 2.54e-8, 7: 2.54e-5, 8: 0.0254, 9: 0.3048,
  10: 1609.344, 12: 1e-10, 13: 1e-9, 14: 0.1, 15: 10, 16: 100, 17: 1e9, 18: 1.495978707e11,
  19: 9.4607304725808e15, 20: 3.08567758e16, 21: 0.9144,
};
const UNIT_NAMES = { millimeters: 0.001, centimeters: 0.01, meters: 1, kilometers: 1000, inches: 0.0254, feet: 0.3048, yards: 0.9144 };

/* metres per unit of a 3dm file, from what Rhino3dmLoader keeps of its settings */
export function rhinoScale(settings) {
  const u = settings && (settings.modelUnitSystem !== undefined ? settings.modelUnitSystem : settings.units);
  if (u == null) return 0.001;                         // most architectural models: mm
  if (typeof u === "number") return UNITS[u] || 1;
  if (typeof u === "object" && u.value !== undefined) return UNITS[u.value] || 1;
  const n = String(u.name || u).toLowerCase();
  return UNIT_NAMES[n] || 1;
}

export function formatOf(name) {
  const m = /\.(glb|gltf|3dm)$/i.exec(name || "");
  return m ? m[1].toLowerCase() : "";
}

let addons = null;
async function loaders() {
  if (!addons) addons = import("./vendor/three-addons.js");
  return addons;
}

/* The file -> { root, units, up, note }: root in Y-up metres (the frame
   model.js calls "original"). */
export async function loadMesh(THREE, buf, format) {
  const A = await loaders();
  if (format === "3dm") {
    const L = new A.Rhino3dmLoader();
    L.setLibraryPath(new URL("./vendor/rhino3dm/", import.meta.url).href);
    const obj = await new Promise((res, rej) => L.parse(buf, res, (e) => rej(e instanceof Error ? e : new Error(String(e && e.message || e)))));
    L.dispose();
    const s = rhinoScale(obj.userData && obj.userData.settings);
    const root = new THREE.Group();
    root.name = "3dm";
    // Rhino is Z-up: Z -> Y, Y -> -Z
    obj.applyMatrix4(new THREE.Matrix4().makeRotationX(-Math.PI / 2).multiply(new THREE.Matrix4().makeScale(s, s, s)));
    root.add(obj);
    const layers = (obj.userData && obj.userData.layers) || [];
    return { root, units: s, up: "z", layers, warnings: (obj.userData && obj.userData.warnings) || [] };
  }
  const L = new A.GLTFLoader();
  const g = await new Promise((res, rej) => L.parse(buf, "", res, (e) => rej(e instanceof Error ? e : new Error(String(e && e.message || e)))));
  const root = new THREE.Group();
  root.name = "gltf";
  root.add(g.scene);
  return { root, units: 1, up: "y", layers: [], warnings: [] };
}

/* The model.js interface over a three.js group. */
export function meshAdapter(THREE, root, opt = {}) {
  const meshes = [];
  root.traverse((o) => { if (o.isMesh && o.geometry && o.geometry.attributes.position) meshes.push(o); });
  const layers = opt.layers || [];
  const label = opt.label || "Model";
  const st = meshes.map((m, i) => {
    m.userData.lwkId = i;
    m.material = Array.isArray(m.material) ? m.material.map((x) => x.clone()) : m.material.clone();
    for (const x of [].concat(m.material)) { x.side = THREE.DoubleSide; x.userData.lwkMesh = true; }
    return { base: m.material, hidden: false, pick: null, ghost: false, op: 1, cat: catOf(m) };
  });
  function catOf(m) {
    const a = m.userData && m.userData.attributes;
    if (a && a.layerIndex !== undefined && layers[a.layerIndex]) return label + ": " + (layers[a.layerIndex].fullPath || layers[a.layerIndex].name || "Layer");
    // glTF: the top node under the scene (SketchUp: the group or component)
    let p = m;
    while (p.parent && p.parent.parent && p.parent.parent !== root && p.parent.type !== "Scene") p = p.parent;
    return label + ": " + (p.name || m.name || "Geometry").replace(/_\d+$/, "");
  }
  const fades = new Map();
  function fade(mat, op) {
    const k = mat.uuid + "|" + op.toFixed(2);
    let f = fades.get(k);
    if (!f) {
      f = mat.clone();
      f.transparent = true; f.opacity = op * (mat.opacity == null ? 1 : mat.opacity); f.depthWrite = op > 0.6;
      fades.set(k, f);
    }
    return f;
  }
  const picks = new Map();
  function pickMat(c) {
    const k = c.getHexString();
    if (!picks.has(k)) picks.set(k, new THREE.MeshStandardMaterial({ color: c.clone(), side: THREE.DoubleSide, roughness: 0.6 }));
    return picks.get(k);
  }
  function apply(i) {
    const m = meshes[i], s = st[i];
    m.visible = !s.hidden;
    const op = s.ghost ? Math.min(s.op, 0.12) : s.op;
    const one = (b) => (s.pick ? pickMat(s.pick) : op < 0.99 ? fade(b, op) : b);
    m.material = Array.isArray(s.base) ? s.base.map(one) : one(s.base);
  }
  const all = () => meshes.map((_, i) => i);
  const each = (ids, fn) => { for (const i of ids == null ? all() : ids) if (st[i]) { fn(st[i], i); apply(i); } };
  let coord = new THREE.Matrix4();

  const ray = (q) => {
    if (q.ray) return q.ray.clone();
    const rc = new THREE.Raycaster();
    let m = q.mouse;
    if (m && (Math.abs(m.x) > 1.0001 || Math.abs(m.y) > 1.0001) && q.dom) {
      const r = q.dom.getBoundingClientRect();
      m = new THREE.Vector2(((m.x - r.left) / r.width) * 2 - 1, -((m.y - r.top) / r.height) * 2 + 1);
    }
    rc.setFromCamera(m || new THREE.Vector2(), q.camera);
    return rc.ray.clone();
  };
  function hits(q, many) {
    root.updateMatrixWorld(true);
    const rc = new THREE.Raycaster();
    rc.ray.copy(ray(q));
    const cand = meshes.filter((m, i) => (q.everything || (m.visible && !st[i].ghost)));
    const out = [];
    const seen = new Set();
    for (const h of rc.intersectObjects(cand, false)) {
      const id = h.object.userData.lwkId;
      if (q.planes && q.planes.length && !q.planes.every((pl) => pl.distanceToPoint(h.point) >= -0.002)) continue;
      if (seen.has(id)) continue;
      seen.add(id);
      const n = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : rc.ray.direction.clone().negate();
      if (n.dot(rc.ray.direction) > 0) n.negate();
      out.push({ localId: id, point: h.point.clone(), distance: h.distance, normal: n });
      if (!many) break;
    }
    return many ? out : out[0] || null;
  }
  const boxOf = (i) => new THREE.Box3().setFromObject(meshes[i]);

  const model = {
    format: "mesh",
    object: root,
    materials: [],
    elementCount: meshes.length,
    get box() { root.updateMatrixWorld(true); return new THREE.Box3().setFromObject(root); },
    setCoordinationMatrix(m) { coord = m ? m.clone() : new THREE.Matrix4(); },
    async getCoordinationMatrix() { return coord.clone(); },
    useCamera() {},
    async raycast(q) { return hits(q, false); },
    raycastSync(q) { return hits(q, false); },
    async raycastAll(q) { return hits(q, true); },
    async getGuidsByLocalIds(ids) { return ids.map(() => null); },
    async getLocalIdsByGuids(g) { return g.map(() => null); },
    async getItemsIdsWithGeometry() { return all(); },
    async getBoxes(ids) { root.updateMatrixWorld(true); return ids.map((i) => (meshes[i] ? boxOf(i) : new THREE.Box3())); },
    async getPositions(ids) { root.updateMatrixWorld(true); return ids.map((i) => (meshes[i] ? boxOf(i).getCenter(new THREE.Vector3()) : new THREE.Vector3())); },
    async getItemsGeometry(ids) {
      root.updateMatrixWorld(true);
      return ids.map((i) => {
        const m = meshes[i];
        if (!m) return [];
        const g = m.geometry, P = g.attributes.position;
        const pos = new Float32Array(P.count * 3);
        for (let k = 0; k < P.count; k++) { pos[k * 3] = P.getX(k); pos[k * 3 + 1] = P.getY(k); pos[k * 3 + 2] = P.getZ(k); }
        const idx = g.index ? Uint32Array.from(g.index.array) : Uint32Array.from({ length: P.count }, (_, k) => k);
        return [{ positions: pos, indices: idx, transform: m.matrixWorld.clone() }];
      });
    },
    async ensureGeometry() {},
    /* where a plane (world) cuts the meshes: segments, 6 numbers each */
    async cutSegments(plane) {
      root.updateMatrixWorld(true);
      return cutMeshes(THREE, meshes.filter((m, i) => m.visible && !st[i].ghost), plane);
    },
    async setVisible(ids, v) { each(ids, (s) => { s.hidden = !v; }); },
    async resetVisible() { each(null, (s) => { s.hidden = false; }); },
    async setColor(ids, color) { const c = new THREE.Color(color || 0x3b82f6); each(ids, (s) => { s.pick = c; }); },
    async resetColor(ids) { each(ids, (s) => { s.pick = null; }); },
    async highlight(ids) { return model.setColor(ids); },
    async setGhost(ids, on) { each(ids, (s) => { s.ghost = !!on; }); },
    async resetGhost() { each(null, (s) => { s.ghost = false; }); },
    ghostCount: () => st.filter((s) => s.ghost).length,
    async setOpacity(ids, v) { each(ids, (s) => { s.op = Math.max(0.05, Math.min(1, v)); }); },
    async resetOpacity(ids) { each(ids, (s) => { s.op = 1; }); },
    lidsOfElements: (els) => [...els],
    elementOfId: (lid) => lid,
    loadProps: async () => null,
    async getItemsOfCategories(res) {
      const out = {};
      st.forEach((s, i) => { if (!res || !res.length || res.some((r) => r.test(s.cat))) (out[s.cat] = out[s.cat] || []).push(i); });
      return out;
    },
    async getItemsOfRevitCategories() { return model.getItemsOfCategories(); },
    async getItemsWithGeometryCategories() { return [...new Set(st.map((s) => s.cat))]; },
    async getSpatialStructure() { return null; },
    async getItemsData(ids) {
      return ids.map((i) => {
        const m = meshes[i];
        if (!m) return null;
        const a = (m.userData && m.userData.attributes) || {};
        const d = { Name: { value: m.name || (a.name) || label + " #" + i }, Category: { value: st[i].cat.slice(label.length + 2) },
                    Source: { value: opt.source || label } };
        const b = boxOf(i).getSize(new THREE.Vector3());
        d.Size = { value: `${b.x.toFixed(2)} x ${b.z.toFixed(2)} x ${b.y.toFixed(2)} m` };
        const user = a.userStrings || (m.userData && m.userData.extras);
        if (user && typeof user === "object") {
          const HasProperties = (Array.isArray(user) ? user : Object.entries(user)).map(([k, v]) => ({ Name: { value: k }, NominalValue: { value: String(v) } }));
          if (HasProperties.length) d.IsDefinedBy = [{ Name: { value: "Attributes" }, HasProperties }];
        }
        return d;
      });
    },
    dispose() {
      if (root.parent) root.parent.remove(root);
      for (const m of meshes) { m.geometry.dispose(); for (const x of [].concat(m.material)) x.dispose && x.dispose(); }
      for (const f of fades.values()) f.dispose();
      for (const f of picks.values()) f.dispose();
    },
  };
  model.materials = st.flatMap((s) => [].concat(s.base));
  return model;
}

/* Triangle / plane intersections of meshes (world): Float32Array of segments. */
export function cutMeshes(THREE, meshes, plane) {
  const out = [];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), box = new THREE.Box3();
  for (const m of meshes) {
    const g = m.geometry;
    if (!g.boundingBox) g.computeBoundingBox();
    box.copy(g.boundingBox).applyMatrix4(m.matrixWorld);
    if (!plane.intersectsBox(box)) continue;
    const P = g.attributes.position, I = g.index ? g.index.array : null;
    const n = I ? I.length : P.count;
    const W = m.matrixWorld;
    const v = (k, out3) => out3.fromBufferAttribute(P, I ? I[k] : k).applyMatrix4(W);
    for (let t = 0; t + 2 < n; t += 3) {
      v(t, a); v(t + 1, b); v(t + 2, c);
      const da = plane.distanceToPoint(a), db = plane.distanceToPoint(b), dc = plane.distanceToPoint(c);
      if ((da > 0 && db > 0 && dc > 0) || (da < 0 && db < 0 && dc < 0)) continue;
      const pts = [];
      const edge = (p, q, dp, dq) => {
        if ((dp > 0) === (dq > 0) || dp === dq) return;
        const u = dp / (dp - dq);
        pts.push(p.x + (q.x - p.x) * u, p.y + (q.y - p.y) * u, p.z + (q.z - p.z) * u);
      };
      edge(a, b, da, db); edge(b, c, db, dc); edge(c, a, dc, da);
      if (pts.length >= 6) out.push(pts[0], pts[1], pts[2], pts[3], pts[4], pts[5]);
    }
  }
  return new Float32Array(out);
}
