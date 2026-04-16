@echo off
echo Starting HackHub dev servers...
echo Frontend: Python server on port 8000
start "Frontend" /B python -m http.server 8000 --directory public
echo Backend: Node server on port 5173
cd server
npm install
start "Backend" /B npm start
cd ..
echo All servers started!
echo Frontend: http://localhost:8000
echo Backend: http://localhost:5173/api/health
pause
