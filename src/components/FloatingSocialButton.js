import React, { useState } from 'react';

const FloatingSocialButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="floating-social-container"
      style={{
        position: 'fixed',
        bottom: '30px',
        left: '30px',
        zIndex: 9999
      }}>
      <style>
        {`
          @keyframes ballBounce {
            0%, 100% { 
              transform: translateY(0px) scale(1);
              box-shadow: 0 5px 15px rgba(59, 130, 246, 0.4), inset 0 -8px 16px rgba(0, 0, 0, 0.3), inset 0 8px 16px rgba(255, 255, 255, 0.4);
            }
            50% { 
              transform: translateY(-20px) scale(1.05);
              box-shadow: 0 25px 40px rgba(59, 130, 246, 0.6), inset 0 -12px 24px rgba(0, 0, 0, 0.4), inset 0 12px 24px rgba(255, 255, 255, 0.5);
            }
          }
          @keyframes socialSlideUp {
            0% { 
              opacity: 0;
              transform: translateY(20px) scale(0.8);
            }
            100% { 
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          .social-icons {
            position: absolute;
            bottom: 110px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            flex-direction: column;
            gap: 15px;
            opacity: 0;
            pointer-events: none;
            transition: all 0.3s ease;
            z-index: 10000;
            visibility: hidden;
          }
          .social-icons.open {
            opacity: 1;
            pointer-events: auto;
            visibility: visible;
          }
          .social-icon {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            animation: socialSlideUp 0.3s ease forwards;
            pointer-events: auto;
            z-index: 10001;
          }
          .social-icon:hover {
            transform: scale(1.2);
          }
          @media (max-width: 768px) {
            .social-main-btn {
              width: 50px !important;
              height: 50px !important;
            }
            .floating-social-container {
              bottom: 10px !important;
              left: 10px !important;
            }
            .social-main-btn svg {
              width: 24px !important;
              height: 24px !important;
            }
            .social-icon {
              width: 40px !important;
              height: 40px !important;
            }
            .social-icon svg {
              width: 18px !important;
              height: 18px !important;
            }
          }
        `}
      </style>
      
      <div className={`social-icons ${isOpen ? 'open' : ''}`}>
        <a 
          href="https://facebook.com/oraniumtech" 
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon"
          style={{ 
            background: 'linear-gradient(135deg, #1877f2, #42a5f5)',
            boxShadow: '0 4px 15px rgba(24, 119, 242, 0.4)',
            textDecoration: 'none'
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
        </a>
        
        <a 
          href="https://twitter.com/oraniumtech" 
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon"
          style={{ 
            background: 'linear-gradient(135deg, #1da1f2, #42a5f5)',
            boxShadow: '0 4px 15px rgba(29, 161, 242, 0.4)',
            textDecoration: 'none'
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
          </svg>
        </a>
        
        <a 
          href="https://linkedin.com/company/oraniumtech" 
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon"
          style={{ 
            background: 'linear-gradient(135deg, #0077b5, #42a5f5)',
            boxShadow: '0 4px 15px rgba(0, 119, 181, 0.4)',
            textDecoration: 'none'
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        </a>
        
        <a 
          href="https://instagram.com/oraniumtech" 
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon"
          style={{ 
            background: 'linear-gradient(135deg, #e4405f, #f56565)',
            boxShadow: '0 4px 15px rgba(228, 64, 95, 0.4)',
            textDecoration: 'none'
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        </a>
      </div>
      
      <button
        className="social-main-btn"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '70px',
          height: '70px',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 30% 30%, #60a5fa 0%, #3b82f6 30%, #1e40af 60%, #00315d 100%)',
          border: '3px solid rgba(255, 255, 255, 0.3)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'ballBounce 2s ease-in-out infinite',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
      </button>
    </div>
  );
};

export default FloatingSocialButton;