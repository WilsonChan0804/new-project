@echo off
rem LWK Viewer: sign in once (a year) - for the AutoCAD and Archicad plugins (and Rhino: the same settings).
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0lwk.ps1" login -Pause
