import React from 'react';
import StartingPage from './components/StartingPage';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TrustStrip from './components/TrustStrip';
import WhyChooseUs from './components/WhyChooseUs';
import TrendingCourses from './components/TrendingCourses';
import Testimonials from './components/Testimonials';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';
import FloatingSocialButton from './components/FloatingSocialButton';
import FloatingChatbot from './components/FloatingChatbot';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <StartingPage />
      <HeroSection />
      <TrustStrip />
      <WhyChooseUs />
      <TrendingCourses />
      <Testimonials />
      <CTABanner />
      <Footer />
      <FloatingSocialButton />
      <FloatingChatbot />
    </div>
  );
}

export default App;