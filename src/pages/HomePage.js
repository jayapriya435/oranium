import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';
import StartingPage from '../components/StartingPage';
import HeroSection from '../components/HeroSection';
import TrustStrip from '../components/TrustStrip';
import WhyChooseUs from '../components/WhyChooseUs';
import TrendingCourses from '../components/TrendingCourses';
import Testimonials from '../components/Testimonials';
import CTABanner from '../components/CTABanner';

function HomePage({ onCourseSelect, onEnrollClick, onBookDemoClick, onCareerGuidanceClick, onHomeClick, onAboutClick, onContactClick, activePage, selectedCourse, setIsMobileMenuOpen }) {
  const [isMobileMenuOpen, setLocalMobileMenuOpen] = useState(false);
  const pageTopRef = useRef(null);
  
  // Force scroll to top BEFORE any rendering (synchronous - runs before paint)
  useLayoutEffect(() => {
    // Immediate scroll to absolute top
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // Scroll to ref if available
    if (pageTopRef.current) {
      pageTopRef.current.scrollIntoView({ behavior: 'instant', block: 'start' });
      window.scrollTo(0, 0); // Ensure we're at absolute top, not just at the ref
    }
  }, []);
  
  // Additional scroll reset after render
  useEffect(() => {
    // Disable browser scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    
    // Clear any stored scroll positions
    sessionStorage.removeItem('scrollPosition');
    localStorage.removeItem('scrollPosition');
    
    // Force immediate scroll to absolute top
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // Multiple attempts to ensure scroll reaches top
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    
    scrollToTop();
    requestAnimationFrame(scrollToTop);
    
    const timer1 = setTimeout(scrollToTop, 0);
    const timer2 = setTimeout(scrollToTop, 10);
    const timer3 = setTimeout(scrollToTop, 50);
    const timer4 = setTimeout(scrollToTop, 100);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);
  
  // Handle mobile menu state
  const handleMobileMenuToggle = (isOpen) => {
    setLocalMobileMenuOpen(isOpen);
    if (setIsMobileMenuOpen) setIsMobileMenuOpen(isOpen);
  };
  
  // Control call button and Tawk chat visibility based on mobile menu state
  useEffect(() => {
    const callButton = document.getElementById('call-button');
    const tawkChatBox = document.getElementById('tawkchat-minified-box');
    const tawkContainer = document.getElementById('tawkchat-container');
    
    if (isMobileMenuOpen) {
      if (callButton) callButton.style.display = 'none';
      if (tawkChatBox) tawkChatBox.style.display = 'none';
      if (tawkContainer) tawkContainer.style.display = 'none';
    } else {
      if (callButton) callButton.style.display = 'flex';
      if (tawkChatBox) tawkChatBox.style.display = 'block';
      if (tawkContainer) tawkContainer.style.display = 'block';
    }
  }, [isMobileMenuOpen]);
  


  return (
    <div ref={pageTopRef}>
      <Header 
        onCourseSelect={onCourseSelect}
        onEnrollClick={onEnrollClick}
        activePage={activePage}
        onHomeClick={onHomeClick}
        onAboutClick={onAboutClick}
        onContactClick={onContactClick}
        selectedCourse={selectedCourse}
        onMobileMenuToggle={handleMobileMenuToggle}
      />
      <StartingPage onBookDemoClick={onBookDemoClick} />
      <HeroSection 
        onExploreCourses={() => { 
          window.scrollTo(0, 0); 
          onCourseSelect('Artificial Intelligence & Gen-AI'); 
        }}
        onBookDemoClick={onBookDemoClick}
      />
      <TrustStrip />
      <WhyChooseUs />
      <TrendingCourses onCourseSelect={onCourseSelect} onEnrollClick={onEnrollClick} />
      <Testimonials />
      <CTABanner onCareerGuidanceClick={onCareerGuidanceClick} />
      <Footer 
        onHomeClick={onHomeClick}
        onAboutClick={onAboutClick}
        onContactClick={onContactClick}
        onCourseSelect={onCourseSelect}
      />
      <BackToTop />
    </div>
  );
}

export default HomePage;