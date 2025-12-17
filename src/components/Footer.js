import React from 'react';

const Footer = ({ onHomeClick, onAboutClick, onContactClick, onCourseSelect }) => {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #475569 100%)',
      color: 'white',
      padding: '2.5rem 2rem 0rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <style>
        {`
          .footer-link {
            transition: all 0.3s ease;
            display: inline-block;
            position: relative;
          }
          .footer-link::after {
            content: '';
            position: absolute;
            width: 0;
            height: 2px;
            bottom: -2px;
            left: 0;
            background-color: #ff6b35;
            transition: width 0.3s ease;
          }
          .footer-link:hover {
            color: #ff6b35 !important;
          }
          .footer-link:hover::after {
            width: 100%;
          }
          .footer-contact {
            transition: all 0.3s ease;
            display: inline-block;
            position: relative;
          }
          .footer-contact::after {
            content: '';
            position: absolute;
            width: 0;
            height: 2px;
            bottom: -2px;
            left: 0;
            background-color: #ff6b35;
            transition: width 0.3s ease;
          }
          .footer-contact:hover {
            color: #ff6b35 !important;
          }
          .footer-contact:hover::after {
            width: 100%;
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
            footer {
              padding: 1.5rem 1rem 0rem !important;
            }
            .footer-content {
              flex-direction: column !important;
              gap: 0.75rem !important;
              text-align: center !important;
              padding: 0 0.5rem !important;
              margin-bottom: 1rem !important;
            }
            .footer-section {
              flex: none !important;
              margin-bottom: 0 !important;
            }
            .footer-section h3 {
              font-size: 1.15rem !important;
              margin-bottom: 0.75rem !important;
              padding-bottom: 0.5rem !important;
            }
            .footer-section h3 span {
              width: 40px !important;
            }
            .footer-link, .footer-contact {
              font-size: 0.9rem !important;
              padding: 0.2rem 0 !important;
              display: block !important;
            }
            .footer-section > div {
              gap: 0.5rem !important;
            }
            .footer-section:nth-child(2) > div {
              gap: 0.6rem !important;
            }
            .footer-section:nth-child(2) p {
              font-size: 0.85rem !important;
              margin: 0 !important;
              line-height: 1.3 !important;
              white-space: nowrap !important;
              overflow-x: auto !important;
            }
            .contact-number-line {
              white-space: nowrap !important;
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
            .footer-section:nth-child(3) > div {
              flex-direction: column !important;
              align-items: center !important;
            }
            .footer-section:nth-child(3) .footer-link {
              display: block !important;
              text-align: center !important;
              width: 100% !important;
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
        marginBottom: '2rem',
        maxWidth: '1400px',
        margin: '0 auto 2rem auto'
      }}>
        
        <div className="footer-section" style={{ flex: '1' }}>
          <h3 style={{ 
            marginBottom: '2rem', 
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#ffffff',
            position: 'relative',
            paddingBottom: '0.8rem'
          }}>
            Quick Links
            <span style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '60px',
              height: '3px',
              background: 'linear-gradient(90deg, #ff6b35 0%, #ff8c42 100%)',
              borderRadius: '2px'
            }}></span>
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <a href="#" onClick={(e) => { e.preventDefault(); onHomeClick?.(); }} className="footer-link" style={{ 
              color: '#cbd5e1', 
              textDecoration: 'none', 
              fontSize: '1.1rem',
              padding: '0.5rem 0',
              cursor: 'pointer'
            }}>Home</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onCourseSelect?.('Full-Stack Development'); }} className="footer-link" style={{ 
              color: '#cbd5e1', 
              textDecoration: 'none', 
              fontSize: '1.1rem',
              padding: '0.5rem 0',
              cursor: 'pointer'
            }}>Courses</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onAboutClick?.(); }} className="footer-link" style={{ 
              color: '#cbd5e1', 
              textDecoration: 'none', 
              fontSize: '1.1rem',
              padding: '0.5rem 0',
              cursor: 'pointer'
            }}>About Us</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onContactClick?.(); }} className="footer-link" style={{ 
              color: '#cbd5e1', 
              textDecoration: 'none', 
              fontSize: '1.1rem',
              padding: '0.5rem 0',
              cursor: 'pointer'
            }}>Contact</a>
          </div>
        </div>
        
        <div className="footer-section" style={{ flex: '1.2' }}>
          <h3 style={{ 
            marginBottom: '2rem', 
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#ffffff',
            position: 'relative',
            paddingBottom: '0.8rem'
          }}>
            Contact Info
            <span style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '60px',
              height: '3px',
              background: 'linear-gradient(90deg, #ff6b35 0%, #ff8c42 100%)',
              borderRadius: '2px'
            }}></span>
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <p style={{ margin: 0, color: '#bdc3c7', fontSize: '1.1rem' }}>
              <a href="mailto:oraniumtech@gmail.com" className="footer-contact" style={{ color: '#bdc3c7', textDecoration: 'none' }}>oraniumtech@gmail.com</a>
            </p>
            <p style={{ margin: 0, color: '#bdc3c7', fontSize: '1.1rem' }}>
              <span className="contact-number-line">Chrompet Branch: <a href="tel:+918072363772" className="footer-contact" style={{ color: '#bdc3c7', textDecoration: 'none' }}>8072363772</a> / <a href="tel:+919840076968" className="footer-contact" style={{ color: '#bdc3c7', textDecoration: 'none' }}>9840076968</a></span>
            </p>
            <p style={{ margin: 0, color: '#bdc3c7', fontSize: '1.1rem' }}>
              <span className="contact-number-line">Velachery Branch: <a href="tel:+918072363772" className="footer-contact" style={{ color: '#bdc3c7', textDecoration: 'none' }}>8072363772</a> / <a href="tel:+919840076968" className="footer-contact" style={{ color: '#bdc3c7', textDecoration: 'none' }}>9840076968</a></span>
            </p>
            <p style={{ margin: 0, color: '#bdc3c7', fontSize: '1.1rem' }}>Chennai, India (Head Office)</p>
          </div>
        </div>
        
        <div className="footer-section" style={{ flex: '1.2' }}>
          <h3 style={{ 
            marginBottom: '2rem', 
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#ffffff',
            position: 'relative',
            paddingBottom: '0.8rem'
          }}>
            Popular Courses
            <span style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '60px',
              height: '3px',
              background: 'linear-gradient(90deg, #ff6b35 0%, #ff8c42 100%)',
              borderRadius: '2px'
            }}></span>
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <a href="#" onClick={(e) => { e.preventDefault(); onCourseSelect?.('MERN Full-Stack Training'); }} className="footer-link" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.95rem', cursor: 'pointer' }}>Full Stack Training</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onCourseSelect?.('Azure Training'); }} className="footer-link" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.95rem', cursor: 'pointer' }}>Azure Training</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onCourseSelect?.('AWS Training'); }} className="footer-link" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.95rem', cursor: 'pointer' }}>AWS Training</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onCourseSelect?.('Data Science with Gen-AI Training'); }} className="footer-link" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.95rem', cursor: 'pointer' }}>Data Science with Gen AI Training</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onCourseSelect?.('DevOps Training'); }} className="footer-link" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.95rem', cursor: 'pointer' }}>DevOps Training</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onCourseSelect?.('Power BI Training'); }} className="footer-link" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.95rem', cursor: 'pointer' }}>Power BI Training</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onCourseSelect?.('Power Apps Training'); }} className="footer-link" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.95rem', cursor: 'pointer' }}>Power Platform Training</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onCourseSelect?.('Selenium Automation Training (Java/Python/C#)'); }} className="footer-link" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.95rem', cursor: 'pointer' }}>Selenium Training</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onCourseSelect?.('Playwright Automation Training (TypeScript)'); }} className="footer-link" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.95rem', cursor: 'pointer' }}>Playwright Training</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onCourseSelect?.('Generative AI Training'); }} className="footer-link" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.95rem', cursor: 'pointer' }}>Generative AI Training</a>
          </div>
        </div>
        

      </div>
      
      <div style={{
        borderTop: '2px solid rgba(96, 165, 250, 0.2)',
        paddingTop: '1rem',
        textAlign: 'center',
        background: 'rgba(0,0,0,0.1)',
        margin: '0 -2rem 0 -2rem',
        padding: '1rem 2rem'
      }}>
        <p style={{
          fontSize: '0.95rem',
          fontWeight: '500',
          color: '#bdc3c7',
          margin: 0
        }}>© 2025 Oranium Tech. Empowering IT Careers. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;