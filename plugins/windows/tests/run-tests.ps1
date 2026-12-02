<#
  The Windows uploader against a running viewer (a test server) and a
  stand-in Archicad (stub_archicad.py):

    pwsh run-tests.ps1 -Server http://localhost:8715 -Email a@lwk.com -Pass ... -Project P1 -Files <dir with Tower.ifc and PDFs> -Dxf <a .dxf>
#>
param([string]$Server, [string]$Email, [string]$Pass, [string]$Project, [string]$Files, [string]$Dxf, [string]$Python = "python3")
$ErrorActionPreference = "Stop"
$here = $PSScriptRoot
$work = Join-Path ([IO.Path]::GetTempPath()) ("lwk-test-" + [guid]::NewGuid().ToString("N").Substring(0, 6))
New-Item -ItemType Directory -Path $work | Out-Null
$env:LWK_SETTINGS = Join-Path $work "settings.json"
Import-Module (Join-Path $here ".." "LWKViewer.psm1") -Force
$script:fails = 0
function Ok($c, [string]$m) { if ($c) { Write-Host "PASS $m" } else { Write-Host "FAIL $m"; $script:fails++ } }

# each scenario its own copy of the files, its own sheet numbers (numbers are unique in a project)
$tag = [guid]::NewGuid().ToString("N").Substring(0, 3).ToUpper()
function Fixture([string]$Prefix) {
    $d = Join-Path $work ("fx-" + $Prefix)
    New-Item -ItemType Directory -Path $d | Out-Null
    foreach ($f in Get-ChildItem -LiteralPath $Files -File) {
        Copy-Item -LiteralPath $f.FullName -Destination (Join-Path $d ($f.Name -replace '^[A-Z]+-', ($Prefix + $tag + "-")))
    }
    return $d
}

# --- what needs no server
$n = Split-LWKSheetName "FE-01 East elevation"; Ok ($n[0] -eq "FE-01" -and $n[1] -eq "East elevation") "split: FE-01 East elevation"
$n = Split-LWKSheetName "A-101 - Ground Floor Plan"; Ok ($n[0] -eq "A-101" -and $n[1] -eq "Ground Floor Plan") "split: A-101 - Ground Floor Plan"
$n = Split-LWKSheetName "Typical bay"; Ok ($n[0] -eq "Typical bay" -and $n[1] -eq "Typical bay") "split: no number"
Ok ((Get-LWKServer "viewer.lwk.com/") -eq "https://viewer.lwk.com") "an address without https:// gets it"
Set-LWKSetting "project" "P9"; Ok ((Get-LWKSetting "project") -eq "P9") "settings round trip"
$raw = [IO.File]::ReadAllBytes($env:LWK_SETTINGS); Ok ($raw[0] -ne 0xEF) "settings written without a BOM (the Rhino plugin reads them too)"
& $Python -I -c "import json,sys; d=json.load(open(sys.argv[1], encoding='utf-8')); assert d['project']=='P9'" $env:LWK_SETTINGS
Ok ($LASTEXITCODE -eq 0) "Python reads the same settings file"

# --- sign in
$sec = ConvertTo-SecureString "wrong" -AsPlainText -Force
try { Connect-LWKViewer -Server $Server -Credential (New-Object PSCredential $Email, $sec) | Out-Null; Ok $false "a wrong passphrase refused" }
catch { Ok ($_.Exception.Data["Status"] -eq 401) ("a wrong passphrase refused: " + $_.Exception.Message) }
$sec = ConvertTo-SecureString $Pass -AsPlainText -Force
$d = Connect-LWKViewer -Server $Server -Credential (New-Object PSCredential $Email, $sec) -Project $Project
Ok ((Get-LWKSetting "token") -and (Get-LWKSetting "email") -eq $Email) "signed in, the token kept"

# --- a folder: an IFC and two PDFs (as Archicad's Publisher writes them)
$src = "Archicad: Test tower " + [guid]::NewGuid().ToString("N").Substring(0, 4)
$fx = Fixture "F"
$r = Publish-LWKFolder -Folder $fx -Project $Project -Source $src -Name "Test tower" -Result (Join-Path $work "r1.json")
Ok ($r.model -and -not $r.model.updated -and $r.model.status -eq "waiting") ("the IFC published, converting on the server: " + ($r.model | ConvertTo-Json -Compress))
Ok ((@($r.sheets | ForEach-Object { $_.number + "=" + $_.status }) -join ",") -eq "F$tag-101=added,F$tag-301=added") ("two sheets added: " + (@($r.sheets | ForEach-Object { $_.number + "=" + $_.status }) -join ","))
Ok (Test-Path (Join-Path $work "r1.json")) "result.json written"
$r = Publish-LWKFolder -Folder $fx -Project $Project -Source $src -Name "Test tower"
Ok ($r.model.updated -and $r.model.version -eq 2) "published again: the model updated in place (version 2)"
Ok ((@($r.sheets | ForEach-Object { $_.status }) -join ",") -eq "unchanged,unchanged") "the unchanged sheets not sent again"
# a bad token
$s = Get-LWKSettings; $good = $s["token"]; $s["token"] = "bad"; Save-LWKSettings $s
try { Publish-LWKSheet -Project $Project -File (Get-ChildItem $Files -Filter *.pdf | Select-Object -First 1).FullName -Number "X-1" | Out-Null; Ok $false "a bad token refused" }
catch { Ok ($_.Exception.Data["Status"] -eq 401 -or $_.Exception.Data["Status"] -eq 403) ("a bad token refused, not retried: " + $_.Exception.Message) }
$s["token"] = $good; Save-LWKSettings $s

