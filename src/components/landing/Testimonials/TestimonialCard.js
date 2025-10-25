// components/Testimonials/TestimonialCard.js
import React from 'react';

function TestimonialCard({ name, location, image, quote, fallbackClass }) {
  const handleImageError = (e) => {
    // Show fallback if image fails to load
    e.target.style.display = 'none';
    e.target.nextElementSibling.style.display = 'flex';
  };

  return (
    <div className="testimonial-item">
      <div className="testimonial-image">
        <img 
          src={image}
          alt={`${name} from ${location}`}
          loading="lazy"
          decoding="async"
          onError={handleImageError}
        />
        <div className={`testimonial-image-fallback ${fallbackClass}`}>
          {name} from {location}
        </div>
      </div>
      <div className="testimonial-content">
        <p className="testimonial-quote">
          {/* Render HTML for bold text in quotes */}
          <span dangerouslySetInnerHTML={{ __html: quote }} />
        </p>
        <div className="testimonial-author">
          <span className="testimonial-author-name">{name}, {location}</span>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;