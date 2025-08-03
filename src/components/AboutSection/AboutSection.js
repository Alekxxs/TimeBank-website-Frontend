// components/AboutSection/AboutSection.js
import React from 'react';
import FeatureCard from './FeatureCard';
import './AboutSection.css';

function AboutSection() {
  // Data for the feature cards
  const featureCards = [
    {
      id: 1,
      className: "card-1",
      title: "Time, Given Back",
      description: "Whether it's 10 minutes or an hour, every conversation is a gift both ways."
    },
    {
      id: 2,
      className: "card-2",
      title: "Real Human Conversations",
      description: "No bots. Just real people offering time, attention, and warmth"
    },
    {
      id: 3,
      className: "card-3",
      title: "Thoughtful Matching",
      description: "We pair users based on shared interests, language, and needs because connection isn't random."
    },
    {
      id: 4,
      className: "card-4",
      title: "Built for the Forgotten",
      description: "Designed with accessibility, dignity, and empathy at its core."
    }
  ];

  return (
    <section className="timeback-section">
      <div className="timeback-container">
        <div className="timeback-header">
          <div className="timeback-left">
            <p className="timeback-subtitle">What is timebank?</p>
            <h3 className="timeback-title">"TimeBank is a quiet revolution in human connection."</h3>
          </div>
          <div className="timeback-right">
            <p className="timeback-description">
              TimeBank connects lonely, elderly, or unwell individuals with 
              compassionate companions for meaningful conversations and 
              emotional support.
            </p>
          </div>
        </div>  

        {/* Feature cards organized in rows */}
        <div className="cards-grid">
          <div className="cards-row">
            <FeatureCard {...featureCards[0]} />
            <FeatureCard {...featureCards[1]} />
          </div>
          <div className="cards-row">
            <FeatureCard {...featureCards[2]} />
            <FeatureCard {...featureCards[3]} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;