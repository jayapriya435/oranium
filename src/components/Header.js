import React, { useState } from 'react';
const logo = require('../images/ORANIUM_LOGO.webp');

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      background: '#e6f2ff',
      boxShadow: '0 8px 32px rgba(0,49,93,0.12), 0 2px 8px rgba(0,49,93,0.08)',
      padding: '0.3rem 1.5rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      border: '1px solid rgba(255,255,255,0.2)',
      borderTop: 'none',
      minHeight: '60px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <a href="#home" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <img 
            src={logo} 
            alt="Oranium Tech Logo" 
            style={{
              height: '80px',
              width: 'auto',
              objectFit: 'contain',
              filter: 'drop-shadow(2px 2px 4px rgba(0,49,93,0.1))',
              cursor: 'pointer'
            }}
          />
        </a>
      </div>
      <button 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          fontSize: '1.5rem',
          color: '#00315d',
          cursor: 'pointer',
          position: 'absolute',
          right: '1rem'
        }}
        className="mobile-menu-btn"
      >
        ☰
      </button>
      <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', fontSize: '1rem' }} className="desktop-nav">
        <style>
          {`
            * {
              -webkit-tap-highlight-color: transparent !important;
              -webkit-touch-callout: none !important;
              -webkit-user-select: none !important;
              -moz-user-select: none !important;
              -ms-user-select: none !important;
              user-select: none !important;
              outline: none !important;
            }
            *:focus {
              outline: none !important;
              box-shadow: none !important;
            }
            button:focus, a:focus, input:focus {
              outline: none !important;
              -webkit-tap-highlight-color: transparent !important;
            }
            @keyframes gradientMove {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
            .nav-link {
              position: relative;
              transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
              padding: 0.5rem 1rem;
              border-radius: 12px;
              backdrop-filter: blur(10px);
            }
            .nav-link:hover {
              background: rgba(59, 130, 246, 0.1);
              transform: translateY(-2px);
              box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
              color: #00315d !important;
            }
            .nav-link::after {
              content: '';
              position: absolute;
              bottom: 0;
              left: 0;
              width: 0;
              height: 3px;
              background: linear-gradient(90deg, #ff6b35, #ff8c42, #ffa726);
              transition: width 0.4s ease;
              border-radius: 2px;
            }
            .nav-link:hover::after {
              width: 100%;
              background: linear-gradient(90deg, #ff6b35, #ff8c42, #ffa726, #ff6b35, #ff8c42);
              background-size: 300% 100%;
              animation: gradientMove 2s linear infinite;
            }
            .nav-link.active::after {
              width: 100%;
              background: linear-gradient(90deg, #ff6b35, #ff8c42, #ffa726, #ff6b35, #ff8c42);
              background-size: 300% 100%;
              animation: gradientMove 2s linear infinite;
            }
            @media (max-width: 420px) {
              header {
                min-height: 60px !important;
                padding: 0.5rem 1rem !important;
                display: flex !important;
                flex-direction: row !important;
                justify-content: space-between !important;
                align-items: center !important;
                flex-wrap: nowrap !important;
              }
              header > div:first-child {
                display: flex !important;
                align-items: center !important;
                flex: 0 0 auto !important;
              }
              header img {
                height: 50px !important;
              }
              .desktop-nav { display: none !important; }
              .mobile-menu-btn { 
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                flex: 0 0 auto !important;
                margin: 0 !important;
                font-size: 2rem !important;
                padding: 0.5rem !important;
              }
              .mobile-nav {
                position: fixed;
                top: 0;
                right: -100%;
                width: 80%;
                height: 100vh;
                background: linear-gradient(135deg, #e6f2ff 0%, #f0f8ff 100%);
                backdrop-filter: blur(20px);
                border-left: 2px solid rgba(59, 130, 246, 0.3);
                padding: 2rem 1rem;
                display: flex;
                flex-direction: column;
                gap: 1rem;
                transform: translateX(0) rotateY(0deg);
                transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                box-shadow: -10px 0 30px rgba(0, 0, 0, 0.2);
                z-index: 9999;
              }
              .mobile-nav a {
                padding: 0.5rem 0.75rem;
                text-align: center;
                border-radius: 6px;
                font-size: 0.9rem;
              }
              .mobile-nav button {
                margin-top: 0.25rem;
                padding: 0.5rem 1rem;
                font-size: 0.8rem;
              }
            }
            @media (min-width: 421px) and (max-width: 768px) {
              header {
                min-height: 70px !important;
                padding: 0.75rem 1.5rem !important;
                display: flex !important;
                flex-direction: row !important;
                justify-content: space-between !important;
                align-items: center !important;
                flex-wrap: nowrap !important;
              }
              header > div:first-child {
                display: flex !important;
                align-items: center !important;
                flex: 0 0 auto !important;
              }
              header img {
                height: 60px !important;
              }
              .desktop-nav { display: none !important; }
              .mobile-menu-btn { 
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                flex: 0 0 auto !important;
                margin: 0 !important;
                font-size: 2.2rem !important;
                padding: 0.5rem !important;
              }
              .mobile-nav {
                position: fixed;
                top: 0;
                right: -100%;
                width: 75%;
                height: 100vh;
                background: linear-gradient(135deg, #e6f2ff 0%, #f0f8ff 100%);
                backdrop-filter: blur(20px);
                border-left: 2px solid rgba(59, 130, 246, 0.3);
                padding: 2rem 1.5rem;
                display: flex;
                flex-direction: column;
                gap: 1.5rem;
                transform: translateX(0) rotateY(0deg);
                transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                box-shadow: -10px 0 30px rgba(0, 0, 0, 0.2);
                z-index: 9999;
              }
              .mobile-nav a {
                padding: 0.75rem 1rem;
                text-align: center;
                border-radius: 8px;
              }
              .mobile-nav button {
                margin-top: 0.5rem;
                padding: 0.75rem 1.5rem;
                font-size: 0.9rem;
              }
            }
            .mobile-nav.open {
              right: 0 !important;
              transform: translateX(0) rotateY(0deg) !important;
            }
            .mobile-overlay {
              position: fixed;
              top: 0;
              left: 0;
              width: 100%;
              height: 100vh;
              background: rgba(0, 0, 0, 0.5);
              z-index: 9998;
              opacity: 0;
              visibility: hidden;
              transition: all 0.3s ease;
            }
            .mobile-overlay.open {
              opacity: 1;
              visibility: visible;
            }
          `}
        </style>
        <a href="#home" className="nav-link active" style={{ color: '#00315d', textDecoration: 'none', fontWeight: '600', background: 'rgba(59, 130, 246, 0.1)' }}>Home</a>
        <a href="#courses" className="nav-link" style={{ color: '#00315d', textDecoration: 'none', fontWeight: '600' }}>Courses</a>
        <a href="#about" className="nav-link" style={{ color: '#00315d', textDecoration: 'none', fontWeight: '600' }}>About</a>
        <a href="#careers" className="nav-link" style={{ color: '#00315d', textDecoration: 'none', fontWeight: '600' }}>Careers</a>
        <a href="#contact" className="nav-link" style={{ color: '#00315d', textDecoration: 'none', fontWeight: '600' }}>Contact</a>
        <button style={{
          background: 'linear-gradient(135deg, #00315d 0%, #1e40af 50%, #3b82f6 100%)',
          color: 'white',
          border: '2px solid rgba(255,255,255,0.2)',
          padding: '0.8rem 2rem',
          borderRadius: '25px',
          cursor: 'pointer',
          fontWeight: '700',
          fontSize: '1rem',
          boxShadow: '0 4px 15px rgba(0,49,93,0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
          transition: 'all 0.3s ease',
          textShadow: '0 1px 2px rgba(0,0,0,0.2)'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px) scale(1.05)';
          e.target.style.boxShadow = '0 8px 25px rgba(0,49,93,0.4), inset 0 1px 0 rgba(255,255,255,0.3)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0) scale(1)';
          e.target.style.boxShadow = '0 4px 15px rgba(0,49,93,0.3), inset 0 1px 0 rgba(255,255,255,0.2)';
        }}>Enroll Now</button>
      </nav>
      {isMenuOpen && <div className={`mobile-overlay ${isMenuOpen ? 'open' : ''}`} onClick={() => setIsMenuOpen(false)}></div>}
      {isMenuOpen && (
        <nav className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
          <a href="#home" className="nav-link active" style={{ color: '#00315d', textDecoration: 'none', fontWeight: '600', background: 'rgba(59, 130, 246, 0.1)' }}>Home</a>
          <a href="#courses" className="nav-link" style={{ color: '#00315d', textDecoration: 'none', fontWeight: '600' }}>Courses</a>
          <a href="#about" className="nav-link" style={{ color: '#00315d', textDecoration: 'none', fontWeight: '600' }}>About</a>
          <a href="#careers" className="nav-link" style={{ color: '#00315d', textDecoration: 'none', fontWeight: '600' }}>Careers</a>
          <a href="#contact" className="nav-link" style={{ color: '#00315d', textDecoration: 'none', fontWeight: '600' }}>Contact</a>
          <button style={{
            background: 'linear-gradient(135deg, #00315d 0%, #1e40af 50%, #3b82f6 100%)',
            color: 'white',
            border: '2px solid rgba(255,255,255,0.2)',
            padding: '0.8rem 2rem',
            borderRadius: '25px',
            cursor: 'pointer',
            fontWeight: '700',
            fontSize: '1rem',
            boxShadow: '0 4px 15px rgba(0,49,93,0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
            transition: 'all 0.3s ease',
            textShadow: '0 1px 2px rgba(0,0,0,0.2)'
          }}>Enroll Now</button>
        </nav>
      )}
    </header>
  );
};

export default Header;