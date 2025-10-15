import React, { useEffect, useState, useRef } from 'react';
import ctaBannerImage from '../images/cta_banner.webp';

const CTABanner = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', contact: '', course: '' });
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showModal]);

  return (
    <section ref={sectionRef} style={{
      minHeight: '70vh',
      display: 'flex',
      alignItems: 'center',
      padding: '4rem 2rem',
      backgroundColor: 'white'
    }}>
      <div className="cta-content" style={{
        display: 'flex',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto',
        gap: '4rem',
        width: '100%',
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 1s ease-out'
      }}>
        <div style={{
          flex: '1',
          display: 'flex',
          justifyContent: 'center',
          position: 'relative'
        }}>
          <style>
            {`
              @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-15px); }
              }
              @media (max-width: 768px) {
                section {
                  padding: 2rem 0.5rem !important;
                }
                .cta-content {
                  flex-direction: column !important;
                  gap: 1.5rem !important;
                  text-align: center !important;
                  background: linear-gradient(rgba(255,255,255,0.4), rgba(255,255,255,0.4)), url('../images/cta_banner.webp') !important;
                  background-size: cover !important;
                  background-position: center !important;
                  background-repeat: no-repeat !important;
                  padding: 1.5rem 1rem !important;
                  border-radius: 15px !important;
                  margin: 0 !important;
                  max-width: 100% !important;
                }
                .cta-content > div:first-child {
                  display: none !important;
                }
                .cta-content h2 {
                  font-size: 1.3rem !important;
                  line-height: 1.2 !important;
                  margin-bottom: 1rem !important;
                }
                .cta-content p {
                  font-size: 0.9rem !important;
                  line-height: 1.3 !important;
                  margin-bottom: 1.5rem !important;
                }
                .cta-buttons {
                  flex-direction: column !important;
                  gap: 1rem !important;
                }
                .cta-buttons button {
                  width: 100% !important;
                  padding: 0.8rem 1.5rem !important;
                }
                .desktop-text {
                  display: none !important;
                }
                .mobile-text {
                  display: inline !important;
                }
              }
            `}
          </style>
          <img 
            src={ctaBannerImage} 
            alt="CTA Banner" 
            style={{
              width: '100%',
              maxWidth: '600px',
              height: 'auto',
              borderRadius: '15px',
              transform: `translateX(${Math.sin(scrollY * 0.01) * 20}px)`,
              transition: 'transform 0.3s ease-out'
            }}
          />
          <div style={{
            position: 'absolute',
            top: '40px',
            right: '60px',
            width: '120px',
            height: '120px',
            backgroundColor: '#1e3a8a',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '48px',
            animation: 'float 2s ease-in-out infinite',
            boxShadow: '0 4px 12px rgba(30, 58, 138, 0.4)'
          }}>🚀</div>
        </div>
        <div style={{
          flex: '1',
          textAlign: 'left',
          paddingLeft: '2rem',
          position: 'relative',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateX(0)' : 'translateX(30px)',
          transition: 'opacity 1.2s ease-out 0.3s, transform 1.2s ease-out 0.3s'
        }}>
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '20px',
            fontSize: '2rem',
            color: 'rgba(0,49,93,0.1)',
            animation: 'float 4s ease-in-out infinite reverse'
          }}>💡</div>
          <div style={{
            position: 'absolute',
            bottom: '20px',
            right: '50px',
            fontSize: '1.8rem',
            color: 'rgba(0,102,204,0.15)',
            animation: 'float 3s ease-in-out infinite'
          }}>🎯</div>
          <h2 style={{ 
            marginBottom: '2rem', 
            fontSize: '3rem',
            color: '#00315d',
            fontWeight: '700',
            lineHeight: '1.2'
          }}>
            Kickstart Your Career<br/>in IT with Oranium Tech
          </h2>
          <p style={{
            fontSize: '1.2rem',
            color: '#6b7280',
            marginBottom: '2rem',
            lineHeight: '1.6'
          }}>
          Gain real-world experience through<br/>industry-focused training & placement support
          </p>
          <div className="cta-buttons" style={{ display: 'flex', gap: '1.5rem', marginTop: '3rem' }}>
            <button style={{
              background: 'linear-gradient(135deg, #00315d 0%, #004080 50%, #0066cc 100%)',
              color: 'white',
              border: '2px solid rgba(255,255,255,0.2)',
              padding: '1rem 2rem',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease'
            }} onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.filter = 'brightness(1.1)';
            }} onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.filter = 'brightness(1)';
            }}>Join Now</button>
            <button style={{
              background: 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 50%, #ffa726 100%)',
              color: 'white',
              border: '2px solid rgba(255,255,255,0.2)',
              padding: '1rem 2rem',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease'
            }} onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.filter = 'brightness(1.1)';
            }} onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.filter = 'brightness(1)';
            }} onClick={() => setShowModal(true)}>
              <span className="desktop-text">Get Free Career Guidance</span>
              <span className="mobile-text" style={{display: 'none'}}>Guidance</span>
            </button>
          </div>
        </div>
      </div>
      
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '15px',
            width: '400px',
            maxWidth: '90%',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{ marginBottom: '1.5rem', color: '#00315d', textAlign: 'center' }}>Get Free Career Guidance</h3>
            <form onSubmit={(e) => { e.preventDefault(); setShowModal(false); alert('Thank you! Our counselor will contact you soon.'); }}>
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  marginBottom: '1rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
                required
              />
              <input
                type="text"
                placeholder="Email / Mobile"
                value={formData.contact}
                onChange={(e) => setFormData({...formData, contact: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  marginBottom: '1rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
                required
              />
              <select
                value={formData.course}
                onChange={(e) => setFormData({...formData, course: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  marginBottom: '1.5rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
                required
              >
                <option value="">Select Preferred Course</option>
                <option value="selenium">Selenium Automation</option>
                <option value="fullstack">Full Stack Development</option>
                <option value="react-node">React + Node.js</option>
                <option value="data-science">Data Science with Python</option>
                <option value="machine-learning">Machine Learning</option>
                <option value="cybersecurity">Cybersecurity</option>
                <option value="cloud-computing">Cloud Computing</option>
              </select>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    flex: 1,
                    padding: '0.8rem',
                    border: '2px solid #e5e7eb',
                    borderRadius: '8px',
                    backgroundColor: 'white',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '0.8rem',
                    border: 'none',
                    borderRadius: '8px',
                    backgroundColor: '#00315d',
                    color: 'white',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default CTABanner;