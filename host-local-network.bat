@echo off
setlocal EnableExtensions

cd /d "%~dp0"

set "PORT=3000"
if not "%~1"=="" set "PORT=%~1"

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js is not installed or not in PATH.
  echo         Download Node.js LTS: https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [SETUP] Installing dependencies first...
  call npm.cmd install
  if errorlevel 1 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
  )
)

cls
echo ============================================================
echo   GK Fashion World ^& Kalpana Bridal Studio - Local Host
echo ============================================================
echo.
echo   This PC : http://localhost:%PORT%
echo.
echo   Local IP Addresses ^(open on phone/tablet on same Wi-Fi^):
node -e "const os=require('os'),p=process.argv[1];const ips=[];for(const[n,l]of Object.entries(os.networkInterfaces()))for(const x of l||[])if(x.family==='IPv4'&&!x.internal&&!x.address.startsWith('169.254.'))ips.push('    '+n.padEnd(16)+' -> http://'+x.address+':'+p);console.log(ips.length?ips.join('\n'):'    (No active Wi-Fi/LAN IPv4 address detected)');" "%PORT%"
echo.
echo   Tips:
echo   - If Windows Firewall asks for permission, click "Allow access"
echo     for Private networks so other devices can connect.
echo   - Press Ctrl+C in this window to stop the server.
echo ============================================================
echo.

if exist "node_modules\.bin\vite.cmd" (
  call "node_modules\.bin\vite.cmd" --host 0.0.0.0 --port %PORT%
) else (
  call npx.cmd vite --host 0.0.0.0 --port %PORT%
)
if errorlevel 1 (
  echo.
  echo [ERROR] Failed to start server on port %PORT%.
  echo         Try running with another port, e.g.: host-local-network.bat 3001
  pause
  exit /b 1
)
