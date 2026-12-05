// Only the room the cat is in is lit: everything in the other rooms fades into darkness,
// so you can't see across walls into the rest of the home. Done in the shaders of every
// material: a fragment's floor position is tested against the current room's floor.
import * as THREE from 'three';

export function makeRoomFx({ scene, ROOMS, DOORS, X, Z, FLAT, LINK = {} }) {
  const near = (a, b, m) => a[0] - m <= b[2] && b[0] - m <= a[2] && a[1] - m <= b[3] && b[1] - m <= a[3];
  // every lit rectangle, with the room it belongs to (doorways belong to both rooms they join)
  const rects = [];
  for (const [id, r] of Object.entries(ROOMS)) {
    for (const f of r.floor) rects.push({ id, r: f });
    for (const d of DOORS) if (r.floor.some(f => near(f, d, 8))) rects.push({ id, r: d });
  }
  const K = rects.length;
  const U = {
    uRoomR: { value: rects.map(({ r }) => new THREE.Vector4(X(r[0]), Z(r[1]), X(r[2]), Z(r[3]))) },
    uRoomA: { value: new Array(K).fill(0) },
    uFlatA: { value: new THREE.Vector4(X(FLAT[0][0]), Z(FLAT[0][1]), X(FLAT[0][2]), Z(FLAT[0][3])) },
    uFlatB: { value: new THREE.Vector4(X(FLAT[1][0]), Z(FLAT[1][1]), X(FLAT[1][2]), Z(FLAT[1][3])) },
    uRoomOn: { value: 1 },
  };
  const VERT_HEAD = 'varying vec3 vRoomW;\n';
  const VERT_BODY = `
  { vec4 rw = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    rw = instanceMatrix * rw;
  #endif
    vRoomW = (modelMatrix * rw).xyz; }`;
  const FRAG_HEAD = `varying vec3 vRoomW;
uniform vec4 uRoomR[${K}]; uniform float uRoomA[${K}]; uniform vec4 uFlatA; uniform vec4 uFlatB; uniform float uRoomOn;
float roomOut(vec4 r, vec2 p) { return length(max(max(r.xy - p, p - r.zw), 0.0)); }
`;
  const FRAG_BODY = `
  { vec2 rp = vRoomW.xz; float rv = 0.0;
    for (int i = 0; i < ${K}; i++) { if (uRoomA[i] < 0.005) continue; rv = max(rv, uRoomA[i] * (1.0 - smoothstep(0.08, 0.2, roomOut(uRoomR[i], rp)))); }
    rv = max(rv, smoothstep(0.05, 0.5, min(roomOut(uFlatA, rp), roomOut(uFlatB, rp))));   // the world outside the windows
    rv = mix(1.0, rv, uRoomOn);
    gl_FragColor.rgb *= mix(vec3(0.035, 0.04, 0.055), vec3(1.0), rv); }
`;
  const done = new WeakSet();
  function patch(m) {
    if (done.has(m) || m.isSpriteMaterial || m.isShaderMaterial || m.userData.noRoomFx) return;
    done.add(m);
    const prev = m.onBeforeCompile;
    m.onBeforeCompile = (sh, r) => {
      prev && prev.call(m, sh, r);
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_HEAD).replace('#include <project_vertex>', '#include <project_vertex>' + VERT_BODY);
      const f = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_HEAD), end = f.lastIndexOf('}');
      sh.fragmentShader = f.slice(0, end) + FRAG_BODY + f.slice(end);
    };
    const key = m.customProgramCacheKey.bind(m);
    m.customProgramCacheKey = () => key() + '|roomfx';
    m.needsUpdate = true;
  }
  function patchAll() { scene.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(patch); }); }

  let cur = null, t = 0;
  const lit = id => id === cur || (LINK[cur] || []).includes(id);
  function update(dt, roomId, on = true) {
    if (roomId) { if (cur === null) { cur = roomId; rects.forEach((r, i) => U.uRoomA.value[i] = lit(r.id) ? 1 : 0); } cur = roomId; }
    const a = U.uRoomA.value, k = Math.min(1, dt * 3.5);
    rects.forEach((r, i) => { a[i] += ((lit(r.id) ? 1 : 0) - a[i]) * k; });
    U.uRoomOn.value += ((on ? 1 : 0) - U.uRoomOn.value) * k;
    if ((t += dt) > 1) { t = 0; patchAll(); }   // pick up things made later (party, poofs)
  }
  // is this spot lit right now? (for markers and hints drawn on top of everything)
  const litAt = (px, py) => rects.some(r => lit(r.id) && px >= r.r[0] - 6 && px <= r.r[2] + 6 && py >= r.r[1] - 6 && py <= r.r[3] + 6);
  return { patchAll, update, litAt, U, get room() { return cur; } };
}
