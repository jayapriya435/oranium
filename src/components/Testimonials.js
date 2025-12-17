import React, { useEffect, useRef, useState } from 'react';
import femalePerson from '../images/female_person.jpg';
import malePerson from '../images/male_person.webp';

// Logo imports
import logo6d from '../images/logos/6d-logo-color.webp';
import amazonLogo from '../images/logos/amazon.webp';
import aspireSystemLogo from '../images/logos/aspiresystem.webp';
import birlasoftLogo from '../images/logos/birlasoft.webp';
import capgeminiLogo from '../images/logos/Capgemini.png';
import cognizantLogo from '../images/logos/cognizant.webp';
import freshworksLogo from '../images/logos/freshworks.webp';
import gavsLogo from '../images/logos/gavs.webp';
import happiestMindsLogo from '../images/logos/HappiestMinds.webp';
import hclLogo from '../images/logos/HCL-logo.webp';
import hexawareLogo from '../images/logos/hexaware.webp';
import incedoLogo from '../images/logos/incedo.webp';
import infosysLogo from '../images/logos/infosys.webp';
import ingramLogo from '../images/logos/ingram.webp';
import ltInfotechLogo from '../images/logos/l&Tinfotech.webp';
import mindtreeLogo from '../images/logos/mindtree.webp';
import mphasisLogo from '../images/logos/MPHASIS.webp';
import sonataLogo from '../images/logos/Sonata_Software.webp';
import tcsLogo from '../images/logos/tcs.webp';
import techMahindraLogo from '../images/logos/tech_mahindra.webp';
import thoughtworksLogo from '../images/logos/Thoughtworks.webp';
import tvsMotorLogo from '../images/logos/TVS_motor.webp';
import ustGlobalLogo from '../images/logos/ust_global.webp';
import virtusaLogo from '../images/logos/Virtusa.webp';
import wiproLogo from '../images/logos/wipro.webp';
import wnsVuramLogo from '../images/logos/WNS-VURAM.webp';
import zensarLogo from '../images/logos/zensar.webp';
const Testimonials = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [partnersVisible, setPartnersVisible] = useState(false);
  const sectionRef = useRef(null);
  const partnersRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );

    const partnersObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setPartnersVisible(true);
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    if (partnersRef.current) partnersObserver.observe(partnersRef.current);

    return () => {
      observer.disconnect();
      partnersObserver.disconnect();
    };
  }, []);

  const [scrollPosition, setScrollPosition] = useState(0);
  const [expandedCards, setExpandedCards] = useState({});
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    const maxIndex = isMobile ? testimonials.length - 1 : 2;
    
    if (isLeftSwipe && scrollPosition < maxIndex) {
      setScrollPosition(scrollPosition + 1);
    }
    
    if (isRightSwipe && scrollPosition > 0) {
      setScrollPosition(scrollPosition - 1);
    }
    
    setTouchStart(0);
    setTouchEnd(0);
  };

  const toggleExpanded = (index) => {
    setExpandedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const truncateText = (text, maxLength = 120) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const getRemainingText = (text, maxLength = 120) => {
    if (text.length <= maxLength) return '';
    return text.substring(maxLength);
  };

  const testimonials = [
    {
      name: 'Prasanth Nishal',
      quote: 'Oranium Tech is an excellent coaching centre! The teachers are highly specialised and really know their subjects. They help students with clear explanations and useful tips. The atmosphere is friendly and supportive.',
      photo: malePerson
    },
    {
      name: 'Sherin',
      quote: 'I completed my Software Testing course at Oranium Tech under the guidance of Reshmi ma\'am. Her teaching was clear, engaging, and truly inspiring. She made every concept easy to understand with real-world insights. Grateful for her guidance highly recommend Oranium Tech.',
      photo: femalePerson
    },
    {
      name: 'Barath Raja',
      quote: 'I completed the Software Testing course at Oranium Tech, and it was a great learning experience. I would definitely recommend Oranium Tech to anyone looking to start a career in software testing.',
      photo: malePerson
    },
    {
      name: 'Mohana Raji',
      quote: 'I completed the full stack developer course at Oranium Tech, and it was a great learning experience. My trainer, Reshmi, explained the topics in a simple and clear way, especially in front end, which helped me build strong automation skills.',
      photo: femalePerson
    },
    {
      name: 'Shanmuga Priya',
      quote: 'Feeling Grateful & Excited! I\'m truly excited to my new beginning and I want to extend my heartfelt thanks to Oranium Tech each and everyone for their assist and the amazing team for making this opportunity possible. Your support and belief done a lot.',
      photo: femalePerson
    },
    {
      name: 'Sairam',
      quote: 'The course mentor was clear, engaging, and knowledgeable, making complex topics like Django and React easy to understand. They provided real-world examples and guided us through hands-on projects. Their teaching style was motivating, keeping me focused and confident.',
      photo: malePerson
    }
  ];

  return (
    <section
      className="testimonials-section"
      style={{
        padding: '2rem 2rem 4rem',
        background:
          'linear-gradient(135deg, #f0f8ff 0%, #e6f3ff 25%, #ddeeff 50%, #f5f9ff 75%, #eef7ff 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes fadeInUp {
            0% { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes floatUpDown {
            0%, 100% { transform: translateY(0px) rotateX(2deg) rotateY(1deg); }
            50% { transform: translateY(-20px) rotateX(8deg) rotateY(4deg); }
          }
          .testimonial-card {
            transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            cursor: pointer;
            position: relative;
            transform-style: preserve-3d;
            perspective: 1200px;
            min-height: 150px;
          }
          .testimonial-card:hover {
            transform: scale(1.1) rotateX(5deg) rotateY(5deg);
            box-shadow: 0 40px 80px rgba(0,0,0,0.35), inset 0 3px 6px rgba(255,255,255,0.4), 0 0 40px rgba(59, 130, 246, 0.3);
            animation: continuousFloat 2s ease-in-out infinite;
          }
          @keyframes continuousFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }
          .testimonial-card * {
            cursor: pointer;
          }
          .star-3d {
            display: inline-block;
            color: #f59e0b;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.4), 0 0 15px rgba(245, 158, 11, 0.7);
            transform: rotateY(15deg);
            transition: all 0.3s ease;
            filter: drop-shadow(0 0 8px rgba(245, 158, 11, 0.5));
          }
          .star-3d:hover {
            transform: rotateY(0deg) scale(1.3);
          }
          .testimonials-container {
            display: flex;
            transition: transform 0.6s ease;
            gap: 2rem;
          }
          .testimonial-image {
            transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            transform-style: preserve-3d;
          }
          .testimonial-card:hover .testimonial-image {
            transform: scale(1.6) rotateZ(10deg) rotateX(15deg) rotateY(10deg);
            box-shadow: 0 25px 50px rgba(59, 130, 246, 0.7), 0 0 30px rgba(59, 130, 246, 0.5);
            border: 6px solid rgba(59, 130, 246, 0.3);
          }
          .partners-scroll {
            display: flex;
            align-items: center;
            animation: scroll 25s linear infinite;
            gap: 4rem;
            width: calc(200% + 4rem);
          }
          .logo-item {
            height: 80px;
            width: 160px;
            object-fit: contain;
            flex-shrink: 0;
            transition: transform 0.3s ease;
          }
          @media (max-width: 768px) {
            .partners-scroll {
              animation: scroll 8s linear infinite !important;
              gap: 2rem !important;
            }
            .logo-item {
              height: 40px !important;
              width: 80px !important;
            }
            .partners-title {
              font-size: 1.5rem !important;
              white-space: nowrap !important;
            }
          }
          .logo-item:hover {
            transform: scale(1.1);
          }
          @media (max-width: 1024px) {
            .testimonials-section {
              padding: 3rem 2rem !important;
            }
          }
          @media (max-width: 768px) {
            .testimonials-section {
              padding: 2rem 1rem !important;
            }
            .testimonials-title {
              font-size: 1.8rem !important;
              text-align: center !important;
            }
            .testimonials-underline {
              width: 150px !important;
              margin: 1rem auto !important;
            }
          }
          @media (max-width: 480px) {
            .testimonials-title {
              font-size: 1.5rem !important;
            }
            .testimonial-card {
              padding: 1.5rem !important;
            }
            .partners-title {
              font-size: 1.3rem !important;
            }
            .logo-item {
              height: 35px !important;
              width: 70px !important;
            }
          }
          @media (max-width: 768px) {
            .testimonials-section {
              overflow: visible !important;
            }
            .testimonials-container {
              gap: 0 !important;
              padding: 2rem 1.5rem !important;
              overflow: visible !important;
              position: relative !important;
              width: 100% !important;
              height: auto !important;
            }
            .testimonials-wrapper {
              display: flex !important;
              transition: transform 0.3s ease-out !important;
              width: 100% !important;
              gap: 1.5rem !important;
            }
            .testimonial-card {
              width: calc(100% - 1.5rem) !important;
              min-width: calc(100% - 1.5rem) !important;
              min-height: auto !important;
              padding: 1rem !important;
              background: white !important;
              flex-direction: column !important;
              text-align: center !important;
              flex-shrink: 0 !important;
              box-sizing: border-box !important;
            }
            .testimonial-card > div:first-child {
              margin-bottom: 0.3rem !important;
            }
            .testimonial-card > div:last-child {
              flex-direction: column !important;
              align-items: center !important;
              text-align: center !important;
              gap: 0.8rem !important;
            }
            .testimonial-image {
              width: 80px !important;
              height: 80px !important;
              margin-bottom: 0 !important;
            }
            .testimonial-card p {
              font-size: 0.85rem !important;
              line-height: 1.5 !important;
            }
            .testimonial-card > div:first-child > p {
              font-size: 1.1rem !important;
            }
            .testimonial-card h3 {
              font-size: 1rem !important;
            }
            .star-3d {
              font-size: 1rem !important;
              margin-right: 2px !important;
            }
            .nav-button {
              display: none !important;
            }
          }
        `}
      </style>

      <div ref={sectionRef} style={{ textAlign: 'center', marginBottom: '5rem', marginTop: '-3rem' }}>
        <h2
          className="testimonials-title"
          style={{
            color: '#00315d',
            fontSize: '3rem',
            marginBottom: '1rem',
            fontWeight: '700',
            animation: isVisible ? 'fadeInUp 1s ease-out' : 'none',
            opacity: isVisible ? 1 : 0
          }}
        >
          Success Stories
        </h2>
        <div
          className="testimonials-underline"
          style={{
            width: '300px',
            height: '4px',
            background:
              'linear-gradient(90deg, #1e3a8a, #3b82f6, #60a5fa, #1e3a8a, #3b82f6)',
            backgroundSize: '300% 100%',
            animation: 'gradientMove 3s linear infinite',
            margin: '0 auto',
            borderRadius: '2px'
          }}
        ></div>
      </div>

      <div
        className="testimonials-container"
        style={{
          position: 'relative',
          marginBottom: '6rem',
          maxWidth: '1400px',
          margin: '0 auto 6rem auto',
          height: '200px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '3rem'
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div 
          className="testimonials-wrapper"
          style={{
            display: 'flex',
            transform: isMobile ? `translateX(-${scrollPosition * 100}%)` : 'none',
            transition: 'transform 0.3s ease-out',
            width: isMobile ? '100%' : 'auto',
            gap: isMobile ? '0' : '3rem'
          }}
        >
          {isMobile ? (
            testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-card"
                style={{
                  backgroundColor: 'white',
                  padding: '1.5rem',
                  borderRadius: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.15), inset 0 2px 4px rgba(255,255,255,0.2), 0 0 20px rgba(59, 130, 246, 0.1)',
                  border: '2px solid rgba(59, 130, 246, 0.1)',
                  width: '100%',
                  minWidth: '100%',
                  flexShrink: 0,
                }}
              >
                <div style={{ marginBottom: '0.2rem' }}>
                  <p
                    style={{
                      fontWeight: '700',
                      color: '#334155',
                      fontSize: '1.4rem',
                      margin: '0 0 0.2rem 0'
                    }}
                  >
                    {testimonial.name}
                  </p>
                  <div style={{ marginBottom: '0.2rem' }}>
                    {[...Array(5)].map((_, starIndex) => (
                      <span key={starIndex} className="star-3d" style={{ fontSize: '1.4rem', marginRight: '3px' }}>★</span>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
                  <img
                    src={testimonial.photo}
                    alt={testimonial.name}
                    className="testimonial-image"
                    style={{
                      width: '140px',
                      height: '140px',
                      objectFit: 'cover',
                      border: '4px solid #e2e8f0',
                      borderRadius: `${45 + index * 5}% ${55 - index * 3}% ${35 + index * 4}% ${65 - index * 2}% / ${50 + index * 2}% ${50 - index * 3}% ${50 + index * 4}% ${50 - index * 1}%`,
                      flexShrink: 0,
                      boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
                      transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                    }}
                  />
                  <div style={{ flex: 1, textAlign: 'center' }}>
                    <p
                      style={{
                        fontStyle: 'italic',
                        color: '#64748b',
                        fontSize: '1rem',
                        lineHeight: '1.6',
                        margin: 0
                      }}
                    >
                      "{expandedCards[index] ? testimonial.quote : truncateText(testimonial.quote)}"
                    </p>
                    {testimonial.quote.length > 120 && (
                      <button
                        onClick={() => toggleExpanded(index)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#3b82f6',
                          cursor: 'pointer',
                          fontSize: '0.85rem',
                          fontWeight: '600',
                          marginTop: '0.4rem',
                          padding: 0
                        }}
                      >
                        {expandedCards[index] ? 'Read Less' : 'Read More'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            testimonials.slice(scrollPosition * 2, scrollPosition * 2 + 2).map((testimonial, index) => (
              <div
                key={scrollPosition * 2 + index}
                className="testimonial-card"
                style={{
                  backgroundColor: 'white',
                  padding: '1.5rem',
                  borderRadius: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2rem',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.15), inset 0 2px 4px rgba(255,255,255,0.2), 0 0 20px rgba(59, 130, 246, 0.1)',
                  border: '2px solid rgba(59, 130, 246, 0.1)',
                  width: '600px',
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.animation = 'continuousFloat 2s ease-in-out infinite';
                  const img = e.currentTarget.querySelector('.testimonial-image');
                  img.style.transform = 'scale(1.2) rotateZ(5deg) rotateX(10deg)';
                  img.style.boxShadow = '0 15px 30px rgba(59, 130, 246, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.animation = 'none';
                  e.currentTarget.style.transform = 'scale(1) rotateX(0deg) rotateY(0deg)';
                  e.currentTarget.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                  const img = e.currentTarget.querySelector('.testimonial-image');
                  img.style.transform = 'scale(1) rotateZ(0deg) rotateX(0deg) rotateY(0deg)';
                  img.style.boxShadow = '0 8px 16px rgba(0,0,0,0.15)';
                  img.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                }}
              >
                <div style={{ marginBottom: '0.5rem' }}>
                  <p
                    style={{
                      fontWeight: '700',
                      color: '#334155',
                      fontSize: '1.4rem',
                      margin: '0 0 0.2rem 0'
                    }}
                  >
                    {testimonial.name}
                  </p>
                  <div style={{ marginBottom: '0.3rem' }}>
                    {[...Array(5)].map((_, starIndex) => (
                      <span key={starIndex} className="star-3d" style={{ fontSize: '1.8rem', marginRight: '4px' }}>★</span>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2rem' }}>
                  <img
                    src={testimonial.photo}
                    alt={testimonial.name}
                    className="testimonial-image"
                    style={{
                      width: '140px',
                      height: '140px',
                      objectFit: 'cover',
                      border: '4px solid #e2e8f0',
                      borderRadius: `${45 + (scrollPosition * 2 + index) * 5}% ${55 - (scrollPosition * 2 + index) * 3}% ${35 + (scrollPosition * 2 + index) * 4}% ${65 - (scrollPosition * 2 + index) * 2}% / ${50 + (scrollPosition * 2 + index) * 2}% ${50 - (scrollPosition * 2 + index) * 3}% ${50 + (scrollPosition * 2 + index) * 4}% ${50 - (scrollPosition * 2 + index) * 1}%`,
                      flexShrink: 0,
                      boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
                      transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <p
                      style={{
                        fontStyle: 'italic',
                        color: '#64748b',
                        fontSize: '1.1rem',
                        lineHeight: '1.7',
                        margin: 0
                      }}
                    >
                      "{expandedCards[scrollPosition * 2 + index] ? getRemainingText(testimonial.quote) : truncateText(testimonial.quote)}"
                    </p>
                    {testimonial.quote.length > 120 && (
                      <button
                        onClick={() => toggleExpanded(scrollPosition * 2 + index)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#3b82f6',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          marginTop: '0.5rem',
                          padding: 0
                        }}
                      >
                        {expandedCards[scrollPosition * 2 + index] ? 'Read Less' : 'Read More'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {scrollPosition > 0 && !isMobile && (
          <button
            className="nav-button"
            onClick={() => setScrollPosition(Math.max(0, scrollPosition - 1))}
            style={{
              position: 'absolute',
              left: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(255,255,255,0.9)',
              border: '1px solid #e2e8f0',
              borderRadius: '50%',
              width: '50px',
              height: '50px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              color: '#334155',
              fontWeight: 'bold',
              lineHeight: '1',
              transition: 'all 0.3s ease',
              zIndex: 10,
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}
          >
            ‹
          </button>
        )}

        {scrollPosition < 2 && !isMobile && (
          <button
            className="nav-button"
            onClick={() => setScrollPosition(Math.min(2, scrollPosition + 1))}
            style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(255,255,255,0.9)',
              border: '1px solid #e2e8f0',
              borderRadius: '50%',
              width: '50px',
              height: '50px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              color: '#334155',
              fontWeight: 'bold',
              lineHeight: '1',
              transition: 'all 0.3s ease',
              zIndex: 10,
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}
          >
            ›
          </button>
        )}
      </div>
      
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.5rem',
          marginTop: '5rem'
        }}
      >
        {Array.from({ length: isMobile ? testimonials.length : 3 }).map((_, index) => (
          <div
            key={index}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: scrollPosition === index ? '#64748b' : '#cbd5e1',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onClick={() => setScrollPosition(index)}
          />
        ))}
      </div>

      <div ref={partnersRef} style={{ textAlign: 'center', marginTop: '4rem' }}>
        <h3
          className="partners-title"
          style={{
            marginTop: '3rem',
            marginBottom: '2rem',
            color: '#374151',
            fontSize: '2rem',
            fontWeight: '600',
            animation: partnersVisible ? 'fadeInUp 1s ease-out' : 'none',
            opacity: partnersVisible ? 1 : 0
          }}
        >
          Our Hiring Partners
        </h3>

        <div style={{ overflow: 'hidden', width: '100%' }}>
          <div className="partners-scroll">
            {[...Array(2)].map((_, setIndex) => (
              <React.Fragment key={setIndex}>
                <img src={tcsLogo} alt="TCS" className="logo-item" />
                <img src={infosysLogo} alt="Infosys" className="logo-item" />
                <img src={wiproLogo} alt="Wipro" className="logo-item" />
                <img src={cognizantLogo} alt="Cognizant" className="logo-item" />
                <img src={amazonLogo} alt="Amazon" className="logo-item" />
                <img src={hclLogo} alt="HCL" className="logo-item" />
                <img src={techMahindraLogo} alt="Tech Mahindra" className="logo-item" />
                <img src={capgeminiLogo} alt="Capgemini" className="logo-item" style={{ width: '200px', height: '100px' }} />
                <img src={mphasisLogo} alt="Mphasis" className="logo-item" />
                <img src={mindtreeLogo} alt="Mindtree" className="logo-item" />
                <img src={hexawareLogo} alt="Hexaware" className="logo-item" />
                <img src={virtusaLogo} alt="Virtusa" className="logo-item" />
                <img src={ustGlobalLogo} alt="UST Global" className="logo-item" />
                <img src={thoughtworksLogo} alt="Thoughtworks" className="logo-item" />
                <img src={sonataLogo} alt="Sonata Software" className="logo-item" />
                <img src={zensarLogo} alt="Zensar" className="logo-item" />
                <img src={happiestMindsLogo} alt="Happiest Minds" className="logo-item" />
                <img src={freshworksLogo} alt="Freshworks" className="logo-item" />
                <img src={birlasoftLogo} alt="Birlasoft" className="logo-item" />
                <img src={aspireSystemLogo} alt="Aspire Systems" className="logo-item" />
                <img src={gavsLogo} alt="GAVS" className="logo-item" />
                <img src={incedoLogo} alt="Incedo" className="logo-item" />
                <img src={ingramLogo} alt="Ingram" className="logo-item" />
                <img src={ltInfotechLogo} alt="L&T Infotech" className="logo-item" />
                <img src={tvsMotorLogo} alt="TVS Motor" className="logo-item" />
                <img src={wnsVuramLogo} alt="WNS Vuram" className="logo-item" />
                <img src={logo6d} alt="6D Technologies" className="logo-item" />
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
