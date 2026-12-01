# Publishing to the LWK Viewer from other programs

Like the Revit add-in (`revit/LWK.extension`), these send the model you are
working on to the viewer's **3D** page - as a consultant / review model,
replaced in place each time you publish - and drawings to **Sheets**.

| Program | Folder | Sends | State |
|---|---|---|---|
| Rhino 8 | `rhino/` (+ `common/`) | the model as .3dm (layers, attributes) or .glb; layouts as PDF sheets | first version, to try in the office |
| SketchUp 2023+ | `sketchup/` -> `dist/lwk_viewer_sync.rbz` | the model as .glb; scenes as PDF sheets | first version, to try in the office |
| Archicad 26+ (Windows) | `archicad/` (+ `windows/`) | the "LWK Viewer" Publisher Set: the model as IFC (converted on the server), layouts as PDF sheets | first version, to try in the office |
| AutoCAD 2021+ (Windows) | `autocad/` (+ `windows/`) | the layouts as AutoCAD plots them (PDF sheets), and the DWG with its xrefs, drawn by the server into its own set | first version, to try in the office |

All use these calls, with a publisher's token from `/api/login`
(`long: true`, a year):

- `POST /api/admin/projects/<project>/publish-model?source=&file=&name=&company=&discipline=` - the body is a .glb / .gltf / .3dm; the same `source` again replaces the file and keeps its placement (`server/refs.py`);
- `POST /api/admin/projects/<project>/publish-sheet?set=&number=&name=&file=` - the body is a PDF; the same number in the set replaces its drawing, an unchanged one is left (`server/app.py`).
- `POST /api/admin/projects/<project>/publish-cad?source=&file=&drawing=` - the body is a DWG / DXF, or a .zip of it and its xrefs; drawn by the CAD import into the set "<source> · DWG", its sheets replaced in place on the next publish (`server/cad.py`); then `GET /api/import/cad/<job>` until it is done.

`publish-model` takes an .ifc too (converted on the server, as the page's uploads).
AutoCAD and Archicad use the Windows uploader in `windows/` (PowerShell, part of Windows).

Tests: `server/tests_publish.py`, `plugins/common/tests_lwk_publish.py`,
`plugins/sketchup/tests/test_glb.rb`, `plugins/windows/tests/run-tests.ps1`,
`plugins/autocad/check_lisp.py`.
