@echo off
echo Starting Restaurant Website...
echo.

echo Installing Backend Dependencies...
cd Backend
call npm install
echo Backend dependencies installed!
echo.

echo Starting Backend Server...
start cmd /k "npm run dev"
echo Backend server starting on http://localhost:5000
echo.

echo Installing Frontend Dependencies...
cd ..\Frontend
call npm install
echo Frontend dependencies installed!
echo.

echo Starting Frontend Development Server...
start cmd /k "npm run dev"
echo Frontend server starting on http://localhost:5173
echo.

echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Make sure MongoDB is running before using the application!
pause