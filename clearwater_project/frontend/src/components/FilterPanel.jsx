import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function FilterPanel({ filters, setFilters, theme }) {
  const isDark = theme === 'dark';
  const regions = ['', 'North', 'South', 'East', 'West'];
  const facilityTypes = ['', 'Water Treatment Plant', 'Pump Station'];

  const inputStyle = {
    backgroundColor: isDark ? '#555866ff' : '#ffffff', // soft gray for dark mode
    color: isDark ? '#F3F4F6' : '#000000',
    border: isDark ? '1px solid #cacbd1ff' : '1px solid #ced4da',
    borderRadius: '0.5rem',
    padding: '0.55rem 0.75rem',
    width: '100%',
    transition: 'all 0.3s ease',
  };

  const labelStyle = {
    color: isDark ? '#E2E3E7' : '#000000',
    fontWeight: '600',
    fontSize: '0.95rem',
  };

  return (
    <form className="row g-3">
      {/* Region Filter */}
      <div className="col-md-6">
        <label htmlFor="regionSelect" className="form-label" style={labelStyle}>
          Region
        </label>
        <select
          id="regionSelect"
          className="form-select"
          style={inputStyle}
          value={filters.region}
          onChange={(e) =>
            setFilters((f) => ({ ...f, region: e.target.value }))
          }
        >
          {regions.map((r) => (
            <option
              key={r}
              value={r}
              style={{
                backgroundColor: isDark ? '#2E3039' : '#fff',
                color: isDark ? '#F3F4F6' : '#000',
              }}
            >
              {r || 'All'}
            </option>
          ))}
        </select>
      </div>

      {/* Facility Type Filter */}
      <div className="col-md-6">
        <label
          htmlFor="facilitySelect"
          className="form-label"
          style={labelStyle}
        >
          Facility Type
        </label>
        <select
          id="facilitySelect"
          className="form-select"
          style={inputStyle}
          value={filters.facilityType}
          onChange={(e) =>
            setFilters((f) => ({ ...f, facilityType: e.target.value }))
          }
        >
          {facilityTypes.map((t) => (
            <option
              key={t}
              value={t}
              style={{
                backgroundColor: isDark ? '#2E3039' : '#fff',
                color: isDark ? '#F3F4F6' : '#000',
              }}
            >
              {t || 'All'}
            </option>
          ))}
        </select>
      </div>
    </form>
  );
}
