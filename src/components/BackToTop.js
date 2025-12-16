import React, { useState, useEffect } from 'react';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300 || document.documentElement.scrollTop > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Check on mount
    toggleVisibility();

    window.addEventListener('scroll', toggleVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <style>{`
        .back-to-top-button {
          position: fixed;
          bottom: 30px;
          left: 30px;
          width: 55px;
          height: 55px;
          background: linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%);
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          color: white;
          font-size: 28px;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 0 8px 25px rgba(255, 107, 53, 0.4), 0 4px 12px rgba(0, 0, 0, 0.2);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 999999;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          visibility: hidden;
          transform: scale(0.8) translateY(20px);
          pointer-events: none;
        }

        .back-to-top-button.visible {
          opacity: 1;
          visibility: visible;
          transform: scale(1) translateY(0);
          pointer-events: auto;
        }

        .back-to-top-button:hover {
          background: linear-gradient(135deg, #ff5722 0%, #f4511e 100%);
          transform: scale(1.1) translateY(-5px);
          box-shadow: 0 12px 35px rgba(255, 107, 53, 0.6), 0 6px 15px rgba(0, 0, 0, 0.3);
        }

        .back-to-top-button:active {
          transform: scale(1.05) translateY(-2px);
          box-shadow: 0 6px 20px rgba(255, 107, 53, 0.5);
        }

        .back-to-top-button svg {
          width: 24px;
          height: 24px;
          fill: white;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .back-to-top-button.visible:hover {
          animation: bounce 0.6s ease infinite;
        }

        @media (max-width: 768px) {
          .back-to-top-button {
            bottom: 100px;
            left: 20px;
            width: 50px;
            height: 50px;
            font-size: 24px;
          }
          
          .back-to-top-button svg {
            width: 22px;
            height: 22px;
          }
        }

        @media (max-width: 480px) {
          .back-to-top-button {
            bottom: 90px;
            left: 15px;
            width: 45px;
            height: 45px;
          }
        }
      `}</style>
      
      <button
        className={`back-to-top-button ${isVisible ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 4l-8 8h5v8h6v-8h5z"/>
        </svg>
      </button>
    </>
  );
};

export default BackToTop;
