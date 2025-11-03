
# ClearWater Utility - Sample Dashboard Project

This repository contains a sample React frontend and Node.js (Express) backend for the ClearWater Utility dashboard technical challenge.

## Structure
- backend/ - Node.js Express API (mock auth + data endpoints)
- frontend/ - React single-page app
- clearwater.sql - sample SQL Server schema + seed data
- .env.example - example environment variables

## Run Locally
1. Backend
   - cd backend
   - copy `.env.example` -> `.env` and set DB connection or leave as mock
   - npm install
   - npm run dev
   - Server runs at http://localhost:4000

2. Frontend
   - cd frontend
   - npm install
   - npm start
   - App runs at http://localhost:3000

## Notes
- The backend uses a mocked login and mock data endpoint. Connection to SQL Server is stubbed; `db.js` contains example connection code using `mssql`.
- Export endpoints provide CSV export for simple report.

Design choices and tools:
## Frontend: 
- React (Vite + JSX)
- Bootstrap 5 for layout and responsive design
- Axios for API calls
- Chart.js for charts
- LocalStorage for persisting login session


## Backend:
   Express.js with simple routes to serve JSON;
   includes sample SQL schema for real DB wiring.
