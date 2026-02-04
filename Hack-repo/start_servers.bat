@echo off
title Hack Hub Launcher
echo ==========================================
echo      Starting Hack Hub Platform
echo ==========================================

echo.
echo [1/3] Starting API Backend (Node.js)...
start "Hack Hub API Server" /min cmd /c "cd server && npm start"

echo [2/3] Starting Web Server (Python)...
start "Hack Hub Web Server" /min cmd /c "python server.py"

echo [3/3] Launching Browser...
timeout /t 3 >nul
start http://localhost:8000

echo.
echo ==========================================
echo      Hack Hub is running!
echo ==========================================
echo.
echo Web Interface: http://localhost:8000
echo API Backend:   http://localhost:5173
echo.
echo Keep this window open or close the other windows to stop servers.
pause