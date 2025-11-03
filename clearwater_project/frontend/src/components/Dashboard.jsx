import React, { useEffect, useState } from 'react';
import axios from 'axios';
import FilterPanel from './FilterPanel';
import ChartView from './Chart';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function Dashboard({ tokenInfo, theme }) {
  const [data, setData] = useState(null);
  const [filters, setFilters] = useState({ region: '', facilityType: '' });

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


  const isDark = theme === 'dark';

  
  const pageBg = isDark ? '#1F2128' : '#F0F8FF'; 
  const cardBg = isDark ? '#2B2D36' : '#FFFFFF'; 
  const cardText = isDark ? '#F3F4F6' : '#000000'; 
  const headingText = isDark ? '#FFFFFF' : '#000000';
  const tableHeader = isDark 
  ? 'linear-gradient(180deg, #3F4254 0%, #2E3039 100%)'
  : 'linear-gradient(180deg, #acafb3ff 0%, #DEE2E6 100%)';

  const tableRowEven = isDark ? '#2E3039' : '#f8f9fa';
  const tableRowOdd = isDark ? '#252730' : '#f8f5f5ff';
  const btnPrimary = isDark ? '#4A90E2' : '#0d6efd'; 
  const btnText = '#FFFFFF';

  async function loadData(filters) {
    const params = {};
    if (filters.region) params.region = filters.region;
    if (filters.facilityType) params.facilityType = filters.facilityType;
   const res = await axios.get(`${API_BASE_URL}/data`, { params });
    setData(res.data);
  }

  useEffect(() => {
    loadData(filters);
  }, [filters]);

  if (!data)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundColor: pageBg }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );

  return (
    <div
      className="container-fluid px-3 px-md-4 py-4"
      style={{
        backgroundColor: pageBg,
        minHeight: '100vh',
        transition: 'all 0.3s ease',
      }}
    >
      <h2 className="fw-semibold mb-4 text-center text-md-start" style={{ color: headingText }}>
        Dashboard
      </h2>

      {/* Summary Cards */}
      <div className="row g-4">
        {/* Filters Card */}
        <div className="col-12 col-sm-6 col-md-6 col-lg-6 col-xl-3">
          <div
            className="card shadow-sm h-100"
            style={{
              backgroundColor: cardBg,
              color: cardText,
              transition: 'all 0.3s ease',
              border: isDark ? '1px solid #3A3D4A' : 'none',
            }}
          >
            <div className="card-body">
              <h5 className="card-title mb-3">Filters</h5>
              <FilterPanel filters={filters} setFilters={setFilters} theme={theme} />
              <div className="d-flex flex-wrap gap-2 mt-3">
                <button
                  className="btn"
                  style={{
                    backgroundColor: btnPrimary,
                    color: btnText,
                    borderRadius: '0.5rem',
                    padding: '0.45rem 0.9rem',
                    fontWeight: '500',
                  }}
                  onClick={() =>
                  window.open(
                 `${API_BASE_URL}/export/csv?region=${filters.region || ''}&facilityType=${filters.facilityType || ''}`
                       )

                  }
                >
                  Export CSV
                </button>
                <button
                  className="btn flex-grow-1"
                  style={{
                    backgroundColor: isDark ? '#3A3D4A' : '#E9ECEF',
                    color: isDark ? '#C9D4FF' : '#000',
                    border: 'none',
                  }}
                  onClick={() => loadData(filters)}
                >
                  Refresh Data
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Other Summary Cards */}
        {['Staff Summary', 'Training Summary', 'Infrastructure'].map((title, idx) => {
          const content = [
            <>
              <p>Operators: <strong>{data.summary.operators}</strong></p>
              <p>Avg Age: <strong>{data.summary.avgAge}</strong></p>
              <p>Years to Retire: <strong>{data.summary.avgYearsToRet}</strong></p>
            </>,
            <p>Training Completed: <strong>{data.summary.trainingPct}%</strong></p>,
            <>
              <p>Plants: <strong>{data.infrastructure.plants}</strong></p>
              <p>Pipelines (km): <strong>{data.infrastructure.pipelines_km}</strong></p>
              <p>Maintenance Backlog: <strong>{data.infrastructure.maintenance_backlog}</strong></p>
            </>,
          ];

          return (
            <div className="col-12 col-sm-6 col-md-6 col-lg-6 col-xl-3" key={idx}>
              <div
                className="card shadow-sm h-100"
                style={{
                  backgroundColor: cardBg,
                  color: cardText,
                  border: isDark ? '1px solid #3A3D4A' : 'none',
                  transition: 'all 0.3s ease',
                }}
              >
                <div className="card-body">
                  <h5 className="card-title">{title}</h5>
                  {content[idx]}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart Section */}
      <div
        className="card mt-4 shadow-sm"
        style={{
          backgroundColor: cardBg,
          color: cardText,
          border: isDark ? '1px solid #3A3D4A' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <div className="card-body">
          <h5 className="card-title">Staff by Age Group</h5>
          <div className="chart-container" style={{ overflowX: 'auto' }}>
            <ChartView staff={data.staff} theme={theme} />
          </div>
        </div>
      </div>

      {/* Staff Table */}
      <div
        className="card mt-4 shadow-sm"
        style={{
          backgroundColor: cardBg,
          color: cardText,
          border: isDark ? '1px solid #3A3D4A' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <div className="card-body">
          <h5 className="card-title mb-3">Staff List</h5>
          <div className="table-responsive">
           <table
  className="table table-bordered align-middle text-center mb-0"
  style={{
    color: cardText,
    border: isDark ? '1px solid #4A4C58' : '1px solid #dee2e6',
    borderCollapse: 'collapse',
  }}
>

             <thead
  style={{
    background: tableHeader,
    color: '#FFFFFF',
    fontWeight: '600',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    borderBottom: isDark ? '2px solid #4A4C58' : '2px solid #dee2e6',
  }}
>

                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Years to Retire</th>
                  <th>Region</th>
                  <th>Facility Type</th>
                  <th>Trained</th>
                </tr>
              </thead>
              <tbody>
                {data.staff.map((s, idx) => (
                  <tr
                    key={s.id}
                    style={{
                      backgroundColor: idx % 2 === 0 ? tableRowEven : tableRowOdd,
                      color: cardText,
                        borderBottom: isDark ? '2px solid #0e0e0fff' : '2px solid #afb2b6ff',
                    }}
                  >
                    <td>{s.fullName}</td>
                    <td>{s.age}</td>
                    <td>{s.yearsToRetirement}</td>
                    <td>{s.region}</td>
                    <td>{s.facilityType}</td>
                    <td>{s.continuingEdCompleted ? 'Yes' : 'No'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
