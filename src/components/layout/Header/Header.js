// components/Header/Header.js
import React from 'react';
import './Header.css';
import { useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate(); // Add navigation hook

  // Handle Get Started button click
  const handleGetStarted = () => {
    navigate('/onboarding');
  };

  // Handle Home link click
  const handleHome = (e) => {
    e.preventDefault();
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle How it Works link click
  const handleHowItWorks = (e) => {
    e.preventDefault();
    // First navigate to home if not already there
    if (window.location.pathname !== '/') {
      navigate('/');
      // Wait for navigation then scroll
      setTimeout(() => {
        const howItWorksSection = document.querySelector('.how-it-works-section');
        if (howItWorksSection) {
          howItWorksSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // Already on home page, just scroll
      const howItWorksSection = document.querySelector('.how-it-works-section');
      if (howItWorksSection) {
        howItWorksSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Handle Contact Us link click
  const handleContactUs = (e) => {
    e.preventDefault();
    // First navigate to home if not already there
    if (window.location.pathname !== '/') {
      navigate('/');
      // Wait for navigation then scroll
      setTimeout(() => {
        const footerSection = document.querySelector('.footer-section');
        if (footerSection) {
          footerSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // Already on home page, just scroll to footer
      const footerSection = document.querySelector('.footer-section');
      if (footerSection) {
        footerSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Handle Log in click (placeholder for now)
  const handleLogin = (e) => {
    e.preventDefault();
    // TODO: Navigate to login page when it's created
    // navigate('/login');
    alert('Login page coming soon!');
  };

  return (
    <header className="main-header">
      <div className="container">
        <div className="logo" onClick={handleHome} style={{ cursor: 'pointer' }}>
          <span className="timebank">TimeBank</span>
        </div>
        
        <nav className="nav-menu">
          <a href="#" onClick={handleHome}>Home</a>
          <a href="#" onClick={handleHowItWorks}>How it Works</a>
          <a href="#" onClick={handleContactUs}>Contact Us</a>
        </nav>
        
        <div className="header-buttons">
          <a href="#" className="login-btn" onClick={handleLogin}>Log in</a>
          <button className="get-started-btn" onClick={handleGetStarted}>
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;