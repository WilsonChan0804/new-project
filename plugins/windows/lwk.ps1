<#
  LWK Viewer publishing from Windows - what the AutoCAD and Archicad plugins run.

    lwk.ps1 login     [-Server <address>] [-Project <id>]
    lwk.ps1 folder    -Folder <dir> -Project <id> -Source "<App>: <name>" [-Name <name>] [-Result <json>]
    lwk.ps1 autocad   -Folder <dir of plotted PDFs> -Dwg <file.dwg> [-XrefList <txt>] -Project <id> -Source "AutoCAD: <file>" [-Result <json>]
    lwk.ps1 archicad  [-Project <id>] [-SetName "LWK Viewer"] [-Name <name in the viewer>] [-Folder <a folder published by hand>] [-NoIssues]
                      (then the open issues on that model in the viewer, as BCF in Documents\LWK Viewer, for Archicad's Issue Organizer)

  Exit code 0: done; 1: not done (the reason is printed, and written to -Result).
#>
[CmdletBinding()]
param(
    [Parameter(Position = 0)][string]$Command = "",
    [string]$Server = "", [string]$Project = "", [string]$Folder = "", [string]$Source = "", [string]$Name = "",
    [string]$Result = "", [string]$Dwg = "", [string]$XrefList = "", [string]$SetName = "",
    [System.Management.Automation.PSCredential]$Credential = $null, [int[]]$Ports = (19723..19744), [switch]$Pause, [switch]$NoIssues
)
$ErrorActionPreference = "Stop"
Import-Module (Join-Path $PSScriptRoot "LWKViewer.psm1") -Force

function Ask([string]$Prompt, [string]$Default) {
    $v = Read-Host ($Prompt + $(if ($Default) { " [" + $Default + "]" } else { "" }))
    if ($v) { return $v.Trim() }
    return $Default
}

function Done([int]$Code) {
    if ($Pause) { Read-Host "Press Enter to close" | Out-Null }
    exit $Code
}

function NeedSignIn {
    if (-not (Get-LWKSetting "token") -or -not (Get-LWKSetting "server")) {
        throw "Sign in first (LWK Viewer: Sign in) - once; it lasts a year."
    }
}

function Summary($r) {
    $lines = @()
    if ($r.Contains("model") -and $r.model) { $lines += ("Model " + $r.model.file + ": " + $(if ($r.model.updated) { "updated" } else { "added" }) + $(if ($r.model.status -eq "waiting") { " (being converted on the server)" } else { "" })) }
    if ($r.Contains("sheets") -and @($r.sheets).Count) {
        $by = @{}
        foreach ($s in $r.sheets) { $by[$s.status] = 1 + $(if ($by.ContainsKey($s.status)) { $by[$s.status] } else { 0 }) }
        $lines += ("Sheets: " + (($by.Keys | Sort-Object | ForEach-Object { "$($by[$_]) $_" }) -join ", "))
    }
    if ($r.Contains("dwg") -and $r.dwg) { $lines += ("DWG: " + $r.dwg.status + " - " + $r.dwg.message + " (set " + $r.dwg.set + ")") }
    foreach ($e in @($r.errors)) { $lines += ("Not sent: " + $e) }
    return ($lines -join "`n")
}

try {
    switch ($Command.ToLower()) {
        "login" {
            $d = Connect-LWKViewer -Server $Server -Credential $Credential -Project $Project
            Write-Host ("Signed in as " + $d.name + " on " + (Get-LWKSetting "server") + ".")
            Done 0
        }
        "folder" {
            NeedSignIn
            $r = Publish-LWKFolder -Folder $Folder -Project $Project -Source $Source -Name $Name -Result $Result
            Write-Host (Summary $r)
            Done $(if (@($r.errors).Count) { 1 } else { 0 })
        }
        "autocad" {
            NeedSignIn
            if (-not $Result) { $Result = Join-Path $Folder "result.json" }
            $r = Publish-LWKFolder -Folder $Folder -Project $Project -Source $Source -Result $Result -NoModel
            if ($Dwg) {
                $xs = @()
                if ($XrefList -and (Test-Path -LiteralPath $XrefList)) { $xs = @(Get-Content -LiteralPath $XrefList | Where-Object { $_.Trim() }) }
                try {
                    $r.dwg = Publish-LWKCad -Project $Project -Dwg $Dwg -Source $Source -Xrefs $xs
                } catch {
                    $r.errors += ("DWG: " + $_.Exception.Message)
                }
                [IO.File]::WriteAllText($Result, ($r | ConvertTo-Json -Depth 5), (New-Object Text.UTF8Encoding $false))
            }
            Write-Host (Summary $r)
            Done $(if (@($r.errors).Count) { 1 } else { 0 })
        }
        "archicad" {
            NeedSignIn
            if (-not $Project) { $Project = Ask "Viewer project" (Get-LWKSetting "project") }
            if (-not $Project) { throw "Which viewer project?" }
            Set-LWKSetting "project" $Project
            if ($Folder) {
                # a folder published by hand, dropped on the launcher
                if (-not $Name) { $Name = Ask "Name in the viewer" (Get-LWKSetting "archicad_name" (Split-Path -Leaf $Folder)) }
                Set-LWKSetting "archicad_name" $Name
                $r = Publish-LWKFolder -Folder $Folder -Project $Project -Source ("Archicad: " + $Name) -Name $Name -Result $Result
            } else {
                if (-not $SetName) { $SetName = Ask "Publisher Set to publish" (Get-LWKSetting "archicad_set" "LWK Viewer") }
                if (-not $Name) { $Name = Ask "Name in the viewer (the same name each time replaces the last)" (Get-LWKSetting "archicad_name" $SetName) }
                Set-LWKSetting "archicad_set" $SetName
                Set-LWKSetting "archicad_name" $Name
                $r = Publish-LWKArchicad -Project $Project -SetName $SetName -Name $Name -Ports $Ports
            }
            Write-Host (Summary $r)
            # the open issues on this model, for Archicad's Issue Organizer
            if (-not $NoIssues -and $r.model -and $r.model.id) {
                try {
                    $iss = Save-LWKModelIssues -Project $Project -RefId $r.model.id -Name $Name
                    $r.issues = $iss
                    if ($iss.count) {
                        Write-Host ("" + $iss.count + " open issue(s) on it in the viewer: in Archicad, Issue Organizer > Import, choose") -ForegroundColor Yellow
                        Write-Host ("  " + $iss.path) -ForegroundColor Yellow
                        if ($env:OS -eq "Windows_NT") { try { Start-Process explorer.exe -ArgumentList ('/select,"' + $iss.path + '"') } catch { } }
                    } else { Write-Host "No open issues on it in the viewer." }
                    if ($Result) { [IO.File]::WriteAllText($Result, ($r | ConvertTo-Json -Depth 5), (New-Object Text.UTF8Encoding $false)) }
                } catch { Write-Host $_.Exception.Message -ForegroundColor Yellow }
            }
            Write-Host ("Open: " + $r.link)
            Done $(if (@($r.errors).Count) { 1 } else { 0 })
        }
        default {
            Write-Host "lwk.ps1 login | folder | autocad | archicad  (see the top of this file)"
            Done 1
        }
    }
} catch {
    $msg = $_.Exception.Message
    Write-Host ("Not published: " + $msg) -ForegroundColor Red
    if ($Result) {
        try { [IO.File]::WriteAllText($Result, (@{ errors = @($msg) } | ConvertTo-Json), (New-Object Text.UTF8Encoding $false)) } catch { }
    }
    Done 1
}
