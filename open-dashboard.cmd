@echo off
setlocal
cd /d "%~dp0"
if exist "C:\Program Files\nodejs\node.exe" set "PATH=C:\Program Files\nodejs;%PATH%"

rem Default: the real public console, so the controller shows the same accounts,
rem visits, results and online status as the site. Set ALIOTH_LOCAL=1 to force
rem the local-development console instead.
set "URL=https://selavroco.github.io/fluentpath/admin.html"

if not defined ALIOTH_LOCAL (
  curl.exe -s -o NUL --max-time 4 https://selavroco.github.io/fluentpath/admin.html
  if errorlevel 1 (
    echo Public site is unreachable - using the local console instead.
    set "ALIOTH_LOCAL=1"
  )
)

if defined ALIOTH_LOCAL (
  curl.exe -s -o NUL --max-time 1 http://127.0.0.1:4173/api/health
  if errorlevel 1 (
    echo Starting local Alioth server...
    start "" /min cmd /c "node server.js > server.log 2>&1"
    for /l %%i in (1,1,15) do (
      curl.exe -s -o NUL --max-time 1 http://127.0.0.1:4173/api/health
      if not errorlevel 1 goto ready
      ping -n 2 127.0.0.1 >nul
    )
    echo The local server did not start.
    start "" cmd /c "type server.log & echo. & pause"
    exit /b 1
  )
  set "URL=http://127.0.0.1:4173/admin"
)

:ready
if defined ALIOTH_NO_BROWSER goto end
set "BROWSER=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%BROWSER%" set "BROWSER=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not exist "%BROWSER%" set "BROWSER=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%BROWSER%" set "BROWSER=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if exist "%BROWSER%" (
  start "" "%BROWSER%" --app="%URL%" --window-size=1280,900
) else (
  start "" "%URL%"
)
:end
endlocal
