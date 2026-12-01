# LWK Viewer sync for Rhino 8

Publishes the Rhino model you are working on to the viewer's **3D** page, as a
consultant / review model, the way the Revit add-in publishes. Publishing again
**replaces** it where it was placed, so the team always sees the latest
version. Layouts can go along as PDF sheets, in a set named after the model.

Needs Rhino 8 (Windows or Mac). Nothing to compile: two Python 3 scripts.

## Install (once per PC)

1. Copy this `rhino` folder **and** the `common` folder beside it, keeping
   them side by side, e.g. to `C:\LWK\plugins\rhino` and `C:\LWK\plugins\common`.
2. In Rhino: **Tools > Options > Aliases > New**, and add two aliases:

   | Alias            | Command macro                                                        |
   |------------------|----------------------------------------------------------------------|
   | `LWKViewerLogin`   | `_-ScriptEditor _Run "C:\LWK\plugins\rhino\LWKViewerLogin.py"`   |
   | `LWKViewerPublish` | `_-ScriptEditor _Run "C:\LWK\plugins\rhino\LWKViewerPublish.py"` |

   (Or drag each `.py` onto a toolbar button with the same macro.)
3. Run **LWKViewerLogin** once: the viewer's address, your email and
   passphrase, and the project's short name. You stay signed in for a year.
   You must be **Publisher** (or a project admin) on that project - the same
   permission as publishing from Revit.

## Publish

Run **LWKViewerPublish** and answer:

- the **project** (remembered in the .3dm, so the next time is one click);
- **Everything visible** or **Only the selected objects** (hidden layers and
  objects are left out);
- **Rhino .3dm** (layers and object attributes kept - the default) or
  **glTF .glb** (smaller; colours only);
- optionally, **layouts** to send as PDF sheets. A layout called
  `FE-01 East elevation` becomes sheet **FE-01**, named *East elevation*; an
  unchanged layout is not sent again, a changed one replaces its drawing and
  keeps its markups.

The model must be saved (its file name names it in the viewer: *Rhino:
Tower facade.3dm*). Surfaces and polysurfaces are sent with their render
meshes, made if needed.

In the viewer, the person who published it (or a project admin) uses
**Models > Consultant models > Place** once to put it on the project's
coordinates - **Shared coordinates** if the Rhino model is drawn on them.
The placement stays when you publish again.

## What it does on the wire

`POST /api/admin/projects/<project>/publish-model?source=Rhino: <file>.3dm`
with the file as the body, and `.../publish-sheet?number=&name=&set=` per
PDF, both with the `X-Viewer-Token` from `/api/login` (`long: true`).
`common/lwk_publish.py` does it; `common/tests_lwk_publish.py` tests it.
