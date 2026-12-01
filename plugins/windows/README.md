# The Windows uploader (for the AutoCAD and Archicad plugins)

`lwk.ps1` and `LWKViewer.psm1`: Windows PowerShell 5.1 (part of Windows 10
and 11) - and PowerShell 7 - nothing to install.

    lwk.ps1 login
    lwk.ps1 folder    -Folder <dir> -Project <id> -Source "<App>: <name>"
    lwk.ps1 autocad   -Folder <plotted PDFs> -Dwg <file.dwg> -XrefList <txt> -Project <id> -Source "AutoCAD: <file>"
    lwk.ps1 archicad  [-Project <id>] [-SetName "LWK Viewer"] [-Name <name>] [-Folder <published by hand>]

- Settings and the sign-in token: `%APPDATA%\LWKViewer\settings.json` - the same
  file as the Rhino plugin's (`plugins/common/lwk_publish.py`).
- Calls: `publish-model` (.ifc .glb .gltf .3dm), `publish-sheet` (.pdf),
  `publish-cad` (.dwg/.dxf or a .zip with xrefs) - see `plugins/README.md`.
- Busy servers and lost connections are tried again (2, 4, 8 s); a refusal is
  shown with the server's reason.

Tests (here with PowerShell 7 against a test server, and a stand-in Archicad):

    pwsh plugins/windows/tests/run-tests.ps1 -Server http://localhost:8715 -Email ... -Pass ... -Project P1 -Files <IFC + PDFs> -Dxf <a .dxf>
