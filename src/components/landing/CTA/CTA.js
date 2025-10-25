// components/CTA/CTA.js
import React from 'react';
import './CTA.css';
import { useNavigate } from 'react-router-dom';

function CTA() {
  const navigate = useNavigate(); // Add navigation hook

  // Handle Join Waitlist button click
  const handleJoinWaitlist = () => {
    navigate('/onboarding');
  };

  return (
    <section className="cta-section">
      <div className="cta-container">
        <div className="cta-content">
          <h2 className="cta-title">
            Connection is coming.<br />
            Be among the first to feel it.
          </h2>
          <p className="cta-description">
            We're building something quietly powerful a space where presence, not perfection, is enough.
          </p>
          <button className="cta-button" onClick={handleJoinWaitlist}>
            Join the Waitlist
            <svg className="cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
        <div className="cta-image">
          <div className="cta-image-fallback">
            <div className="fallback-content">
              <span>📞</span>
              <p>Person enjoying a meaningful conversation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;