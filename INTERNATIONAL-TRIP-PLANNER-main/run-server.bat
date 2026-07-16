@echo off
SET PATH=%~dp0node;%PATH%
cd /d "%~dp0server"
node server.js
pause
