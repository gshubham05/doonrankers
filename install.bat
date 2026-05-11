@echo off
echo Installing DoonAcademy...
echo.
set NEXT_TELEMETRY_DISABLED=1
set npm_config_ignore_scripts=false
echo Trying npm install...
npm install --prefer-offline 2>nul
if %errorlevel% neq 0 (
    echo npm failed, trying with --ignore-scripts...
    npm install --ignore-scripts
)
if %errorlevel% neq 0 (
    echo Trying yarn...
    yarn install
)
echo.
echo Done! Run: npm run dev
pause
