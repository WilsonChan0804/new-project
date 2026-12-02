# LWK Viewer publishing for Windows: the uploader behind the AutoCAD and
# Archicad plugins (Windows PowerShell 5.1, built into Windows 10 and 11;
# PowerShell 7 too). Nothing to install.
#
# It signs in once (a token for a year, kept in %APPDATA%\LWKViewer\settings.json,
# the same file the Rhino plugin uses) and sends files to the viewer:
#   models  -> POST /api/admin/projects/<project>/publish-model   (.ifc .glb .gltf .3dm)
#   sheets  -> POST /api/admin/projects/<project>/publish-sheet   (.pdf, one per sheet)
#   DWG     -> POST /api/admin/projects/<project>/publish-cad     (.dwg/.dxf, or a .zip with its xrefs)
# Each publish of the same source replaces what it published before, in place.

Set-StrictMode -Version 2
$script:Version = "2027-04-18"

# Windows PowerShell 5.1 does not always offer TLS 1.2 by itself
try { [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12 } catch { }

function Get-LWKSettingsPath {
    if ($env:LWK_SETTINGS) { return $env:LWK_SETTINGS }
    $base = $env:APPDATA
    if (-not $base) { $base = Join-Path $HOME ".config" }
    return (Join-Path (Join-Path $base "LWKViewer") "settings.json")
}

function Get-LWKSettings {
    $p = Get-LWKSettingsPath
    $out = @{}
    if (Test-Path -LiteralPath $p) {
        try {
            $o = [IO.File]::ReadAllText($p) | ConvertFrom-Json
            foreach ($prop in $o.PSObject.Properties) { $out[$prop.Name] = $prop.Value }
        } catch { }
    }
    return $out
}

function Save-LWKSettings([hashtable]$Settings) {
    $p = Get-LWKSettingsPath
    $dir = Split-Path -Parent $p
    if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
    $json = ($Settings | ConvertTo-Json -Depth 5)
    # UTF-8 without a BOM: the Rhino plugin (Python) reads the same file
    [IO.File]::WriteAllText($p, $json, (New-Object Text.UTF8Encoding $false))
}

function Get-LWKSetting([string]$Name, [string]$Default = "") {
    $s = Get-LWKSettings
    if ($s.ContainsKey($Name) -and $s[$Name]) { return [string]$s[$Name] }
    return $Default
}

function Set-LWKSetting([string]$Name, $Value) {
    $s = Get-LWKSettings
    $s[$Name] = $Value
    Save-LWKSettings $s
}

# "FE-01 East elevation" -> FE-01, East elevation (as lwk_publish.split_sheet_name)
function Split-LWKSheetName([string]$Title) {
    $t = ($Title -replace '\s+', ' ').Trim()
    $m = [regex]::Match($t, '^([A-Za-z]{0,4}[-_ ]?\d[\w.\-/]*)\s*[-:\u2013]?\s+(.+)$')
    if ($m.Success) { return @($m.Groups[1].Value, $m.Groups[2].Value) }
    if (-not $t) { $t = "Sheet" }
    return @($t, $t)
}

function Get-LWKServer([string]$Server) {
    $s = $Server.Trim().TrimEnd('/')
    if ($s -and $s -notmatch '^https?://') { $s = "https://" + $s }
    return $s
}

function Get-LWKQuery([hashtable]$Query) {
    $parts = @()
    foreach ($k in $Query.Keys) {
        $v = $Query[$k]
        if ($null -eq $v) { $v = "" }
        $parts += ([uri]::EscapeDataString([string]$k) + "=" + [uri]::EscapeDataString([string]$v))
    }
    return ($parts -join "&")
}

# The server's reason for a refusal, and its HTTP status, from either PowerShell
function Get-LWKError($Err) {
    $status = 0
    try { $status = [int]$Err.Exception.Response.StatusCode } catch { }
    $msg = ""
    try {
        if ($Err.ErrorDetails -and $Err.ErrorDetails.Message) {
            $d = $Err.ErrorDetails.Message | ConvertFrom-Json
            if ($d.detail) { $msg = [string]$d.detail }
        }
    } catch {
        if ($Err.ErrorDetails) { $msg = [string]$Err.ErrorDetails.Message }
    }
    if (-not $msg) { $msg = $Err.Exception.Message }
    return @{ Status = $status; Message = $msg }
}

<# One call to the viewer: a JSON body, a file, or nothing. Busy servers
   (5xx) and lost connections are tried again (2, 4, 8 s); a refusal is not. #>
function Invoke-LWK {
    param([string]$Method = "POST", [string]$Path, [hashtable]$Query = $null, $Json = $null, [string]$InFile = "",
          [string]$Server = "", [string]$Token = "", [string]$Project = "", [int]$Retries = 3, [double]$Wait = 2, [switch]$NoToken)
    if (-not $Server) { $Server = Get-LWKSetting "server" }
    if (-not $Token -and -not $NoToken) { $Token = Get-LWKSetting "token" }
    $url = (Get-LWKServer $Server) + $Path
    if ($Query) { $url += "?" + (Get-LWKQuery $Query) }
    $h = @{ "User-Agent" = "LWK-Viewer-Sync-Windows/$script:Version"; "Accept" = "application/json" }
    if ($Token) { $h["X-Viewer-Token"] = $Token }
    if ($Project) { $h["X-Project"] = $Project }
    for ($i = 0; $i -le $Retries; $i++) {
        try {
            $a = @{ Uri = $url; Method = $Method; Headers = $h; UseBasicParsing = $true; TimeoutSec = 3600 }
            if ($InFile) { $a["InFile"] = $InFile; $a["ContentType"] = "application/octet-stream" }
            elseif ($null -ne $Json) { $a["Body"] = [Text.Encoding]::UTF8.GetBytes(($Json | ConvertTo-Json -Depth 6)); $a["ContentType"] = "application/json" }
            return (Invoke-RestMethod @a)
        } catch {
            $e = Get-LWKError $_
            if (($e.Status -ge 400 -and $e.Status -lt 500) -or $i -eq $Retries) {
                if ($e.Status -eq 0) { $e.Message = "No connection to $(Get-LWKServer $Server) ($($e.Message))" }
                $ex = New-Object Exception $e.Message
                $ex.Data["Status"] = $e.Status
                throw $ex
            }
            Start-Sleep -Milliseconds ([int](1000 * $Wait * [math]::Pow(2, $i)))
        }
    }
}

function Connect-LWKViewer {
    param([string]$Server = "", [System.Management.Automation.PSCredential]$Credential = $null, [string]$Project = "")
    if (-not $Server) { $Server = Read-Host ("Viewer address [" + (Get-LWKSetting "server") + "]") }
    if (-not $Server) { $Server = Get-LWKSetting "server" }
    if (-not $Server) { throw "Give the viewer's address" }
    if (-not $Credential) {
        $Credential = Get-Credential -UserName (Get-LWKSetting "email") -Message "LWK Viewer: your email and passphrase"
        if (-not $Credential) { throw "Not signed in" }
    }
    $pw = $Credential.GetNetworkCredential().Password
    $d = Invoke-LWK -Path "/api/login" -Server $Server -NoToken -Json @{ name = $Credential.UserName; passphrase = $pw; long = $true } -Retries 1
    if (-not $d.token) { throw "The server did not give a token" }
    $s = Get-LWKSettings
    $s["server"] = (Get-LWKServer $Server); $s["email"] = $Credential.UserName; $s["token"] = [string]$d.token
    if ($Project) { $s["project"] = $Project }
    Save-LWKSettings $s
    return $d
}

function Publish-LWKModel([string]$Project, [string]$File, [string]$Source, [string]$Name = "", [string]$Company = "LWK", [string]$Discipline = "") {
    $q = @{ file = (Split-Path -Leaf $File); source = $Source; name = $Name; company = $Company; discipline = $Discipline }
    return Invoke-LWK -Path ("/api/admin/projects/" + [uri]::EscapeDataString($Project) + "/publish-model") -Query $q -InFile $File
}

function Publish-LWKSheet([string]$Project, [string]$File, [string]$Number, [string]$Name = "", [string]$Set = "") {
    $q = @{ file = (Split-Path -Leaf $File); number = $Number; name = $Name; set = $Set }
    return Invoke-LWK -Path ("/api/admin/projects/" + [uri]::EscapeDataString($Project) + "/publish-sheet") -Query $q -InFile $File
}

<# A DWG (and its xrefs, zipped with it) drawn by the server into the set
   "<source> - DWG" (the server names it with a middle dot); waits for the drawing to be done (up to $WaitSeconds). #>
function Publish-LWKCad {
    param([string]$Project, [string]$Dwg, [string]$Source, [string[]]$Xrefs = @(), [int]$WaitSeconds = 600, [double]$Poll = 3)
    $send = $Dwg
    $tmp = $null
    $xs = @($Xrefs | Where-Object { $_ -and (Test-Path -LiteralPath $_) -and ((Resolve-Path -LiteralPath $_).Path -ne (Resolve-Path -LiteralPath $Dwg).Path) })
    if ($xs.Count) {
        $tmp = Join-Path ([IO.Path]::GetTempPath()) ("lwk-" + [guid]::NewGuid().ToString("N").Substring(0, 8))
        New-Item -ItemType Directory -Path $tmp | Out-Null
        $send = Join-Path $tmp (([IO.Path]::GetFileNameWithoutExtension($Dwg)) + ".zip")
        Compress-Archive -LiteralPath (@($Dwg) + $xs) -DestinationPath $send
    }
    try {
        $q = @{ file = (Split-Path -Leaf $send); source = $Source; drawing = (Split-Path -Leaf $Dwg) }
        $d = Invoke-LWK -Path ("/api/admin/projects/" + [uri]::EscapeDataString($Project) + "/publish-cad") -Query $q -InFile $send
    } finally {
        if ($tmp) { Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue }
    }
    $t0 = Get-Date
    $j = $null
    while (((Get-Date) - $t0).TotalSeconds -lt $WaitSeconds) {
        Start-Sleep -Milliseconds ([int](1000 * $Poll))
        $j = Invoke-LWK -Method GET -Path ("/api/import/cad/" + $d.job) -Project $Project
        if ($j.message) { Write-Host ("  DWG: " + $j.message) }
        if ($j.status -eq "done" -or $j.status -eq "failed") { break }
    }
    return @{ job = $d.job; set = $d.set; status = $(if ($j) { $j.status } else { "waiting" }); sheets = $(if ($j -and $j.PSObject.Properties["sheets"]) { @($j.sheets) } else { @() });
              message = $(if ($j) { [string]$j.message } else { "" }) }
}

<# Everything in a folder: the model (.ifc / .glb / .gltf / .3dm - the
   largest, if there are several) and each PDF as a sheet in the set named
   after the source. Writes result.json beside (or to $Result). #>
