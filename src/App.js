// App.js - Main application component
import React from 'react';
import './App.css';

// Import components
import Header from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import AboutSection from './components/AboutSection/AboutSection';
import ConnectionSection from './components/ConnectionSection/ConnectionSection';
import HowItWorks from './components/HowItWorks/HowItWorks';
import Testimonials from './components/Testimonials/Testimonials';
import FAQ from './components/FAQ/FAQ';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div>
      {/* Top banner stays here for now */}
      <div className="top-banner">
        <div className="container">
          <span className='waitlist'>Join the waitlist to be among the first to connect with a companion.</span>
          <a href="#" className="join-link">Join Now!</a>
        </div>
      </div>

      {/* Fully componentized application */}
      <Header />
      <HeroSection />
      <AboutSection />
      <ConnectionSection />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>  
  );
}

export default App;