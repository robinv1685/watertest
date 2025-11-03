import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function App() {
  const [tokenInfo, setTokenInfo] = useState(null);
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    const savedToken = localStorage.getItem('tokenInfo');
    if (savedToken) setTokenInfo(JSON.parse(savedToken));
  }, []);

  useEffect(() => {
    if (tokenInfo) localStorage.setItem('tokenInfo', JSON.stringify(tokenInfo));
    else localStorage.removeItem('tokenInfo');
  }, [tokenInfo]);

  const handleLogout = () => setTokenInfo(null);

  return (
    <div
      className="min-vh-100 d-flex flex-column"
      style={{
        backgroundColor: theme === 'dark' ? '#1F2128' : '#F0F8FF',
        color: theme === 'dark' ? '#EAEAEA' : '#000',
        transition: 'all 0.3s ease',
      }}
    >
      {tokenInfo && (
        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
          onLogout={handleLogout}
          username={tokenInfo?.username}
        />
      )}

      <main className="flex-grow-1 d-flex align-items-center justify-content-center p-4">
        {!tokenInfo ? (
          <Login onLogin={setTokenInfo} theme={theme} />
        ) : (
          <Dashboard tokenInfo={tokenInfo} theme={theme} />
        )}
      </main>

      <footer
        className="text-center py-3 mt-auto"
        style={{
          backgroundColor: theme === 'dark' ? '#2B2D36' : '#E6F2FA',
          color: theme === 'dark' ? '#CFCFCF' : '#000',
          transition: 'all 0.3s ease',
        }}
      >
        <small>© {new Date().getFullYear()} ClearWater Utility</small>
      </footer>
    </div>
  );
}
