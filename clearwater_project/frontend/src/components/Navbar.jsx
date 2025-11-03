import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Navbar({ theme, toggleTheme, onLogout, username }) {
  const isDark = theme === 'dark';

  const navBg = isDark ? 'rgba(40, 42, 52, 0.85)' : 'rgba(173, 216, 230, 0.85)';
  const navText = isDark ? '#F3F4F6' : '#000000';
  const buttonBg = isDark ? '#4A90E2' : '#ADD8E6';
  const buttonText = isDark ? '#FFFFFF' : '#000000';
  const buttonHover = isDark ? '#5DA0F5' : '#BEE3F8';

  return (
    <nav
      className="navbar sticky-top navbar-expand-lg shadow-sm"
      style={{
        backgroundColor: navBg,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        transition: 'all 0.3s ease',
        padding: '0.8rem 1.5rem',
        borderBottom: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.1)',
      }}
    >
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Brand */}
        <span
          className="navbar-brand mb-0 fs-4 fw-semibold"
          style={{ color: navText, letterSpacing: '0.3px' }}
        >
          ClearWater Utility
        </span>

        {/* Buttons */}
        <div className="d-flex gap-2">
          {username && (
            <button
              className="btn"
              style={{
                backgroundColor: buttonBg,
                color: buttonText,
                borderRadius: '0.5rem',
                padding: '0.45rem 0.9rem',
                fontWeight: '500',
                border: 'none',
                transition: '0.2s ease',
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = buttonHover)}
              onMouseLeave={(e) => (e.target.style.backgroundColor = buttonBg)}
              onClick={onLogout}
            >
              Logout
            </button>
          )}

          <button
            className="btn"
            style={{
              backgroundColor: buttonBg,
              color: buttonText,
              borderRadius: '0.5rem',
              padding: '0.45rem 0.9rem',
              fontWeight: '500',
              border: 'none',
              transition: '0.2s ease',
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = buttonHover)}
            onMouseLeave={(e) => (e.target.style.backgroundColor = buttonBg)}
            onClick={toggleTheme}
          >
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </div>
      </div>
    </nav>
  );
}
