// node tests/bcf.test.mjs - BCF out in another model's coordinates (Archicad), comments, stable GUIDs
import assert from "node:assert/strict";
import { buildBcf, unzip, stableGuid, commentGuid } from "../bcf.js";

const item = {
  id: "it1", placement: "3d", model_mm: [1, 2, 3], model_internal_mm: [10, 20, 30], ifc_guid: "7YvctVUKr0kugbFTf53O9L",
  viewpoint: { position_internal_mm: [0, -5000, 1500], target_internal_mm: [0, 0, 1500], fov: 50 },
  issue: { guid: "11111111-2222-4333-8444-555555555555", title: "Mullion clash", status: "Open", author: "Ann",
           description: "The mullion hits the slab edge.", created_at: "2026-12-01T10:00:00Z",
           comments: [{ id: "c1", author: "Bo", text: "Seen on L3 too", at: "2026-12-01T11:00:00Z" },
                      { id: "c2", author: "Bo", text: "gone", at: "2026-12-01T11:10:00Z", deleted: true }] },
};
const files = async (r) => {
  const m = await unzip(await r.blob.arrayBuffer());
  const dec = new TextDecoder();
  return Object.fromEntries([...m].map(([k, v]) => [k.replace(/^[^/]+\//, ""), dec.decode(v)]));
};

// as before: Revit's internal frame
let f = await files(await buildBcf([item], "P"));
assert.match(f["viewpoint.bcfv"], /<CameraViewPoint>\s*<X>0<\/X>\s*<Y>-5<\/Y>\s*<Z>1.5<\/Z>/);
assert.match(f["viewpoint.bcfv"], /IfcGuid="7YvctVUKr0kugbFTf53O9L"/);

// in the Archicad model's own coordinates
const coords = () => ({ point: { x: 3, y: 0.1, z: 1.5 }, eye: { x: 3, y: -10, z: 1.6 }, target: { x: 3, y: 0, z: 1.6 } });
const r = await buildBcf([item], "Archicad: Tower", { coords });
assert.equal(r.withCamera, 1);
assert.equal(r.onFallback, 0);
f = await files(r);
const vp = f["viewpoint.bcfv"], mk = f["markup.bcf"];
assert.match(vp, /<CameraViewPoint>\s*<X>3<\/X>\s*<Y>-10<\/Y>\s*<Z>1.6<\/Z>/, "the camera in the model's frame");
assert.match(vp, /<CameraDirection>\s*<X>0<\/X>\s*<Y>1<\/Y>\s*<Z>0<\/Z>/);
assert.match(vp, /<StartPoint>\s*<X>2.5<\/X>\s*<Y>0.1<\/Y>\s*<Z>1.5<\/Z>/, "the mark at the model point");
assert.match(vp, /IfcGuid="7YvctVUKr0kugbFTf53O9L"/);
assert.doesNotMatch(vp, /ClippingPlanes/);
assert.match(mk, /Model position: 3000, 100, 1500 mm \(this model&apos;s own coordinates\)/);
// comments: the description, then the live ones (not the deleted one), each with a stable Guid
const cg = [...mk.matchAll(/<Comment Guid="([^"]+)">/g)].map((x) => x[1]);
assert.equal(cg.length, 2);
assert.equal(cg[0], stableGuid(item.issue.guid + "|description"));
assert.equal(cg[1], commentGuid(item.issue.comments[0], item.issue.guid));
assert.match(mk, /<Author>Bo<\/Author>\s*<Comment>Seen on L3 too<\/Comment>/);
assert.doesNotMatch(mk, /gone/);
// the same again: the same Guids (so a file back from Archicad matches)
const f2 = await files(await buildBcf([item], "x", { coords }));
assert.deepEqual([...f2["markup.bcf"].matchAll(/<Comment Guid="([^"]+)">/g)].map((x) => x[1]), cg);
assert.match(stableGuid("x"), /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
assert.equal(commentGuid({ bcf_guid: "keep-me" }, "t"), "keep-me");
console.log("all passed");
