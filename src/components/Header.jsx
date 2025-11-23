import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import { NavLink, useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();

  // ✅ Logout Handler
  const handleLogout = () => {
    // Remove saved login state
    localStorage.removeItem('Uid');
    localStorage.removeItem('Uname');

    // Redirect to login page
    navigate('/login');
  };

  const isLoggedIn = Boolean(localStorage.getItem('Uid'));

  return (
    <header
      style={{
        background: 'linear-gradient(135deg, #2E7D32 0%, #4CAF50 50%, #66BB6A 100%)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        position: 'relative',
        zIndex: 1000
      }}
    >
      {/* Top Info Bar */}
      <div
        style={{
          backgroundColor: 'rgba(0,0,0,0.1)',
          padding: '8px 0',
          fontSize: '14px',
          borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        <div className="container-fluid px-4">
          <div className="row align-items-center">
            <div className="col-md-8">
              <div className="d-flex align-items-center gap-4 text-white">
                <div className="d-flex align-items-center gap-2">
                  <FaMapMarkerAlt size={12} />
                  <span>Explore Hidden Gems Across India</span>
                </div>
                <div className="d-none d-md-flex align-items-center gap-2">
                  <FaPhone size={12} />
                  <span>+91 98765 43210</span>
                </div>
                <div className="d-none d-lg-flex align-items-center gap-2">
                  <FaEnvelope size={12} />
                  <span>info@hiddengems.com</span>
                </div>
              </div>
            </div>
            <div className="col-md-4 text-end">
              <div className="text-white">
                <small>🌟 Discover India's Best Kept Secrets</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="navbar navbar-expand-lg" style={{ padding: '1rem 0' }}>
        <div className="container-fluid px-4 d-flex justify-content-between align-items-center">
          {/* Logo */}
          <NavLink
            to="/"
            className="navbar-brand text-white"
            style={{
              fontWeight: 'bold',
              lineHeight: '1.2',
              fontSize: '1.8rem',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <div
              style={{
                background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
              }}
            >
              💎
            </div>
            <div>
              Hidden<br />
              <span style={{ color: '#FFD700', fontSize: '0.9em' }}>Gems</span>
            </div>
          </NavLink>

          {/* Nav Links */}
          <div className="d-none d-lg-flex gap-4">
            {['/', '/explore', '/about', '/feedback', '/signup', '/login'].map((path, i) => {
              const names = ['Home', 'Explore', 'About', 'Feedback', 'Signup', 'Login'];
              const icons = ['🏠', '🗺️', 'ℹ️', '💬', '✍️', '🔑'];

              // Hide Signup/Login if logged in
              if (isLoggedIn && (path === '/signup' || path === '/login')) return null;

              return (
                <NavLink
                  key={path}
                  to={path}
                  className="nav-link"
                  style={{
                    fontWeight: '600',
                    color: '#fff',
                    textDecoration: 'none',
                    padding: '12px 20px',
                    borderRadius: '25px',
                    background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '15px'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(255,255,255,0.2)';
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255,255,255,0.1)';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <span>{icons[i]}</span>
                  {names[i]}
                </NavLink>
              );
            })}

            {/* ✅ Logout Button (Visible only when logged in) */}
            {isLoggedIn && (
              <button
                onClick={handleLogout}
                style={{
                  fontWeight: '600',
                  color: '#fff',
                  padding: '12px 20px',
                  borderRadius: '25px',
                  background: 'rgba(255,255,255,0.15)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.3)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.15)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                🚪 Logout
              </button>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
