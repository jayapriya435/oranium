import React, { useState, useRef, useEffect } from 'react';

const TrendingCourses = ({ onCourseSelect, onEnrollClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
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

  // Touch swipe handlers for mobile - improved like Testimonials
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
    setTouchEnd(0);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe && currentIndex < courses.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
    if (isRightSwipe && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
    
    setTouchStart(0);
    setTouchEnd(0);
  };
  
  const courses = [
    { title: 'Artificial Intelligence & Gen-AI', description: 'Master AI and Generative AI with hands-on projects in machine learning, deep learning, and LLMs.' },
    { title: 'Software Testing', description: 'Master web automation testing using Selenium with real-time frameworks and advanced testing strategies.' },
    { title: 'Full-Stack Development', description: 'Build end-to-end web applications using modern frontend and backend technologies.' },
    { title: 'Cloud Computing', description: 'Learn AWS, Azure, and Google Cloud platforms through live projects and certification-oriented training.' },
    { title: 'DevOps & SRE', description: 'Master DevOps practices, CI/CD pipelines, containerization, and site reliability engineering.' },
    { title: 'Data Analytics', description: 'Gain hands-on expertise in analytics, visualization, and business intelligence using modern tools.' },
    { title: 'Data Engineering', description: 'Learn to build scalable data pipelines, ETL processes, and big data solutions.' }
  ];

  return (
    <section style={{ padding: '4rem 1rem', backgroundColor: '#f8f9fa' }}>
      <div ref={sectionRef} style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 className="trending-title" style={{ color: '#00315d', fontSize: '2.5rem', marginBottom: '1rem', animation: isVisible ? 'fadeInUp 1s ease-out' : 'none', opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(30px)' }}>
          Trending Courses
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
                transform-style: flat !important;
                perspective: none !important;
              }
              .course-card:hover .card-inner {
                transform: none !important;
              }
              .card-inner {
                transform-style: flat !important;
                transform: none !important;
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
            @media (max-width: 1024px) {
              .course-container {
                padding: 0 3rem !important;
              }
            }
            @media (max-width: 768px) {
              section {
                overflow: visible !important;
              }
              .trending-title {
                font-size: 1.8rem !important;
                text-align: center !important;
                justify-content: center !important;
                flex-wrap: wrap !important;
              }
              .trending-underline {
                width: 150px !important;
                margin: 1rem auto !important;
              }
            @media (max-width: 480px) {
              .trending-title {
                font-size: 1.5rem !important;
              }
              .course-container {
                padding: 0 1.5rem !important;
              }
              .course-card {
                height: 280px !important;
              }
              .card-front, .card-back {
                padding: 1.5rem !important;
              }
            }
              .course-container {
                position: relative !important;
                display: flex !important;
                align-items: center !important;
                justify-content: flex-start !important;
                padding: 2rem 0 !important;
                height: auto !important;
                overflow: visible !important;
              }
              .course-card {
                width: 100vw !important;
                max-width: 100vw !important;
                height: 280px !important;
                flex-shrink: 0 !important;
                padding: 0 2rem !important;
                box-sizing: border-box !important;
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
                bottom: 1.5rem !important;
                left: 50% !important;
                transform: translateX(-50%) !important;
                margin-top: 0 !important;
              }
              .nav-arrow {
                display: none !important;
              }
              .courses-wrapper {
                width: 100vw !important;
                overflow: visible !important;
                display: flex !important;
                justify-content: flex-start !important;
              }
              .mobile-course-display {
                display: flex !important;
                justify-content: flex-start !important;
                align-items: center !important;
                overflow: visible !important;
                padding: 1rem 0 !important;
              }
              .mobile-course-display .course-card {
                margin: 0 !important;
              }
              .mobile-course-display .course-card .card-front,
              .mobile-course-display .course-card .card-back {
                margin: 0 auto !important;
                max-width: 320px !important;
              }
            }
          `}
        </style>
        <div className="trending-underline" style={{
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
        onTouchStart={window.innerWidth <= 768 ? handleTouchStart : undefined}
        onTouchMove={window.innerWidth <= 768 ? handleTouchMove : undefined}
        onTouchEnd={window.innerWidth <= 768 ? handleTouchEnd : undefined}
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
          padding: '3rem 1rem',
          overflow: 'visible',
          position: 'relative',
          height: 'auto',
          minHeight: '400px',
          touchAction: window.innerWidth <= 768 ? 'pan-y' : 'auto'
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="courses-wrapper" style={{ overflow: 'visible', width: '100%' }}>
          {window.innerWidth <= 768 ? (
            <div className="mobile-course-display" style={{
              display: 'flex',
              transition: 'transform 0.3s ease-out',
              transform: `translateX(-${currentIndex * 100}vw)`,
              width: `${courses.length * 100}vw`
            }}>
              {courses.map((course, index) => (
              <div key={index} className="course-card" style={{
                width: '100vw',
                minWidth: '100vw',
                flexShrink: 0
              }}>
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
                    }} onClick={onEnrollClick}>Enroll Now</button>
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
                    }} onClick={onEnrollClick}>Enroll Now</button>
                  </div>
                </div>
              </div>
              ))}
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
                      }} onClick={onEnrollClick}>Enroll Now</button>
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
                      }} onClick={onEnrollClick}>Enroll Now</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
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
