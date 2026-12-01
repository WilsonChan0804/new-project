# Publishing to the LWK Viewer from other programs

Like the Revit add-in (`revit/LWK.extension`), these send the model you are
working on to the viewer's **3D** page - as a consultant / review model,
replaced in place each time you publish - and drawings to **Sheets**.

| Program | Folder | Sends | State |
|---|---|---|---|
| Rhino 8 | `rhino/` (+ `common/`) | the model as .3dm (layers, attributes) or .glb; layouts as PDF sheets | first version, to try in the office |
| SketchUp 2023+ | `sketchup/` -> `dist/lwk_viewer_sync.rbz` | the model as .glb; scenes as PDF sheets | first version, to try in the office |
| Archicad 26+ | - | next round: a Python (Archicad JSON API) script that runs a Publisher set (IFC + PDF) and sends both | planned |
| AutoCAD 2021+ | - | next round: a command that publishes the layouts to PDF and sends the DWG to the existing CAD import | planned |

All use the same two calls, with a publisher's token from `/api/login`
(`long: true`, a year):

- `POST /api/admin/projects/<project>/publish-model?source=&file=&name=&company=&discipline=` - the body is a .glb / .gltf / .3dm; the same `source` again replaces the file and keeps its placement (`server/refs.py`);
- `POST /api/admin/projects/<project>/publish-sheet?set=&number=&name=&file=` - the body is a PDF; the same number in the set replaces its drawing, an unchanged one is left (`server/app.py`).

Tests: `server/tests_publish.py`, `plugins/common/tests_lwk_publish.py`,
`plugins/sketchup/tests/test_glb.rb`.
