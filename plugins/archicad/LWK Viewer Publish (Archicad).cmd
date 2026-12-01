@echo off
rem LWK Viewer: publish the open Archicad project's "LWK Viewer" Publisher Set to the viewer.
rem Or drop a folder Archicad published to onto this file to send that folder.
set "HERE=%~dp0"
if "%~1"=="" (
  powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%HERE%..\windows\lwk.ps1" archicad -Pause
) else (
  powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%HERE%..\windows\lwk.ps1" archicad -Folder "%~1" -Pause
)
