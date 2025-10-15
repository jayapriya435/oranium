import React, { useState, useRef, useEffect } from 'react';

const TrendingCourses = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);
  const lastScrollTime = useRef(0);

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
  
  const courses = [
    { title: 'Selenium Automation', description: 'Master web automation testing using Selenium with real-time frameworks and advanced testing strategies.' },
    { title: 'Full Stack Development', description: 'Build end-to-end web applications using modern frontend and backend technologies.' },
    { title: 'React + Node.js', description: 'Develop fast, scalable web apps with the powerful React and Node.js ecosystem.' },
    { title: 'Data Science with Python', description: 'Gain hands-on expertise in analytics, machine learning, and visualization using Python libraries.' },
    { title: 'Machine Learning', description: 'Learn AI, predictive modeling, and deep learning with real-world projects and industry datasets.' },
    { title: 'Cybersecurity', description: 'Master ethical hacking, network defense, and cybersecurity practices to protect digital systems from modern threats.' },
    { title: 'Cloud Computing', description: 'Learn AWS, Azure, and Google Cloud platforms through live projects and certification-oriented training.' }
  ];



  return (
    <section style={{ padding: '2rem 1rem', backgroundColor: '#f8f9fa' }}>
      <div ref={sectionRef} style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <h2 className="trending-title" style={{ color: '#00315d', fontSize: '2.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', animation: isVisible ? 'fadeInUp 1s ease-out' : 'none', opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(30px)' }}>
          Trending Courses
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#1e3a8a" style={{
            animation: 'float 3s ease-in-out infinite',
            filter: 'drop-shadow(0 2px 4px rgba(30, 58, 138, 0.3))'
          }}>
            <path d="M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6M22,4H16V6H22V4Z"/>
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
            @keyframes cardFloat {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-15px); }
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
            .course-card {
              width: 360px;
              height: 320px;
              perspective: 1000px;
              transition: all 0.3s ease;
            }
            @media (max-width: 768px) {
              .course-card {
                transform-style: preserve-3d !important;
                perspective: 1000px !important;
              }
              .course-card:hover {
                animation: none !important;
              }
              .course-card:hover .card-inner {
                transform: none !important;
              }
              .card-inner {
                transform-style: preserve-3d !important;
              }
            }
            .card-inner {
              position: relative;
              width: 100%;
              height: 100%;
              text-align: center;
              transition: transform 0.8s;
              transform-style: preserve-3d;
            }
            .course-card:hover {
              animation: cardFloat 2s ease-in-out infinite;
            }
            .course-card:hover .card-inner {
              transform: rotateY(180deg);
            }
            .card-front, .card-back {
              position: absolute;
              width: 100%;
              height: 100%;
              backface-visibility: hidden;
              border-radius: 15px;
              padding: 2rem;
              display: flex;
              flex-direction: column;
              box-shadow: 0 8px 25px rgba(59, 130, 246, 0.1), 0 4px 12px rgba(0,0,0,0.08);
              border: 1px solid rgba(59, 130, 246, 0.1);
            }
            .card-front {
              background: linear-gradient(135deg, #ffffff 0%, #f8faff 50%, #f0f4ff 100%);
            }
            .card-back {
              background: linear-gradient(135deg, #3b82f6 0%, #1e40af 50%, #1e3a8a 100%);
              transform: rotateY(180deg);
              color: white;
            }
            @media (max-width: 768px) {
              .trending-title {
                font-size: 1.8rem !important;
                white-space: nowrap !important;
                text-align: left !important;
                justify-content: flex-start !important;
                margin-left: 1rem !important;
              }
              .course-container {
                position: relative !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                padding: 0 2.5rem !important;
                height: 320px !important;
              }
              .course-card {
                width: calc(100vw - 80px) !important;
                max-width: 320px !important;
                height: 280px !important;
                flex-shrink: 0 !important;
              }
              .card-front, .card-back {
                padding: 1.5rem !important;
                position: relative !important;
              }
              .card-front h3, .card-back h3 {
                font-size: 1.2rem !important;
              }
              .card-front p, .card-back p {
                font-size: 0.85rem !important;
              }
              .card-front button, .card-back button {
                padding: 0.6rem 1.2rem !important;
                font-size: 0.85rem !important;
                white-space: nowrap !important;
                min-width: auto !important;
                position: absolute !important;
                bottom: 0.5rem !important;
                left: 50% !important;
                transform: translateX(-50%) !important;
                margin-top: 0 !important;
              }
              .nav-arrow {
                position: absolute !important;
                top: 50% !important;
                transform: translateY(-50%) !important;
                width: 35px !important;
                height: 35px !important;
                border-radius: 50% !important;
                background: linear-gradient(135deg, #00315d 0%, #004080 50%, #0066cc 100%) !important;
                border: none !important;
                color: white !important;
                cursor: pointer !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                z-index: 100 !important;
                box-shadow: 0 3px 8px rgba(0,49,93,0.3) !important;
                font-size: 16px !important;
                font-weight: bold !important;
              }
              .nav-arrow:hover {
                transform: translateY(-50%) scale(1.05) !important;
                box-shadow: 0 4px 10px rgba(0,49,93,0.4) !important;
              }
              .nav-arrow.left {
                left: 5px !important;
              }
              .nav-arrow.right {
                right: 5px !important;
              }
              .courses-wrapper {
                width: 100% !important;
                overflow: hidden !important;
                display: flex !important;
                justify-content: center !important;
              }
              .mobile-course-display {
                width: 100% !important;
                display: flex !important;
                justify-content: center !important;
                align-items: center !important;
              }
            }
          `}
        </style>
        <div style={{
          width: '300px',
          height: '4px',
          background: 'linear-gradient(90deg, #1e3a8a, #3b82f6, #60a5fa, #1e3a8a, #3b82f6)',
          backgroundSize: '300% 100%',
          animation: 'gradientMove 3s linear infinite',
          margin: '0 auto',
          borderRadius: '2px'
        }}></div>
      </div>
      
      <div className="course-container" 
        ref={scrollRef}
        onMouseMove={(e) => {
          const container = scrollRef.current;
          if (!container) return;
          
          const now = Date.now();
          if (now - lastScrollTime.current < 1200) return;
          
          const rect = container.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const containerWidth = rect.width;
          
          if (x > containerWidth * 0.8 && currentIndex < courses.length - 4) {
            setCurrentIndex(prev => prev + 1);
            lastScrollTime.current = now;
          } else if (x < containerWidth * 0.2 && currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
            lastScrollTime.current = now;
          }
        }}
        style={{
          maxWidth: '1600px',
          margin: '0 auto',
          padding: '20px 1rem',
          overflow: 'hidden',
          position: 'relative',
          height: '450px'
        }}
      >
        <button 
          className="nav-arrow left"
          onClick={() => currentIndex > 0 && setCurrentIndex(prev => prev - 1)}
          style={{
            display: window.innerWidth <= 768 ? 'flex' : 'none'
          }}
        >
          ‹
        </button>
        
        <div className="courses-wrapper" style={{ overflow: 'hidden', width: '100%' }}>
          {window.innerWidth <= 768 ? (
            <div className="mobile-course-display">
              <div key={currentIndex} className="course-card">
                <div className="card-inner">
                  <div className="card-front">
                    <div>
                      <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem', color: '#000000', fontWeight: '700' }}>{courses[currentIndex].title}</h3>
                      <p style={{ color: '#475569', lineHeight: '1.6', fontSize: '0.95rem' }}>{courses[currentIndex].description}</p>
                    </div>
                    <button style={{
                      background: 'linear-gradient(135deg, #00315d 0%, #004080 50%, #0066cc 100%)',
                      color: 'white',
                      border: '2px solid rgba(255,255,255,0.2)',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      fontWeight: '600',
                      boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.2)',
                      transition: 'all 0.3s ease',
                      position: 'absolute',
                      bottom: '2rem',
                      left: '50%',
                      transform: 'translateX(-50%)'
                    }}>View Details</button>
                  </div>
                  <div className="card-back">
                    <div>
                      <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>{courses[currentIndex].title}</h3>
                      <p style={{ lineHeight: '1.6', fontSize: '0.95rem', marginBottom: '2rem' }}>Enroll now and get access to premium content, live sessions, and certification upon completion.</p>
                    </div>
                    <button style={{
                      background: 'rgba(255,255,255,0.2)',
                      color: 'white',
                      border: '2px solid white',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      position: 'absolute',
                      bottom: '2rem',
                      left: '50%',
                      transform: 'translateX(-50%)'
                    }}>Enroll Now</button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div style={{
              display: 'flex',
              gap: '1.5rem',
              transform: `translateX(-${currentIndex * 380}px)`,
              transition: 'transform 2s ease-in-out',
              width: `${courses.length * 380}px`
            }}>
              {courses.map((course, index) => (
                <div key={index} className="course-card">
                  <div className="card-inner">
                    <div className="card-front">
                      <div>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem', color: '#000000', fontWeight: '700' }}>{course.title}</h3>
                        <p style={{ color: '#475569', lineHeight: '1.6', fontSize: '0.95rem' }}>{course.description}</p>
                      </div>
                      <button style={{
                        background: 'linear-gradient(135deg, #00315d 0%, #004080 50%, #0066cc 100%)',
                        color: 'white',
                        border: '2px solid rgba(255,255,255,0.2)',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        fontWeight: '600',
                        boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.2)',
                        transition: 'all 0.3s ease',
                        position: 'absolute',
                        bottom: '2rem',
                        left: '50%',
                        transform: 'translateX(-50%)'
                      }}>View Details</button>
                    </div>
                    <div className="card-back">
                      <div>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>{course.title}</h3>
                        <p style={{ lineHeight: '1.6', fontSize: '0.95rem', marginBottom: '2rem' }}>Enroll now and get access to premium content, live sessions, and certification upon completion.</p>
                      </div>
                      <button style={{
                        background: 'rgba(255,255,255,0.2)',
                        color: 'white',
                        border: '2px solid white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        position: 'absolute',
                        bottom: '2rem',
                        left: '50%',
                        transform: 'translateX(-50%)'
                      }}>Enroll Now</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <button 
          className="nav-arrow right"
          onClick={() => currentIndex < courses.length - 1 && setCurrentIndex(prev => prev + 1)}
          style={{
            display: window.innerWidth <= 768 ? 'flex' : 'none'
          }}
        >
          ›
        </button>
      </div>
      
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '0.5rem',
        marginTop: '-1rem'
      }}>
        {window.innerWidth <= 768 ? (
          courses.map((_, index) => (
            <div
              key={index}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: currentIndex === index ? '#3b82f6' : '#cbd5e1',
                cursor: 'pointer',
                transition: 'background-color 0.3s'
              }}
              onClick={() => setCurrentIndex(index)}
            />
          ))
        ) : (
          Array.from({ length: courses.length - 3 }).map((_, index) => (
            <div
              key={index}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: currentIndex === index ? '#3b82f6' : '#cbd5e1',
                cursor: 'pointer',
                transition: 'background-color 0.3s'
              }}
              onClick={() => setCurrentIndex(index)}
            />
          ))
        )}
      </div>

    </section>
  );
};

export default TrendingCourses;