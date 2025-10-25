// components/HeroSection/HeroSection.js
import React from 'react';
import './HeroSection.css';
import { useNavigate } from 'react-router-dom';

function HeroSection() {
  const navigate = useNavigate(); // Add navigation hook

  const handleVideoLoad = () => {
    // Make sure the video plays at normal speed once loaded
    const video = document.querySelector('.hero-video');
    if (video) video.playbackRate = 1.0;
  };

  // Handle Get Started button click
  const handleGetStarted = () => {
    navigate('/onboarding');
  };

  // Handle How it works button click
  const handleHowItWorks = () => {
    // Smooth scroll to How It Works section
    const howItWorksSection = document.querySelector('.how-it-works-section');
    if (howItWorksSection) {
      howItWorksSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <video 
        className="hero-video" 
        autoPlay 
        loop 
        muted 
        playsInline
        preload="metadata"
        poster="/images/video-poster.jpg"
        onLoadedData={handleVideoLoad}
      >
        <source src="/video-compressed.webm" type="video/webm" />
        <source src="/video-compressed.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-text">
          <h1>Building Bridges of Companionship,<br />One Conversation at a Time.</h1>
        </div>
        <div className="hero-right">
          <p className="hero-description">
            TimeBank connects lonely, elderly, or unwell individuals with 
            compassionate companions for meaningful conversations and 
            emotional support.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={handleGetStarted}>
              Get Started ➔
            </button>
            <button className="btn-secondary" onClick={handleHowItWorks}>
              How it works?
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;