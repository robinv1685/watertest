
/**
 * Simple Express backend for ClearWater Utility dashboard
 * - Mock login with role "admin" or "viewer"
 * - /api/data returns mock JSON (could be replaced by SQL queries)
 * - /api/export/csv returns a simple CSV report
 */

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const stringify = require('csv-stringify').stringify;
const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

// Mock users
const users = {
  admin: { username: 'admin', password: 'admin123', role: 'Admin' },
  viewer: { username: 'viewer', password: 'viewer123', role: 'Viewer' }
};

// Mock data (could be replaced with DB queries)
const mockData = {
  staff: [
    { id:1, fullName:'Alice Johnson', age:34, yearsToRetirement:28, region:'North', facilityType:'Water Treatment Plant', continuingEdCompleted:true },
    { id:2, fullName:'Bob Smith', age:58, yearsToRetirement:7, region:'South', facilityType:'Pump Station', continuingEdCompleted:false },
    { id:3, fullName:'Carol Lee', age:45, yearsToRetirement:15, region:'East', facilityType:'Water Treatment Plant', continuingEdCompleted:true },
    { id:4, fullName:'Dan Brown', age:62, yearsToRetirement:3, region:'West', facilityType:'Pump Station', continuingEdCompleted:false }
  ],
  infrastructure: {
    plants: 2,
    pipelines_km: 120,
    maintenance_backlog: 7
  }
};

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = Object.values(users).find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  // Return a simple token (mocked)
  return res.json({ token: 'mock-token-' + user.role.toLowerCase(), role: user.role, username: user.username });
});

app.get('/api/data', (req, res) => {
  // Optionally accept filters via query parameters
  const { region, facilityType } = req.query;
  let staff = mockData.staff;
  if (region) staff = staff.filter(s => s.region === region);
  if (facilityType) staff = staff.filter(s => s.facilityType === facilityType);
  // Compute summaries
  const operators = staff.length;
  const avgAge = operators ? Math.round(staff.reduce((a,b)=>a+b.age,0)/operators) : 0;
  const avgYearsToRet = operators ? Math.round(staff.reduce((a,b)=>a+b.yearsToRetirement,0)/operators) : 0;
  const trainingPct = operators ? Math.round((staff.filter(s=>s.continuingEdCompleted).length / operators) * 100) : 0;

  res.json({
    staff,
    summary: {
      operators,
      avgAge,
      avgYearsToRet,
      trainingPct
    },
    infrastructure: mockData.infrastructure,
    filtersApplied: { region, facilityType }
  });
});

app.get('/api/export/csv', (req, res) => {
  // Export staff list as CSV (apply same filters if present)
  const { region, facilityType } = req.query;
  let staff = mockData.staff;
  if (region) staff = staff.filter(s => s.region === region);
  if (facilityType) staff = staff.filter(s => s.facilityType === facilityType);

  const columns = ['id','fullName','age','yearsToRetirement','region','facilityType','continuingEdCompleted'];
  const data = staff.map(s => columns.map(c => s[c]));
  res.setHeader('Content-Type','text/csv');
  res.setHeader('Content-Disposition','attachment; filename="staff_report.csv"');
  stringify([columns, ...data], (err, output) => {
    if (err) return res.status(500).send('Error generating CSV');
    res.send(output);
  });
});

app.listen(port, () => console.log(`ClearWater backend running on http://localhost:${port}`));
