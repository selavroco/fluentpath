@echo off
setlocal
cd /d "%~dp0"
curl.exe -s -o NUL --max-time 1 http://127.0.0.1:4173/api/health
if not errorlevel 1 goto ready
echo Starting Alioth server...
start "" /min cmd /c "node server.js"
for /l %%i in (1,1,15) do (
  curl.exe -s -o NUL --max-time 1 http://127.0.0.1:4173/api/health
  if not errorlevel 1 goto ready
  timeout /t 1 /nobreak >nul
)
echo The server did not start. Run "node server.js" in this folder to see the error.
pause
exit /b 1
:ready
set "BROWSER=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%BROWSER%" set "BROWSER=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not exist "%BROWSER%" set "BROWSER=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%BROWSER%" set "BROWSER=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if exist "%BROWSER%" (
  start "" "%BROWSER%" --app=http://127.0.0.1:4173/admin --window-size=1280,900
) else (
  start "" "http://127.0.0.1:4173/admin"
)
endlocal
