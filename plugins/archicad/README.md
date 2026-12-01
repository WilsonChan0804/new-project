# LWK Viewer sync for Archicad 26 and later (Windows)

Publishes the Archicad project to the viewer, the way the Revit add-in does:

- **the 3D model as IFC** - converted by the server and shown on the **3D**
  page as a consultant model, with its elements and properties;
- **the layouts as PDF** - one sheet per layout on the **Sheets** page, in a set
  named after it (*Archicad: Tower*).

Publishing again **replaces** the model where it was placed, and the sheets in
place (their markups stay; an unchanged layout is not sent again).

## Set up (once per project): the "LWK Viewer" Publisher Set

In Archicad: **Navigator > Publisher Sets** > new set, named **LWK Viewer**:

1. **The 3D model:** drag the **3D** view (or a 3D document) into the set, and
   set its format to **IFC** - an *IFC 4 Reference View* translator; if the
   project uses shared (survey) coordinates, the translator's
   *Project origin / Survey point* setting that writes them.
2. **The layouts:** drag the layouts to send into the set, format **PDF**, with
   **separate files**, named by **ID and name** (e.g. `A-101 Ground Floor Plan.pdf`
   - becomes sheet **A-101**, named *Ground Floor Plan*).
3. The set's output path does not matter: the plugin chooses its own folder.

## Install (once per PC)

1. Copy the `archicad` **and** `windows` folders, side by side, e.g. to
   `C:\LWK\plugins\archicad` and `C:\LWK\plugins\windows`.
2. Double-click `windows\LWK Viewer Sign in.cmd`: the viewer's address, your
   email and passphrase. You stay signed in for a year (the same sign-in serves
   AutoCAD and Rhino). You must be **Publisher** (or a project admin) on the project.
3. Put a shortcut to `archicad\LWK Viewer Publish (Archicad).cmd` on the desktop.

## Publish

With the project open in Archicad, double-click **LWK Viewer Publish (Archicad)**
and answer: the **viewer project**, the **Publisher Set** (*LWK Viewer*), and the
**name in the viewer** (the same name each time replaces the last version). It
asks Archicad to publish the set (through Archicad's own JSON interface, on
this PC only), then sends what it made.

**If that does not work** (an older build, or the set is not found): publish the
set yourself in Archicad to any folder, then **drag that folder onto**
*LWK Viewer Publish (Archicad)* - it sends what is in it.

## Notes

- Windows only. Archicad on a Mac: publish the set, then upload the IFC on the
  viewer's 3D page (**+ Consultant model**) and the PDFs on the Sheets page.
- Nothing to install: the upload is done by Windows PowerShell (`windows\lwk.ps1`).
