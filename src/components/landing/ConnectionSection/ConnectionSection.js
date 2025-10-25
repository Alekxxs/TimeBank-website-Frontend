// components/ConnectionSection/ConnectionSection.js
import React from 'react';
import './ConnectionSection.css';
import { useNavigate } from 'react-router-dom';

function ConnectionSection() {
  const navigate = useNavigate(); // Add navigation hook

  // Image data for the grid
  const images = [
    {
      src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=320&fit=crop&crop=face",
      alt: "Elderly woman wearing headphones, smiling",
      className: "image-1"
    },
    {
      src: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=200&fit=crop&crop=face",
      alt: "Senior woman having a video call conversation",
      className: "image-2"
    },
    {
      src: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=450&h=210&fit=crop&crop=center",
      alt: "Elderly man sitting on bench, looking thoughtful",
      className: "image-3"
    }
  ];

  // Handle Join Waitlist button click
  const handleJoinWaitlist = () => {
    navigate('/onboarding');
  };

  return (
    <section className="connection-section">
      <div className="connection-container">
        {/* Left side - Images grid */}
        <div className="connection-images">
          <div className="image-grid">
            {images.map((image, index) => (
              <div key={index} className={`image-item ${image.className}`}>
                <img 
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right side - Content */}
        <div className="connection-content">
          <h2 className="connection-title">
            Connection is coming. <br />Be among the first to feel it.
          </h2>
          
          <div className="connection-text">
            <p>
              We're building something quietly powerful a space where 
              presence, not perfection, is enough.<br />
              Whether you need someone to talk to, or you're someone who 
              listens TimeBank is for you.
            </p>
          </div>

          <p className="reserve-text">
            Reserve your spot today.
          </p>

          <button className="join-waitlist-btn" onClick={handleJoinWaitlist}>
            Join the Waitlist ➔
          </button>
        </div>
      </div>
    </section>
  );
}

export default ConnectionSection;