# LWK Viewer sync for AutoCAD 2021 and later (Windows)

Publishes the drawing to the viewer's **Sheets** page, the way the Revit add-in
publishes:

- **the layouts, as AutoCAD plots them** (DWG To PDF): one sheet per layout,
  in a set named after the drawing (*AutoCAD: Site plan.dwg*). A layout called
  `A-101 Ground Floor Plan` becomes sheet **A-101**, named *Ground Floor Plan*;
- **and the DWG itself**, with its xrefs, which the server draws again through
  its CAD import into a set of its own (*AutoCAD: Site plan.dwg · DWG*). It needs
  the ODA File Converter on the server, as the CAD import does; if it is not
  there, the layouts are still sent and the reason is shown.

Publishing again **replaces** the drawings in place and keeps their markups; a
layout that did not change is not sent again.

## Install (once per PC)

1. Copy the `autocad` **and** `windows` folders, side by side, e.g. to
   `C:\LWK\plugins\autocad` and `C:\LWK\plugins\windows`.
2. AutoCAD: **APPLOAD**, choose `lwkviewer.lsp`, and add it to the **Startup
   Suite** (Contents ...) so it loads every time.
3. Type **LWKVIEWERLOGIN**: the first time, choose `C:\LWK\plugins\windows\lwk.ps1`
   when asked (it is remembered). A window asks for the viewer's address, then
   your email and passphrase. You stay signed in for a year. You must be
   **Publisher** (or a project admin) on the project - as for publishing from Revit.
   (The same sign-in serves the Rhino and Archicad plugins.)

## Publish

Save the drawing, then type **LWKVIEWERPUBLISH** and answer:

- the **viewer project** (remembered in the drawing);
- **All layouts** or the **Current layout** - each is plotted with its own
  page setup to *DWG To PDF.pc3*;
- **Send the DWG too?** (yes by default).

A window shows the upload and what happened (added / updated / unchanged), and
waits for Enter. Model space is not sent as a sheet: put what should be seen on
a layout.

## Notes

- Nothing to install on the PC: the upload is done by Windows PowerShell
  (`windows\lwk.ps1`), which is part of Windows.
- If your company blocks PowerShell scripts, ask IT to allow `lwk.ps1` (it is
  run with `-ExecutionPolicy Bypass` for this one call only).
- `check_lisp.py` checks `lwkviewer.lsp` (brackets, functions) where AutoCAD
  is not at hand.
