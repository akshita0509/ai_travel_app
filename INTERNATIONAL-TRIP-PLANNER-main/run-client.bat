@echo off
SET PATH=%~dp0node;%PATH%
cd /d "%~dp0client"
npm run dev
pause
