// components/Onboarding/OnboardingHeader.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './OnboardingHeader.css';

function OnboardingHeader() {
  const navigate = useNavigate();

  // Handle logo click - go to homepage
  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <header className="onboarding-header">
      <div className="onboarding-logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
        <span className="logo-text">Timeback</span>
      </div>
      
      <div className="header-divider"></div>
      
      <button className="login-instead-btn">
        Already have an Account? Log in Instead
      </button>
    </header>
  );
}

export default OnboardingHeader;