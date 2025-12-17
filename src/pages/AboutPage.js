import React, { useEffect, useLayoutEffect, useState, useRef } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';
import AboutUs from '../components/AboutUs';

function AboutPage({ onHomeClick, onConnectClick, onAboutClick, onContactClick, onCourseSelect, onEnrollClick, activePage, selectedCourse, setIsMobileMenuOpen }) {
  const [isMobileMenuOpen, setLocalMobileMenuOpen] = useState(false);
  const pageTopRef = useRef(null);
  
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
      <AboutUs 
        onHomeClick={onHomeClick}
        onConnectClick={onConnectClick}
      />
      <Footer 
        onHomeClick={onHomeClick}
        onAboutClick={onAboutClick}
        onContactClick={onContactClick}
        onCourseSelect={onCourseSelect}
      />
      <BackToTop isMobileMenuOpen={isMobileMenuOpen} />
    </div>
  );
}

export default AboutPage;