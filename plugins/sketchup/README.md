# LWK Viewer sync for SketchUp 2023 and later

Publishes the SketchUp model to the viewer's **3D** page as a review model
(glTF), and, if you like, its **scenes** as PDF sheets - the way the Revit
add-in publishes. Publishing again **replaces** the model where it was
placed, so the team always sees the latest version.

## Install (once per PC)

1. Get `plugins/dist/lwk_viewer_sync.rbz` (from this repository, or from
   whoever looks after the viewer).
2. SketchUp: **Extensions > Extension Manager > Install Extension**, choose
   the `.rbz`, and allow it. A menu **Extensions > LWK Viewer** appears.
3. **Extensions > LWK Viewer > Sign in ...**: the viewer's address, your email
   and passphrase, and the project's short name. You stay signed in for a
   year. You must be **Publisher** (or a project admin) on the project - the
   same permission as publishing from Revit.

## Publish

Save the model (its file name names it in the viewer: *SketchUp:
Podium.skp*), then **Extensions > LWK Viewer > Publish to the viewer ...**:

- **Viewer project** - remembered in the model;
- **Everything visible** or **Only the selection** - hidden objects and
  objects on hidden tags are left out;
- **Scenes as PDF sheets**: *All scenes* sends each scene as a sheet in a set
  named after the model. A scene called `SC-01 Entrance` becomes sheet
  **SC-01**, named *Entrance*. An unchanged picture is not sent again; a
  changed one replaces the drawing and keeps its markups.

What arrives in the viewer:

- the faces of the model, groups and components placed as they are, in metres,
  with their materials' colours and transparency (textures as their average
  colour);
- one part per outer group or component and material, named after them;
- the **tags** of the outer groups (or the group names) as the categories in
  **Elements**, to show or hide.

The first time, the publisher (or a project admin) uses **Models > Consultant
models > Place** to put it on the project. The placement stays when you
publish again.

## For whoever maintains it

- `lwk_viewer_sync/glb.rb` writes the .glb and wraps a scene's JPEG in a PDF -
  plain Ruby, no SketchUp needed;
- `lwk_viewer_sync/collect.rb` walks the model (it also holds stand-ins of
  the few SketchUp classes it uses, for the tests);
- `lwk_viewer_sync/client.rb` talks to the server
  (`/api/admin/projects/<project>/publish-model` and `/publish-sheet`);
- `tests/test_glb.rb`: `ruby plugins/sketchup/tests/test_glb.rb [out.glb] [scene.jpg]`;
- `build_rbz.py` packs `plugins/dist/lwk_viewer_sync.rbz`.
