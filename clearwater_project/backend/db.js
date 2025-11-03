
/**
 * Example SQL Server (mssql) helper.
 * This file shows how to connect to SQL Server; currently not used by the mocked endpoints.
 */

const sql = require('mssql');

const config = {
  user: process.env.DB_USER || 'sa',
  password: process.env.DB_PASSWORD || 'your_password',
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_DATABASE || 'ClearWaterDB',
  port: parseInt(process.env.DB_PORT) || 1433,
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

async function query(q, params) {
  let pool = await sql.connect(config);
  const res = await pool.request().query(q);
  return res.recordset;
}

module.exports = { query };