function Publish-LWKFolder {
    param([string]$Folder, [string]$Project, [string]$Source, [string]$Name = "", [string]$Result = "", [switch]$NoModel)
    $files = @(Get-ChildItem -LiteralPath $Folder -Recurse -File)
    $models = @($files | Where-Object { $_.Extension -match '^\.(ifc|glb|gltf|3dm)$' } | Sort-Object Length -Descending)
    $pdfs = @($files | Where-Object { $_.Extension -eq ".pdf" } | Sort-Object Name)
    $out = [ordered]@{ project = $Project; source = $Source; model = $null; sheets = @(); errors = @(); left_out = @() }
    if (-not $NoModel -and $models.Count) {
        $m = $models[0]
        if ($models.Count -gt 1) { $out.left_out = @($models | Select-Object -Skip 1 | ForEach-Object { $_.Name }) }
        Write-Host ("Model: " + $m.Name + " (" + [math]::Round($m.Length / 1MB, 1) + " MB) ...")
        try {
            $nm = $Name
            if (-not $nm) { $nm = [IO.Path]::GetFileNameWithoutExtension($m.Name) }
            $d = Publish-LWKModel -Project $Project -File $m.FullName -Source $Source -Name $nm
            $out.model = [ordered]@{ file = $m.Name; updated = [bool]$d.updated; status = [string]$d.ref.status; version = $d.ref.version; id = [string]$d.ref.id }
        } catch { $out.errors += ($m.Name + ": " + $_.Exception.Message) }
    }
    foreach ($p in $pdfs) {
        $nn = Split-LWKSheetName ([IO.Path]::GetFileNameWithoutExtension($p.Name))
        try {
            $r = Publish-LWKSheet -Project $Project -File $p.FullName -Number $nn[0] -Name $nn[1] -Set $Source
            $out.sheets += [ordered]@{ number = [string]$r.number; status = [string]$r.status }
            Write-Host ("Sheet " + $r.number + ": " + $r.status)
        } catch { $out.errors += ($p.Name + ": " + $_.Exception.Message) }
    }
    $out.link = (Get-LWKServer (Get-LWKSetting "server")) + "/model.html?project=" + [uri]::EscapeDataString($Project)
    if (-not $Result) { $Result = Join-Path $Folder "result.json" }
    [IO.File]::WriteAllText($Result, ($out | ConvertTo-Json -Depth 5), (New-Object Text.UTF8Encoding $false))
    return $out
}

