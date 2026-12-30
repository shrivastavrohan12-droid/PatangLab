# Zerodha Clone — Paper Trading Platform

Full-stack Zerodha-inspired landing site and paper-trading dashboard built with React, Express, and MongoDB. All market quotes and trades are simulated with a ₹1,00,000 virtual starting balance per account.

## Project Structure

- `backend/` — Express + Mongoose REST API (port `3003`)
- `frontend/` — Public landing site & signup flow (port `3000`)
- `dashboard/` — Authenticated paper-trading dashboard (port `3001`)

## Setup

1. Install dependencies in each package:
   ```powershell
   npm --prefix backend install
   npm --prefix frontend install
   npm --prefix dashboard install
   ```

2. Configure environment files from the `.env.example` templates in:
   - `backend/.env` (`MONGODB_URI`, `PORT=3003`, `CLIENT_ORIGINS`, `AUTH_SECRET`)
   - `frontend/.env` (`PORT=3000`, `REACT_APP_API_URL=http://localhost:3003`, `REACT_APP_DASHBOARD_URL=http://localhost:3001`)
   - `dashboard/.env` (`PORT=3001`, `REACT_APP_API_URL=http://localhost:3003`)

3. Run all three apps in separate terminals:
   ```powershell
   # Terminal 1 — Backend API
   cd backend; npm run dev

   # Terminal 2 — Landing site
   cd frontend; npm start

   # Terminal 3 — Trading dashboard
   cd dashboard; npm start
   ```

> **Note:** Each user receives an isolated paper-trading account and ledger on signup. MongoDB transactions require a replica set (e.g., MongoDB Atlas).