# --- the open issues on that model, as BCF for Archicad
$rid = $r.model.id
Ok ($rid) "the published model's id comes back"
$env:LWK_ISSUES_DIR = Join-Path $work "issues"
$none = Save-LWKModelIssues -Project $Project -RefId $rid -Name "Test tower"
Ok ($none.count -eq 0 -and -not $none.path) "no issues yet: no file"
foreach ($k in 1..2) {
    $it = @{ id = ("bcf-" + $tag + $k); placement = "3d"; ref_id = $rid; ifc_guid = "7YvctVUKr0kugbFTf53O9L"; ifc_mm = @(3000, 100, 1500);
             ref_view = @{ eye_mm = @(3000, -10000, 1600); target_mm = @(3000, 0, 1600) }; model_mm = @(0, 0, 0);
             issue = @{ guid = [guid]::NewGuid().ToString(); title = ("Wall issue " + $k); status = $(if ($k -eq 2) { "Closed" } else { "Open" }); description = "Check the wall" } }
    Invoke-LWK -Path "/api/items" -Project $Project -Json $it | Out-Null
}
$got = Save-LWKModelIssues -Project $Project -RefId $rid -Name "Test tower"
Ok ($got.count -eq 1 -and (Test-Path -LiteralPath $got.path) -and $got.path -like "*Test tower issues.bcfzip") ("the open issue saved for Archicad: " + $got.path)
Add-Type -AssemblyName System.IO.Compression.FileSystem
$z = [IO.Compression.ZipFile]::OpenRead($got.path)
$names = @($z.Entries | ForEach-Object { $_.FullName })
$z.Dispose()
Ok (($names -contains "bcf.version") -and @($names | Where-Object { $_ -like "*/viewpoint.bcfv" }).Count -eq 1) ("a BCF zip: " + ($names -join ", "))
$all = Save-LWKModelIssues -Project $Project -RefId $rid -Name "Test tower" -Closed
Ok ($all.count -eq 2) "with the closed one too: 2"

# --- the lwk.ps1 autocad mode: plotted PDFs + the DWG (a DXF here)
$plot = Join-Path $work "plot"; New-Item -ItemType Directory -Path $plot | Out-Null
Copy-Item (Get-ChildItem $Files -Filter *.pdf | Select-Object -First 1).FullName (Join-Path $plot "S$tag-01 Site plan.pdf")
$xref = Join-Path $work "xrefs.txt"; Set-Content -LiteralPath $xref -Value @((Join-Path $work "missing.dwg"))
$res = Join-Path $work "acad.json"
$asrc = "AutoCAD: Site " + [guid]::NewGuid().ToString("N").Substring(0, 4) + ".dwg"
& (Get-Process -Id $PID).Path -NoProfile -File (Join-Path $here ".." "lwk.ps1") autocad -Folder $plot -Dwg $Dxf -XrefList $xref -Project $Project -Source $asrc -Result $res
$code = $LASTEXITCODE
$a = [IO.File]::ReadAllText($res) | ConvertFrom-Json
Ok ($code -eq 0 -and @($a.sheets).Count -eq 1 -and $a.sheets[0].number -eq "S$tag-01") ("autocad: the plotted layout sent as S$tag-01 (exit $code)")
Ok ($a.dwg.status -eq "done" -and $a.dwg.set -eq "$asrc · DWG" -and @($a.dwg.sheets).Count -ge 1) ("autocad: the DWG drawn by the server into its set: " + ($a.dwg | ConvertTo-Json -Compress))

# --- Archicad: a stand-in on port 19790
$stub = Join-Path $here "stub_archicad.py"
$p = Start-Process -FilePath $Python -ArgumentList @("-I", $stub, "19790", "26", (Fixture "C")) -PassThru
Start-Sleep -Seconds 1
try {
    Ok ((Find-LWKArchicad @(19789, 19790)) -eq 19790) "Archicad found on its port"
    $r = Publish-LWKArchicad -Project $Project -SetName "LWK Viewer" -Name ("AC " + $src) -Ports @(19790)
    Ok ($r.model -and $r.model.file -eq "Tower.ifc" -and @($r.sheets).Count -eq 2) "Archicad: the set published and sent (IFC + 2 PDFs, from its subfolder)"
    try { Publish-LWKArchicad -Project $Project -SetName "Nope" -Ports @(19790) | Out-Null; Ok $false "an unknown set refused" }
    catch { Ok ($_.Exception.Message -match "Publisher set not found" -and $_.Exception.Message -match "by hand") ("an unknown set: " + $_.Exception.Message) }
} finally { Stop-Process -Id $p.Id -Force }
$p = Start-Process -FilePath $Python -ArgumentList @("-I", $stub, "19791", "25", $Files) -PassThru
Start-Sleep -Seconds 1
try {
    try { Publish-LWKArchicad -Project $Project -Ports @(19791) | Out-Null; Ok $false "Archicad 25 refused" }
    catch { Ok ($_.Exception.Message -match "26 or later") ("Archicad 25 refused: " + $_.Exception.Message) }
} finally { Stop-Process -Id $p.Id -Force }
try { Publish-LWKArchicad -Project $Project -Ports @(19792) | Out-Null; Ok $false "no Archicad" }
catch { Ok ($_.Exception.Message -match "not open") "no Archicad open: says so" }
# the launcher with a folder published by hand
& (Get-Process -Id $PID).Path -NoProfile -File (Join-Path $here ".." "lwk.ps1") archicad -Project $Project -Folder (Fixture "H") -Name ("Hand " + $src) -Result (Join-Path $work "h.json")
Ok ($LASTEXITCODE -eq 0) "the launcher with a folder dropped on it"

Remove-Item -LiteralPath $work -Recurse -Force
Write-Host $(if ($script:fails) { "$($script:fails) FAILED" } else { "all passed" })
exit $script:fails
