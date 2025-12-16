import React, { useEffect, useRef, useState } from 'react';

const WhyChooseUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);
  const features = [
    { 
      icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="#1e3a8a"><path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z"/></svg>,
      title: 'Expert Mentors' 
    },
    { 
      icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="#1e3a8a"><path d="M12 15.5A3.5 3.5 0 0 1 8.5 12A3.5 3.5 0 0 1 12 8.5A3.5 3.5 0 0 1 15.5 12A3.5 3.5 0 0 1 12 15.5M19.43 12.98C19.47 12.66 19.5 12.33 19.5 12C19.5 11.67 19.47 11.34 19.43 11.02L21.54 9.37C21.73 9.22 21.78 8.95 21.66 8.73L19.66 5.27C19.54 5.05 19.27 4.96 19.05 5.05L16.56 6.05C16.04 5.65 15.48 5.32 14.87 5.07L14.49 2.42C14.46 2.18 14.25 2 14 2H10C9.75 2 9.54 2.18 9.51 2.42L9.13 5.07C8.52 5.32 7.96 5.66 7.44 6.05L4.95 5.05C4.73 4.96 4.46 5.05 4.34 5.27L2.34 8.73C2.22 8.95 2.27 9.22 2.46 9.37L4.57 11.02C4.53 11.34 4.5 11.67 4.5 12C4.5 12.33 4.53 12.65 4.57 12.97L2.46 14.63C2.27 14.78 2.21 15.05 2.34 15.27L4.34 18.73C4.46 18.95 4.73 19.03 4.95 18.95L7.44 17.94C7.96 18.34 8.52 18.68 9.13 18.93L9.51 21.58C9.54 21.82 9.75 22 10 22H14C14.25 22 14.46 21.82 14.49 21.58L14.87 18.93C15.48 18.68 16.04 18.34 16.56 17.94L19.05 18.95C19.27 19.03 19.54 18.95 19.66 18.73L21.66 15.27C21.78 15.05 21.73 14.78 21.54 14.63L19.43 12.98Z"/></svg>,
      title: 'Real-Time Projects' 
    },
    { 
      icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="#1e3a8a"><path d="M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C7.6 4 4 7.6 4 12S7.6 20 12 20 20 16.4 20 12 16.4 4 12 4M12 6C15.3 6 18 8.7 18 12S15.3 18 12 18 6 15.3 6 12 8.7 6 12 6M12 8C9.8 8 8 9.8 8 12S9.8 16 12 16 16 14.2 16 12 14.2 8 12 8M12 10C13.1 10 14 10.9 14 12S13.1 14 12 14 10 13.1 10 12 10.9 10 12 10Z"/><path d="M14 8L18 12L14 16V13H10V11H14V8Z" fill="#1e3a8a"/></svg>,
      title: '100% Placement Support' 
    },
    { 
      icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="#1e3a8a"><path d="M4 6H20V16H4M20 18A2 2 0 0 0 22 16V6C22 4.89 21.1 4 20 4H4A2 2 0 0 0 2 6V16A2 2 0 0 0 4 18H0V20H24V18H20Z"/></svg>,
      title: 'Flexible Online &\nClassroom Training' 
    }
  ];

  return (
    <section className="why-choose-section" style={{ 
      padding: '6rem 2rem 4rem', 
      background: 'linear-gradient(to top, #f0f8ff 0%, #d6e8ff 30%, #c2d9ff 70%, #b3ccff 100%)',
      position: 'relative',
      marginTop: '-5rem',
      zIndex: 1,
      margin: '0 2rem',
      borderRadius: '20px',
      boxShadow: 'inset 0 4px 8px rgba(255,255,255,0.3), inset 0 -4px 8px rgba(0,0,0,0.1), 0 8px 16px rgba(0,0,0,0.1)'
    }}>
      <div ref={sectionRef} style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 className="why-choose-heading" style={{ color: '#00315d', fontSize: '2.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', animation: isVisible ? 'fadeInUp 1s ease-out' : 'none', opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(30px)' }}>
          Why Choose Us
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#1e3a8a" style={{
            filter: 'drop-shadow(0 2px 4px rgba(30, 58, 138, 0.3))'
          }}>
            <path d="M5,16L3,5L8.5,12L12,5L15.5,12L21,5L19,16H5M19,19A1,1 0 0,1 18,20H6A1,1 0 0,1 5,19V18H19V19Z"/>
          </svg>
        </h2>
        <style>
          {`
            @keyframes float {
              0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
              25% { transform: translateY(-8px) rotate(5deg) scale(1.1); }
              50% { transform: translateY(-12px) rotate(-3deg) scale(1.05); }
              75% { transform: translateY(-6px) rotate(3deg) scale(1.1); }
            }
            @keyframes slideUp {
              from { 
                opacity: 0; 
                transform: translateY(30px); 
              }
              to { 
                opacity: 1; 
                transform: translateY(0); 
              }
            }
            @keyframes bounce {
              0%, 100% { transform: translateY(0) scale(1); }
              50% { transform: translateY(-15px) scale(1.1); }
            }
            @keyframes gradientMove {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
            @keyframes fadeInUp {
              0% {
                opacity: 0;
                transform: translateY(30px);
              }
              100% {
                opacity: 1;
                transform: translateY(0);
              }
            }
            @media (max-width: 1024px) {
              .why-choose-section {
                padding: 4rem 2rem !important;
              }
              .why-choose-content {
                gap: 2rem !important;
              }
            }
            @media (max-width: 768px) {
              .why-choose-section {
                background: #f0f8ff !important;
                margin: 0 !important;
                border-radius: 0 !important;
                box-shadow: none !important;
                padding: 6rem 1rem 2rem !important;
                margin-top: 3rem !important;
              }
            @media (max-width: 480px) {
              .why-choose-heading {
                font-size: 1.3rem !important;
              }
              .why-choose-content {
                grid-template-columns: 1fr !important;
                gap: 1rem !important;
              }
              .why-choose-item {
                padding: 0.8rem !important;
              }
            }
              .why-choose-heading {
                text-align: center !important;
                justify-content: center !important;
                font-size: 1.5rem !important;
                margin-left: 0 !important;
                white-space: nowrap !important;
              }
              .why-choose-content {
                display: grid !important;
                grid-template-columns: 1fr 1fr !important;
                gap: 1.5rem !important;
                padding: 0 1rem !important;
                align-items: center !important;
                position: relative !important;
              }

              .why-choose-item {
                width: 100% !important;
                min-width: auto !important;
                text-align: center !important;
                padding: 1rem !important;
                display: flex !important;
                flex-direction: column !important;
                align-items: center !important;
                justify-content: center !important;
              }
              .why-choose-separator {
                display: none !important;
              }
              .icon-circle {
                width: 60px !important;
                height: 60px !important;
                margin: 0 auto 0.5rem auto !important;
              }
              .why-choose-item h3 {
                font-size: 1rem !important;
                margin: 0 !important;
              }
            }
          `}
        </style>

      </div>
      <div className="why-choose-content" style={{
        display: 'flex',
        justifyContent: 'space-evenly',
        alignItems: 'flex-start',
        gap: '2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%'
      }}>
        {features.map((feature, index) => (
          <React.Fragment key={index}>
            <div className="why-choose-item" style={{
              textAlign: 'center',
              padding: '1rem',
              animation: `slideUp 0.6s ease-out ${index * 0.1}s both`,
              minWidth: '150px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-start'
            }}
            onMouseEnter={(e) => {
              const circle = e.currentTarget.querySelector('.icon-circle');
              circle.style.animation = 'bounce 0.6s ease-out';
            }}
            onAnimationEnd={(e) => {
              if (e.target.classList.contains('icon-circle')) {
                e.target.style.animation = '';
              }
            }}>
              <div className="icon-circle" style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'linear-gradient(145deg, #ffffff, #e6e6e6)',
                boxShadow: 'inset -8px -8px 15px rgba(0,0,0,0.1), inset 8px 8px 15px rgba(255,255,255,0.9), 0 8px 20px rgba(0,0,0,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 0 1rem 0',
                border: '2px solid rgba(255,255,255,0.8)',
                flexShrink: 0
              }}>
                <div style={{ transform: 'scale(0.9)' }}>{feature.icon}</div>
              </div>
              <h3 style={{ color: '#000000', margin: 0, fontSize: '1.5rem', whiteSpace: 'pre-line', textAlign: 'center', minHeight: '3rem', display: 'flex', alignItems: 'center' }}>{feature.title}</h3>
            </div>
            {index < features.length - 1 && (
              <div className="why-choose-separator" style={{
                width: '4px',
                height: '120px',
                background: 'linear-gradient(0deg, #ff6b35, #ff8c42, #ffa726, #ff6b35, #ff8c42)',
                backgroundSize: '100% 300%',
                animation: 'gradientMove 3s linear infinite',
                borderRadius: '2px',
                flexShrink: 0
              }}></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;