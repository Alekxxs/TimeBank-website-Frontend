// components/HowItWorks/HowItWorks.js
import React from 'react';
import StepCard from './StepCard';
import './HowItWorks.css';

function HowItWorks() {
  // Steps data
  const steps = [
    {
      stepNumber: "STEP 1",
      title: "Sign Up in Minutes",
      description: "Choose whether you're looking for company or offering it.",
      className: "step-1"
    },
    {
      stepNumber: "STEP 2",
      title: "Get Matched Thoughtfully",
      description: "We connect you based on shared language, preferences, and availability.",
      className: "step-2"
    },
    {
      stepNumber: "STEP 3",
      title: "Start a Conversation",
      description: "Connect via chat, call, or video whenever you need a friend.",
      className: "step-3"
    }
  ];

  return (
    <section className="how-it-works-section">
      <div className="how-it-works-container">
        <div className="how-it-works-header">
          <div className="how-it-works-left">
            <p className="how-it-works-subtitle">How TimeBank Works</p>
            <h2 className="how-it-works-title">
              A Simple, Human-Centered <br />Connection Platform
            </h2>
          </div>
          <div className="how-it-works-right">
            <p className="how-it-works-description">
              TimeBank connects lonely, elderly, or unwell individuals with 
              compassionate companions for meaningful conversations and 
              emotional support.
            </p>
          </div>
        </div>

        {/* Steps grid */}
        <div className="steps-grid">
          {steps.map((step, index) => (
            <StepCard
              key={index}
              stepNumber={step.stepNumber}
              title={step.title}
              description={step.description}
              className={step.className}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;