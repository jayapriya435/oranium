import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #475569 100%)',
      color: 'white',
      padding: '4rem 2rem 2rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <style>
        {`
          .footer-link {
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            transform-style: preserve-3d;
            display: inline-block;
          }
          .footer-link:hover {
            transform: scale(1.1);
            text-shadow: 0 5px 15px rgba(255,255,255,0.5);
            color: #ffffff !important;
          }
          .footer-contact {
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            transform-style: preserve-3d;
            display: inline-block;
          }
          .footer-contact:hover {
            transform: scale(1.1);
            text-shadow: 0 5px 15px rgba(255,255,255,0.5);
            color: #ffffff !important;
          }
          .social-icon {
            transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            transform-style: preserve-3d;
          }
          .social-icon:hover {
            transform: translateY(-8px) rotateZ(10deg) scale(1.2);
            filter: drop-shadow(0 10px 20px rgba(0,0,0,0.3));
          }

          @media (max-width: 768px) {
            .footer-content {
              flex-direction: column !important;
              gap: 2rem !important;
              text-align: center !important;
              padding: 0 1rem !important;
            }
            .footer-section {
              flex: none !important;
            }
            .footer-section h3 {
              font-size: 1.3rem !important;
              margin-bottom: 1rem !important;
            }
            .footer-link, .footer-contact {
              font-size: 1rem !important;
              padding: 0.3rem 0 !important;
              display: block !important;
            }
            .footer-section:first-child > div {
              display: flex !important;
              flex-direction: column !important;
              align-items: center !important;
            }
            .footer-social {
              justify-content: center !important;
              flex-wrap: nowrap !important;
              gap: 1rem !important;
              flex-direction: row !important;
              display: flex !important;
              align-items: center !important;
              width: 100% !important;
              margin: 0 auto !important;
              padding: 0 !important;
            }
            .social-icon {
              width: 35px !important;
              height: 35px !important;
              flex-shrink: 0 !important;
              display: flex !important;
              align-items: center !important;
              justify-content: center !important;
            }
            .social-icon svg {
              width: 35px !important;
              height: 35px !important;
            }
            .footer-section {
              text-align: center !important;
              width: 100% !important;
              display: flex !important;
              flex-direction: column !important;
              align-items: center !important;
              margin-bottom: 1.5rem !important;
            }
            .footer-section h3 {
              text-align: center !important;
              margin-bottom: 1rem !important;
            }
            .footer-section > div {
              display: flex !important;
              flex-direction: column !important;
              align-items: center !important;
              width: 100% !important;
            }
            .footer-section:last-child > div {
              flex-direction: row !important;
              justify-content: center !important;
            }
            footer > div:last-child p {
              font-size: 0.9rem !important;
            }
          }
        `}
      </style>
      
      <div className="footer-content" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '4rem',
        marginBottom: '3rem',
        maxWidth: '1400px',
        margin: '0 auto 3rem auto'
      }}>
        
        <div className="footer-section" style={{ flex: '1' }}>
          <h3 style={{ 
            marginBottom: '2rem', 
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#ffffff',
            borderBottom: '2px solid rgba(255, 255, 255, 0.3)',
            paddingBottom: '0.5rem'
          }}>Quick Links</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <a href="#home" className="footer-link" style={{ 
              color: '#cbd5e1', 
              textDecoration: 'none', 
              fontSize: '1.1rem',
              padding: '0.5rem 0'
            }}>Home</a>
            <a href="#courses" className="footer-link" style={{ 
              color: '#cbd5e1', 
              textDecoration: 'none', 
              fontSize: '1.1rem',
              padding: '0.5rem 0'
            }}>Courses</a>
            <a href="#about" className="footer-link" style={{ 
              color: '#cbd5e1', 
              textDecoration: 'none', 
              fontSize: '1.1rem',
              padding: '0.5rem 0'
            }}>About Us</a>
            <a href="#careers" className="footer-link" style={{ 
              color: '#cbd5e1', 
              textDecoration: 'none', 
              fontSize: '1.1rem',
              padding: '0.5rem 0'
            }}>Careers</a>
            <a href="#contact" className="footer-link" style={{ 
              color: '#cbd5e1', 
              textDecoration: 'none', 
              fontSize: '1.1rem',
              padding: '0.5rem 0'
            }}>Contact</a>
          </div>
        </div>
        
        <div className="footer-section" style={{ flex: '1.2' }}>
          <h3 style={{ 
            marginBottom: '2rem', 
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#ffffff',
            borderBottom: '2px solid rgba(255, 255, 255, 0.3)',
            paddingBottom: '0.5rem'
          }}>Contact Info</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <p style={{ margin: 0, color: '#bdc3c7', fontSize: '1.1rem' }}>
              <a href="mailto:oraniumtech@gmail.com" className="footer-contact" style={{ color: '#bdc3c7', textDecoration: 'none' }}>oraniumtech@gmail.com</a>
            </p>
            <p style={{ margin: 0, color: '#bdc3c7', fontSize: '1.1rem' }}>
              Chrompet Branch: <a href="tel:+919429694901" className="footer-contact" style={{ color: '#bdc3c7', textDecoration: 'none' }}>+91 094296 94901</a>
            </p>
            <p style={{ margin: 0, color: '#bdc3c7', fontSize: '1.1rem' }}>
              Velachery Branch: <a href="tel:+919403893157" className="footer-contact" style={{ color: '#bdc3c7', textDecoration: 'none' }}>+91 094038 93157</a>
            </p>
            <p style={{ margin: 0, color: '#bdc3c7', fontSize: '1.1rem' }}>Chennai, India (Head Office)</p>
          </div>
        </div>
        
        <div className="footer-section" style={{ flex: '1' }}>
          <h3 style={{ 
            marginBottom: '2rem', 
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#ffffff',
            borderBottom: '2px solid rgba(255, 255, 255, 0.3)',
            paddingBottom: '0.5rem'
          }}>Follow Us</h3>
          
          <div className="footer-social" style={{ 
            display: 'flex', 
            gap: '1.5rem',
            flexWrap: 'wrap',
            justifyContent: 'flex-start',
            alignItems: 'center'
          }}>
            <a href="https://facebook.com/oraniumtech" target="_blank" rel="noopener noreferrer" className="social-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="#1877f2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            
            <a href="https://instagram.com/oraniumtech" target="_blank" rel="noopener noreferrer" className="social-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="#e4405f">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            
            <a href="https://linkedin.com/company/oraniumtech" target="_blank" rel="noopener noreferrer" className="social-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="#0077b5">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            
            <a href="https://twitter.com/oraniumtech" target="_blank" rel="noopener noreferrer" className="social-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="#1da1f2">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      
      <div style={{
        borderTop: '2px solid rgba(96, 165, 250, 0.2)',
        paddingTop: '2rem',
        textAlign: 'center',
        background: 'rgba(0,0,0,0.1)',
        margin: '0 -2rem -2rem -2rem',
        padding: '2rem'
      }}>
        <p style={{
          fontSize: '1.1rem',
          fontWeight: '500',
          color: '#bdc3c7',
          margin: 0
        }}>© 2024 Oranium Tech. Empowering IT Careers. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;