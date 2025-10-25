// components/Testimonials/Testimonials.js
import React from 'react';
import TestimonialCard from './TestimonialCard';
import './Testimonials.css';

function Testimonials() {
  // Testimonial data - duplicated for seamless scrolling effect
  const testimonials = [
    {
      id: 1,
      name: "Priya",
      location: "Pune",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=250&h=290&fit=crop&crop=face",
      quote: "After my father's stroke, he stopped talking much. <strong>TimeBank gave him someone to connect with daily</strong> — now he laughs again. It brought life back into our home.",
      fallbackClass: "testimonial-image-fallback-1"
    },
    {
      id: 2,
      name: "Priya",
      location: "Mumbai",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=250&h=290&fit=crop&crop=face",
      quote: "After moving to a new city, <strong>TimeBank helped me find genuine connections.</strong> The conversations feel natural and meaningful — it's like having a friend who truly listens.",
      fallbackClass: "testimonial-image-fallback-2"
    },
    {
      id: 3,
      name: "Anjali",
      location: "Delhi",
      image: "https://images.unsplash.com/photo-1494790108755-2616c96c791d?w=250&h=290&fit=crop&crop=face",
      quote: "TimeBank connected my grandmother with a wonderful companion who calls her every evening. <strong>The joy in her voice is something I hadn't heard in years.</strong> This service truly understands loneliness.",
      fallbackClass: "testimonial-image-fallback-1"
    },
    {
      id: 4,
      name: "Meera",
      location: "Bangalore",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=250&h=290&fit=crop&crop=face",
      quote: "As a working professional, I wanted to give back. <strong>TimeBank made it easy to become a companion</strong> and now I have meaningful conversations with elderly folks twice a week. It's incredibly fulfilling.",
      fallbackClass: "testimonial-image-fallback-2"
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <p className="testimonials-subtitle">Here's a few kind words for our users</p>
          <h2 className="testimonials-title">Testimonials</h2>
        </div>

        {/* Scrolling testimonials with seamless loop */}
        <div className="testimonials-row">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              location={testimonial.location}
              image={testimonial.image}
              quote={testimonial.quote}
              fallbackClass={testimonial.fallbackClass}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;