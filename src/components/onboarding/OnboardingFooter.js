// components/Onboarding/OnboardingFooter.js
import React from 'react';
import './OnboardingFooter.css';

function OnboardingFooter({ onBack, onNext, showBack = true }) {
  return (
    <footer className="onboarding-footer">
      <div className="footer-content">
        {showBack && (
          <button className="footer-btn back-btn" onClick={onBack}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path 
                d="M15 18L9 12L15 6" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
            <span>Back</span>
          </button>
        )}

        <div className="footer-divider"></div>

        <button className="footer-btn next-btn" onClick={onNext}>
          <span>Continue</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path 
              d="M9 18L15 12L9 6" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </footer>
  );
}

export default OnboardingFooter;