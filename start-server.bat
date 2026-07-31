@echo off
echo PrimeLapse Development Server
echo.
set PATH=%PATH%;C:\Program Files\nodejs
cd /d "%~dp0"

echo Stopping old server on port 3000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3000" ^| findstr "0.0.0.0:0"') do taskkill /F /PID %%a >nul 2>&1

timeout /t 2 /nobreak >nul

echo.
echo Open http://localhost:3000/de
echo.
npm run dev
pause
