@echo off
echo Setting up Restaurant Website Backend...

cd Backend
echo Installing backend dependencies...
npm install

echo.
echo Setup complete!
echo.
echo To start the backend server:
echo 1. Make sure MongoDB is running
echo 2. cd Backend
echo 3. npm run dev
echo.
echo Backend will run on http://localhost:5000
echo Frontend should run on http://localhost:5173 (Vite default)
echo.
pause