<# A consultant model's issues in the viewer, as BCF in that model's own
   coordinates (GET /api/refs/<id>/issues.bcfzip): for Archicad's Issue
   Organizer > Import. Saved only when there are any. -> @{ count; path } #>
function Save-LWKModelIssues {
    param([string]$Project, [string]$RefId, [string]$Name, [string]$Folder = "", [switch]$Closed)
    if (-not $Folder) { $Folder = $env:LWK_ISSUES_DIR }
    if (-not $Folder) {
        $docs = [Environment]::GetFolderPath("MyDocuments")
        if (-not $docs) { $docs = $HOME }
        $Folder = Join-Path $docs "LWK Viewer"
    }
    if (-not (Test-Path -LiteralPath $Folder)) { New-Item -ItemType Directory -Path $Folder -Force | Out-Null }
    $safe = ($Name -replace '[\/:*?"<>|]+', '_')
    $path = Join-Path $Folder ($safe + " issues.bcfzip")
    $tmp = $path + ".part"
    $h = @{ "X-Viewer-Token" = (Get-LWKSetting "token"); "X-Project" = $Project; "User-Agent" = "LWK-Viewer-Sync-Windows/$script:Version" }
    $url = (Get-LWKServer (Get-LWKSetting "server")) + "/api/refs/" + [uri]::EscapeDataString($RefId) + "/issues.bcfzip?closed=" + $(if ($Closed) { "1" } else { "0" })
    try {
        $r = Invoke-WebRequest -Uri $url -Headers $h -UseBasicParsing -OutFile $tmp -PassThru -TimeoutSec 600
    } catch {
        $e = Get-LWKError $_
        throw ("The issues were not fetched: " + $e.Message)
    }
    $n = 0
    $v = $r.Headers["X-Issues"]
    if ($v -is [array]) { $v = $v[0] }
    if ($v) { $n = [int]$v }
    if ($n -gt 0) { Move-Item -LiteralPath $tmp -Destination $path -Force } else { Remove-Item -LiteralPath $tmp -Force -ErrorAction SilentlyContinue; $path = "" }
    return @{ count = $n; path = $path }
}

