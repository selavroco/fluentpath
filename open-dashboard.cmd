@echo off
setlocal
cd /d "%~dp0"
if exist "C:\Program Files\nodejs\node.exe" set "PATH=C:\Program Files\nodejs;%PATH%"
curl.exe -s -o NUL --max-time 1 http://127.0.0.1:4173/api/health
if not errorlevel 1 goto ready
echo Starting Alioth server...
start "" /min cmd /c "node server.js > server.log 2>&1"
for /l %%i in (1,1,15) do (
  curl.exe -s -o NUL --max-time 1 http://127.0.0.1:4173/api/health
  if not errorlevel 1 goto ready
  ping -n 2 127.0.0.1 >nul
)
echo The server did not start.
start "" cmd /c "type server.log & echo. & pause"
exit /b 1
:ready
if defined ALIOTH_NO_BROWSER goto end
set "BROWSER=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%BROWSER%" set "BROWSER=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not exist "%BROWSER%" set "BROWSER=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%BROWSER%" set "BROWSER=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if exist "%BROWSER%" (
  start "" "%BROWSER%" --app=http://127.0.0.1:4173/admin --window-size=1280,900
) else (
  start "" "http://127.0.0.1:4173/admin"
)
:end
endlocal
