@echo off
setlocal
cd /d "%~dp0"
curl.exe -s -o NUL --max-time 2 http://127.0.0.1:4173/api/health
if errorlevel 1 (
  echo Starting Fluentpath server...
  start "" /min cmd /c "node server.js"
  timeout /t 3 /nobreak >nul
)
start "" "http://127.0.0.1:4173/admin"
endlocal
