# DoonAcademy - Installation Guide

## If npm install gets stuck (common fix)

The issue is usually Next.js trying to download a large platform-specific binary.

### Option 1: Use this command instead of plain `npm install`
```bash
npm install --ignore-scripts
```

### Option 2: Set environment variable first
```bash
# Windows (cmd)
set NEXT_TELEMETRY_DISABLED=1
npm install --ignore-scripts

# Mac / Linux
NEXT_TELEMETRY_DISABLED=1 npm install --ignore-scripts
```

### Option 3: Use yarn (usually faster)
```bash
npm install -g yarn
yarn install
```

### Option 4: Use pnpm (fastest)
```bash
npm install -g pnpm
pnpm install
```

### Option 5: Force skip optional deps
```bash
npm install --no-optional
```

## After installing, run:
```bash
npm run dev
```

## Credentials:
- Site: http://localhost:3000
- Admin panel: http://localhost:3000/admin/login
- Username: admin
- Password: DoonAdmin@2025

## Before going live, update these files:
1. `src/lib/constants.js` — phone, email, WhatsApp, address
2. `src/app/layout.js` — GTM-XXXXXXX, G-XXXXXXXXXX, YOUR_PIXEL_ID
3. `src/middleware.js` — JWT secret (set ADMIN_JWT_SECRET env var)
4. `src/app/admin/login/page.js` — Change default credentials via env vars
