// components/HowItWorks/StepCard.js
import React from 'react';

function StepCard({ stepNumber, title, description, className }) {
  return (
    <div className={`step-card ${className}`}>
      <div className="step-overlay"></div>
      <div className="step-content">
        <p className="step-number">{stepNumber}</p>
        <h3 className="step-title">{title}</h3>
        <p className="step-description">{description}</p>
      </div>
    </div>
  );
}

export default StepCard;