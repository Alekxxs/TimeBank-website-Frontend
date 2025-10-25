// components/AboutSection/FeatureCard.js
import React from 'react';

function FeatureCard({ className, title, description }) {
  return (
    <div className={`card ${className}`}>
      <div className="card-overlay"></div>
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default FeatureCard;