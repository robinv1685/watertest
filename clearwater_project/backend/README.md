
# Backend - ClearWater Utility

Run:
- npm install
- copy .env.example to .env and adjust if you want a real DB connection.
- npm run dev

Endpoints:
- POST /api/login  { username, password }
      ,Returns token, role, and username.
- GET /api/data?region=&facilityType=
      ,Returns staff, summaries, and infrastructure info. Filters are optional.
- GET /api/export/csv?region=&facilityType=
      ,Returns CSV of staff list. Filters are optional.
