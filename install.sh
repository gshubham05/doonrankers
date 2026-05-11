#!/bin/bash
echo "Installing DoonAcademy..."
export NEXT_TELEMETRY_DISABLED=1

echo "Trying npm install..."
npm install --prefer-offline 2>/dev/null

if [ $? -ne 0 ]; then
  echo "Trying npm install --ignore-scripts..."
  npm install --ignore-scripts
fi

if [ $? -ne 0 ]; then
  echo "Trying yarn..."
  yarn install
fi

echo ""
echo "Done! Run: npm run dev"
echo "Admin: http://localhost:3000/admin/login"
echo "Login: admin / DoonAdmin@2025"