<# ---------------------------------------------------------------- Archicad
   Archicad 26+ answers JSON commands on localhost (ports 19723 to 19744)
   while it is open: the Publisher Set is published into a folder through it. #>
function Find-LWKArchicad([int[]]$Ports = (19723..19744)) {
    foreach ($port in $Ports) {
        try {
            $r = Invoke-RestMethod -Uri "http://127.0.0.1:$port" -Method Post -UseBasicParsing -TimeoutSec 2 -ContentType "application/json" `
                 -Body '{"command":"API.IsAlive"}'
            if ($r.succeeded -and $r.result.isAlive) { return $port }
        } catch { }
    }
    return $null
}

function Invoke-LWKArchicad([int]$Port, [string]$Command, $Parameters = $null) {
    $b = @{ command = $Command }
    if ($null -ne $Parameters) { $b["parameters"] = $Parameters }
    $r = Invoke-RestMethod -Uri "http://127.0.0.1:$Port" -Method Post -UseBasicParsing -TimeoutSec 3600 -ContentType "application/json" `
         -Body ([Text.Encoding]::UTF8.GetBytes(($b | ConvertTo-Json -Depth 6)))
    if (-not $r.succeeded) {
        $msg = "Archicad refused $Command"
        try { if ($r.error.message) { $msg += ": " + $r.error.message } } catch { }
        throw $msg
    }
    return $r.result
}

# Waits until the files in a folder stop changing (Archicad may still be writing)
function Wait-LWKQuiet([string]$Folder, [int]$Seconds = 120, [double]$Step = 1) {
    $last = ""
    $same = 0
    $t0 = Get-Date
    while (((Get-Date) - $t0).TotalSeconds -lt $Seconds) {
        $now = (@(Get-ChildItem -LiteralPath $Folder -Recurse -File -ErrorAction SilentlyContinue | ForEach-Object { $_.FullName + ":" + $_.Length }) -join "|")
        if ($now -and $now -eq $last) { $same++; if ($same -ge 2) { return $true } } else { $same = 0 }
        $last = $now
        Start-Sleep -Milliseconds ([int](1000 * $Step))
    }
    return $false
}

function Publish-LWKArchicad {
    param([string]$Project, [string]$SetName = "LWK Viewer", [string]$Name = "", [int[]]$Ports = (19723..19744), [string]$Folder = "")
    $port = Find-LWKArchicad $Ports
    if (-not $port) {
        throw "Archicad is not open, or it does not answer (Archicad 26 or later). Open the project in Archicad and try again - or publish the set by hand to a folder and drop the folder on this launcher."
    }
    $info = Invoke-LWKArchicad $port "API.GetProductInfo"
    if ([int]$info.version -lt 26) { throw ("This is Archicad " + $info.version + ": Archicad 26 or later is needed.") }
    if (-not $Folder) {
        $Folder = Join-Path ([IO.Path]::GetTempPath()) ("lwk-archicad-" + [guid]::NewGuid().ToString("N").Substring(0, 8))
    }
    New-Item -ItemType Directory -Path $Folder -Force | Out-Null
    Write-Host ("Archicad " + $info.version + ": publishing the set '" + $SetName + "' ...")
    try {
        Invoke-LWKArchicad $port "API.PublishPublisherSet" @{ publisherSetName = $SetName; outputPath = $Folder } | Out-Null
    } catch {
        throw ([string]$_.Exception.Message + ". Check that the Publisher Set '" + $SetName + "' exists (Navigator > Publisher Sets), or publish it by hand to a folder and drop the folder on this launcher.")
    }
    Wait-LWKQuiet $Folder | Out-Null
    $nm = $Name
    if (-not $nm) { $nm = $SetName }
    return Publish-LWKFolder -Folder $Folder -Project $Project -Source ("Archicad: " + $nm) -Name $nm
}

Export-ModuleMember -Function Get-LWKSettingsPath, Get-LWKSettings, Save-LWKSettings, Get-LWKSetting, Set-LWKSetting, Split-LWKSheetName,
    Get-LWKServer, Invoke-LWK, Connect-LWKViewer, Publish-LWKModel, Publish-LWKSheet, Publish-LWKCad, Publish-LWKFolder,
    Find-LWKArchicad, Invoke-LWKArchicad, Wait-LWKQuiet, Publish-LWKArchicad, Save-LWKModelIssues
