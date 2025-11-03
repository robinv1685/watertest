import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function Login({ onLogin, theme }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const isDark = theme === 'dark';

  useEffect(() => {
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.height = '100%';
    document.body.style.overflow = 'hidden';
    document.documentElement.style.height = '100%';
    document.body.style.fontFamily = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    document.body.style.backgroundColor = isDark ? '#1F2128' : '#F0F8FF'; // page bg

    return () => {
      document.body.style.margin = '';
      document.body.style.padding = '';
      document.body.style.height = '';
      document.body.style.backgroundColor = '';
      document.body.style.overflow = '';
      document.documentElement.style.height = '';
      document.body.style.fontFamily = '';
    };
  }, [isDark]);

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE_URL}/login`, { username, password });
      onLogin(res.data);
      setError('');
    } catch (err) {
      setError('Username or password is incorrect'); 
    }
  }

  const cardBg = isDark ? '#4a4a50ff' : '#ffffff';
  const textColor = isDark ? '#EAEAEA' : '#000000';
  const inputBg = isDark ? '#3A3D4A' : '#fff';
  const inputColor = isDark ? '#EAEAEA' : '#000';
  const btnBg = '#0d6efd';
  const btnText = '#fff';
  const errorColor = '#FF6B6B';

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        className="card shadow p-5"
        style={{
          maxWidth: '450px',        
          width: '100%',
          maxHeight: '95vh',
          overflow: 'auto',
          borderRadius: '20px',     
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)', 
          backgroundColor: cardBg,
          color: textColor,
          padding: '30px',
          transition: 'all 0.3s ease',
        }}
      >
        <h3 className="text-center mb-4" style={{ fontWeight: '600', color: textColor }}>Sign In</h3>
        <form onSubmit={submit}>
          <div className="mb-3">
            <label htmlFor="username" className="form-label" style={{ color: textColor }}>Username</label>
            <input
              id="username"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Enter username"
              style={{ borderRadius: '12px', padding: '12px', fontSize: '1rem', backgroundColor: inputBg, color: inputColor, border: '1px solid #888' }}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label" style={{ color: textColor }}>Password</label>
            <input
              id="password"
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter password"
              style={{ borderRadius: '12px', padding: '12px', fontSize: '1rem', backgroundColor: inputBg, color: inputColor, border: '1px solid #888' }}
            />
          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{
              backgroundColor: btnBg,
              color: btnText,
              fontWeight: '600',
              padding: '12px',
              borderRadius: '12px',
              fontSize: '1rem',
            }}
          >
            Login
          </button>

          <div
            style={{
              height: '24px',
              color: errorColor,
              textAlign: 'center',
              marginTop: '12px',
              fontWeight: '500',
              fontSize: '0.9rem',
              minHeight: '24px',
            }}
          >
            {error}
          </div>
        </form>

        <div className="text-center mt-3">
          <small className="text-muted" style={{ color: isDark ? '#CFCFCF' : '#6c757d' }}>
            Try <strong>admin/admin123</strong> (Admin) or <strong>viewer/viewer123</strong> (Viewer)
          </small>
        </div>
      </div>
    </div>
  );
}
