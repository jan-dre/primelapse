@echo off
echo PrimeLapse - full reset and start
echo.
set PATH=%PATH%;C:\Program Files\nodejs
cd /d "%~dp0"
npm run dev:clean
pause
