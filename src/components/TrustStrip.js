import React, { useState, useEffect, useRef } from 'react';
import graduationCap from '../images/proffesionalcap.webp';
import trophy from '../images/troffyyy.webp';
import people from '../images/grp_people.webp';

const TrustStrip = () => {
  const [counts, setCounts] = useState({ students: 0, years: 0, placements: 0 });
  const [isInView, setIsInView] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting !== isInView) {
          setIsInView(entry.isIntersecting);
          if (entry.isIntersecting) {
            animateNumbers();
          }
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isInView]);

  const animateNumbers = () => {
    const targets = { students: 10000, years: 10, placements: 9000 };
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setCounts({
        students: Math.floor(targets.students * progress),
        years: Math.floor(targets.years * progress),
        placements: Math.floor(targets.placements * progress)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounts(targets);
      }
    }, stepTime);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const x = e.clientX - rect.left - centerX;
    const y = e.clientY - rect.top - centerY;
    setMousePos({ x, y });
  };


  return (
    <section
      ref={sectionRef}
      style={{
        display: 'flex',
        justifyContent: 'center',
        width: '100vw',
        marginTop: '2rem',
        marginBottom: '-6rem',
        position: 'relative',
        zIndex: 10
      }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => {
          setIsHovered(true);
        }}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          background: '#00315d',
          color: 'white',
          padding: '2rem',
          borderRadius: '10px',
          maxWidth: '1000px',
          width: '80%',
          boxShadow: '0 12px 32px rgba(0,0,0,0.4), 0 8px 16px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.1)',
          position: 'relative',
          overflow: 'hidden',
          transform: isHovered 
            ? `perspective(1000px) rotateX(${-mousePos.y / 80}deg) rotateY(${mousePos.x / 80}deg)`
            : 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
          transition: isHovered ? 'transform 0.05s ease-out' : 'transform 0.3s ease-out'
        }}
      >
        <div
          className="trust-content"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            gap: '4rem'
          }}
        >
          <div>
            <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70px' }}>
              <img src={graduationCap} alt="Graduation Cap" style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
            </div>
            <h3 style={{ margin: 0, fontSize: '2rem' }}>{counts.students.toLocaleString()}+</h3>
            <p style={{ margin: 0 }}>Professionals Trained</p>
          </div>

          <div
            style={{
              width: '1px',
              height: '120px',
              backgroundColor: 'rgba(255,255,255,0.3)'
            }}
          ></div>

          <div>
            <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70px' }}>
              <img src={trophy} alt="Trophy" style={{ width: '85px', height: '85px', objectFit: 'contain' }} />
            </div>
            <h3 style={{ margin: 0, fontSize: '2rem' }}>{counts.years}+</h3>
            <p style={{ margin: 0 }}>Years of Training Excellence</p>
          </div>

          <div
            style={{
              width: '1px',
              height: '120px',
              backgroundColor: 'rgba(255,255,255,0.3)'
            }}
          ></div>

          <div>
            <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70px' }}>
              <img src={people} alt="People" style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
            </div>
            <h3 style={{ margin: 0, fontSize: '2rem' }}>{counts.placements.toLocaleString()}+</h3>
            <p style={{ margin: 0 }}>Successful Job Placements</p>
          </div>
        </div>
        <style>
          {`
            @media (max-width: 768px) {
              .trust-content {
                flex-direction: column !important;
                gap: 1rem !important;
                align-items: center !important;
              }
              .trust-content > div {
                flex: 1 !important;
                min-width: 0 !important;
              }
              .trust-content h3 {
                font-size: 1rem !important;
                white-space: nowrap !important;
              }
              .trust-content p {
                font-size: 0.7rem !important;
                white-space: nowrap !important;
              }
              .trust-content > div:nth-child(2),
              .trust-content > div:nth-child(4) {
                display: none !important;
              }
              .trust-content img {
                width: 40px !important;
                height: 40px !important;
              }
              .trust-content > div:nth-child(3) img {
                width: 60px !important;
                height: 60px !important;
              }
            }
          `}
        </style>
      </div>
    </section>
  );
};

export default TrustStrip;