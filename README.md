# PatangLab — Paper Trading Platform

Full-stack PatangLab marketing site and simulated paper-trading dashboard built with React, Express, and MongoDB. All market quotes and trades are simulated with a ₹1,00,000 virtual starting balance per account.

## Project Structure

- `backend/` — Express + Mongoose REST API (port `3003`)
- `frontend/` — Public marketing site & `/signup` redirect (port `3000`)
- `dashboard/` — Authenticated PatangLab paper-trading dashboard & auth screen (port `3001`)

## Setup

1. Install dependencies in each package:
   ```powershell
   npm --prefix backend install
   npm --prefix frontend install
   npm --prefix dashboard install
   ```

2. Configure environment files from the `.env.example` templates in:
   - `backend/.env` (`MONGODB_URI`, `PORT=3003`, `CLIENT_ORIGINS`, `AUTH_SECRET`)
   - `frontend/.env` (`PORT=3000`, `REACT_APP_DASHBOARD_URL=http://localhost:3001`)
   - `dashboard/.env` (`PORT=3001`, `REACT_APP_API_URL=http://localhost:3003`, `REACT_APP_SITE_URL=http://localhost:3000`)

3. Run all three apps in separate terminals:
   ```powershell
   # Terminal 1 — Backend API
   cd backend; npm run dev

   # Terminal 2 — Marketing site
   cd frontend; npm start

   # Terminal 3 — Trading dashboard
   cd dashboard; npm start
   ```

> **Note:** Each user receives an isolated paper-trading account and ledger on signup. MongoDB transactions require a replica set (e.g., MongoDB Atlas).
