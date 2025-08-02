import React, { useState } from 'react';
import './App.css';

function App() {
  const [expandedFaq, setExpandedFaq] = useState(0); // First FAQ is expanded by default

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? -1 : index);
  };

  return (
    <div>
      {/* Top Blue Banner */}
      <div className="top-banner">
        <div className="container">
          <span className='waitlist'>Join the waitlist to be among the first to connect with a companion.</span>
          <a href="#" className="join-link">Join Now!</a>
        </div>
      </div>

      {/* White Navigation Header */}
      <header className="main-header">
        <div className="container">
          <div className="logo">
            {/* <div className="logo-icon"></div> */}
            <span className="timebank">TimeBank</span>
          </div>
          
          <nav className="nav-menu">
            <a href="#">Home</a>
            <a href="#">How it Works</a>
            <a href="#">Contact Us</a>
          </nav>
          
          <div className="header-buttons">
            <a href="#" className="login-btn">Log in</a>
            <a href="#" className="get-started-btn">Get Started</a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <video 
          className="hero-video" 
          autoPlay 
          loop 
          muted 
          playsInline
          preload="metadata"
          poster="/images/video-poster.jpg"
          onLoadedData={() => {
            const video = document.querySelector('.hero-video');
            if (video) video.playbackRate = 1.0;
          }}
        >
  <source src="/video-compressed.webm" type="video/webm" />
  <source src="/video-compressed.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1>Building Bridges of Companionship,<br />One Conversation at a Time.</h1>
          </div>
          <div className="hero-right">
            <p className="hero-description">
              TimeBank connects lonely, elderly, or unwell individuals with 
              compassionate companions for meaningful conversations and 
              emotional support.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary">
                Get Started ➔
              </button>
              <button className="btn-secondary">
                How it works?
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* What is TimeBank Section */}
      <section className="timeback-section">
        <div className="timeback-container">
          {/* Header Text */}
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

          {/* Cards Grid */}
          <div className="cards-grid">
            {/* Top Row - 2 cards */}
            <div className="cards-row">
              <div className="card card-1">
                <div className="card-overlay"></div>
                <div className="card-content">
                  <h3>Time, Given Back</h3>
                  <p>Whether it's 10 minutes or an hour, every conversation is a gift both ways.</p>
                </div>
              </div>
              
              <div className="card card-2">
                <div className="card-overlay"></div>
                <div className="card-content">
                  <h3>Real Human Conversations</h3>
                  <p>No bots. Just real people offering time,
                    <br></br> attention, and warmth</p>
                </div>
              </div>
            </div>

            {/* Bottom Row - 2 cards */}
            <div className="cards-row">
              <div className="card card-3">
                <div className="card-overlay"></div>
                <div className="card-content">
                  <h3>Thoughtful Matching</h3>
                  <p>We pair users based on shared interests, language, and 
                    <br></br>needs because connection isn't random.</p>
                </div>
              </div>
              
              <div className="card card-4">
                <div className="card-overlay"></div>
                <div className="card-content">
                  <h3>Built for the Forgotten</h3>
                  <p>Designed with accessibility, dignity, and empathy at its core.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Connection Section */}
      <section className="connection-section">
        <div className="connection-container">
          {/* Left Side - Images Grid */}
          <div className="connection-images">
            <div className="image-grid">
              <div className="image-item image-1">
  <img 
    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=320&fit=crop&crop=face" 
    alt="Elderly woman wearing headphones, smiling"
    loading="lazy"
    decoding="async"
  />
</div>
<div className="image-item image-2">
  <img 
    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=200&fit=crop&crop=face" 
    alt="Senior woman having a video call conversation"
    loading="lazy"
    decoding="async"
  />
</div>
<div className="image-item image-3">
  <img 
    src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=450&h=210&fit=crop&crop=center" 
    alt="Elderly man sitting on bench, looking thoughtful"
    loading="lazy"
    decoding="async"
  />
</div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="connection-content">
            <h2 className="connection-title">
              Connection is coming. <br></br> Be among the first to feel it.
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

            <button className="join-waitlist-btn">
              Join the Waitlist ➔
            </button>
          </div>
        </div>
      </section>

      {/* How TimeBank Works Section */}
      <section className="how-it-works-section">
        <div className="how-it-works-container">
          {/* Header */}
          <div className="how-it-works-header">
            <div className="how-it-works-left">
              <p className="how-it-works-subtitle">How TimeBank Works</p>
              <h2 className="how-it-works-title">A Simple, Human-Centered 
               <br></br> Connection Platform</h2>
            </div>
            <div className="how-it-works-right">
              <p className="how-it-works-description">
                TimeBank connects lonely, elderly, or unwell individuals with 
                compassionate companions for meaningful conversations and 
                emotional support.
              </p>
            </div>
          </div>

          {/* Steps Grid */}
          <div className="steps-grid">
            {/* Step 1 */}
            <div className="step-card step-1">
              <div className="step-overlay"></div>
              <div className="step-content">
                <p className="step-number">STEP 1</p>
                <h3 className="step-title">Sign Up in Minutes</h3>
                <p className="step-description">
                  Choose whether you're looking for company or offering it.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="step-card step-2">
              <div className="step-overlay"></div>
              <div className="step-content">
                <p className="step-number">STEP 2</p>
                <h3 className="step-title">Get Matched Thoughtfully</h3>
                <p className="step-description">
                  We connect you based on shared language, preferences, and availability.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="step-card step-3">
              <div className="step-overlay"></div>
              <div className="step-content">
                <p className="step-number">STEP 3</p>
                <h3 className="step-title">Start a Conversation</h3>
                <p className="step-description">
                  Connect via chat, call, or video whenever you need a friend.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="testimonials-container">
          {/* Header */}
          <div className="testimonials-header">
            <p className="testimonials-subtitle">Here's a few kind words for our users</p>
            <h2 className="testimonials-title">Testimonials</h2>
          </div>

          {/* Testimonials - Marquee Layout */}
          <div className="testimonials-row">
            {/* First Testimonial */}
<div className="testimonial-item">
  <div className="testimonial-image">
    <img 
      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=250&h=290&fit=crop&crop=face" 
      alt="Priya from Pune"
      loading="lazy"
      decoding="async"
      onError={(e) => {
        e.target.style.display = 'none';
        e.target.nextElementSibling.style.display = 'flex';
      }}
    />
    <div className="testimonial-image-fallback testimonial-image-fallback-1">
      Priya from Pune
    </div>
  </div>
  <div className="testimonial-content">
    <p className="testimonial-quote">
      "After my father's stroke, he stopped talking much. <strong>TimeBank gave him someone to connect with daily</strong> — now he laughs again. It brought life back into our home."
    </p>
    <div className="testimonial-author">
      <span className="testimonial-author-name">Priya, Pune</span>
    </div>
  </div>
</div>

{/* Second Testimonial */}
<div className="testimonial-item">
  <div className="testimonial-image">
    <img 
      src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=250&h=290&fit=crop&crop=face" 
      alt="Priya from Mumbai"
      loading="lazy"
      decoding="async"
      onError={(e) => {
        e.target.style.display = 'none';
        e.target.nextElementSibling.style.display = 'flex';
      }}
    />
    <div className="testimonial-image-fallback testimonial-image-fallback-2">
      Priya from Mumbai
    </div>
  </div>
  <div className="testimonial-content">
    <p className="testimonial-quote">
      "After moving to a new city, <strong>TimeBank helped me find genuine connections.</strong> The conversations feel natural and meaningful — it's like having a friend who truly listens."
    </p>
    <div className="testimonial-author">
      <span className="testimonial-author-name">Priya, Mumbai</span>
    </div>
  </div>
</div>

{/* Duplicate testimonials for seamless loop */}
{/* First Testimonial - Duplicate (Anjali from Delhi) */}
<div className="testimonial-item">
  <div className="testimonial-image">
    <img 
      src="https://images.unsplash.com/photo-1494790108755-2616c96c791d?w=250&h=290&fit=crop&crop=face" 
      alt="Anjali from Delhi"
      loading="lazy"
      decoding="async"
      onError={(e) => {
        e.target.style.display = 'none';
        e.target.nextElementSibling.style.display = 'flex';
      }}
    />
    <div className="testimonial-image-fallback testimonial-image-fallback-1">
      Anjali from Delhi
    </div>
  </div>
  <div className="testimonial-content">
    <p className="testimonial-quote">
      "TimeBank connected my grandmother with a wonderful companion who calls her every evening. <strong>The joy in her voice is something I hadn't heard in years.</strong> This service truly understands loneliness."
    </p>
    <div className="testimonial-author">
      <span className="testimonial-author-name">Anjali, Delhi</span>
    </div>
  </div>
</div>

{/* Second Testimonial - Duplicate (Meera from Bangalore) */}
<div className="testimonial-item">
  <div className="testimonial-image">
    <img 
      src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=250&h=290&fit=crop&crop=face" 
      alt="Meera from Bangalore"
      loading="lazy"
      decoding="async"
      onError={(e) => {
        e.target.style.display = 'none';
        e.target.nextElementSibling.style.display = 'flex';
      }}
    />
    <div className="testimonial-image-fallback testimonial-image-fallback-2">
      Meera from Bangalore
    </div>
  </div>
  <div className="testimonial-content">
    <p className="testimonial-quote">
      "As a working professional, I wanted to give back. <strong>TimeBank made it easy to become a companion</strong> and now I have meaningful conversations with elderly folks twice a week. It's incredibly fulfilling."
    </p>
    <div className="testimonial-author">
      <span className="testimonial-author-name">Meera, Bangalore</span>
    </div>
  </div>
</div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="faq-container">
          {/* FAQ Header */}
          <div className="faq-header">
            <p className="faq-subtitle">Some questions you might have</p>
            <h2 className="faq-title">Frequently Asked Questions</h2>
          </div>

          {/* FAQ Items */}
          <div className="faq-list">
            {/* FAQ Item 1 */}
            <div className={`faq-item ${expandedFaq === 0 ? 'expanded' : ''}`}>
              <button 
                className="faq-question"
                onClick={() => toggleFaq(0)}
              >
                <span>Is TimeBack a counseling or therapy service?</span>
                <svg 
                  className={`faq-icon ${expandedFaq === 0 ? 'rotated' : ''}`}
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor"
                >
                  {expandedFaq === 0 ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  )}
                </svg>
              </button>
              <div className="faq-answer">
                <p>No. TimeBack offers friendly companionship, not professional therapy or medical advice.</p>
              </div>
            </div>

            {/* FAQ Item 2 */}
            <div className={`faq-item ${expandedFaq === 1 ? 'expanded' : ''}`}>
              <button 
                className="faq-question"
                onClick={() => toggleFaq(1)}
              >
                <span>Who can become a companion on TimeBack?</span>
                <svg 
                  className={`faq-icon ${expandedFaq === 1 ? 'rotated' : ''}`}
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor"
                >
                  {expandedFaq === 1 ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  )}
                </svg>
              </button>
              <div className="faq-answer">
                <p>Anyone aged 18+ with empathy, good communication skills, and a desire to help others can apply to become a companion after our screening process.</p>
              </div>
            </div>

            {/* FAQ Item 3 */}
            <div className={`faq-item ${expandedFaq === 2 ? 'expanded' : ''}`}>
              <button 
                className="faq-question"
                onClick={() => toggleFaq(2)}
              >
                <span>How are matches made between users and companions?</span>
                <svg 
                  className={`faq-icon ${expandedFaq === 2 ? 'rotated' : ''}`}
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor"
                >
                  {expandedFaq === 2 ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  )}
                </svg>
              </button>
              <div className="faq-answer">
                <p>We use a combination of shared interests, personality compatibility, availability, and communication preferences to create meaningful matches between users and companions.</p>
              </div>
            </div>

            {/* FAQ Item 4 */}
            <div className={`faq-item ${expandedFaq === 3 ? 'expanded' : ''}`}>
              <button 
                className="faq-question"
                onClick={() => toggleFaq(3)}
              >
                <span>Can I choose how I want to connect—chat, call, or video?</span>
                <svg 
                  className={`faq-icon ${expandedFaq === 3 ? 'rotated' : ''}`}
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor"
                >
                  {expandedFaq === 3 ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  )}
                </svg>
              </button>
              <div className="faq-answer">
                <p>Yes! You can choose your preferred communication method - text chat, voice calls, or video calls - based on your comfort level and what works best for you.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
            <button className="cta-button">
              Join the Waitlist
              <svg className="cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
          <div className="cta-image">
            {/* <img 
              src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=500&h=500&fit=crop&crop=center" 
              alt="Person on phone "
              loading="lazy"
              decoding="async"
            /> */}
            <div className="cta-image-fallback">
              <div className="fallback-content">
                <span>📞</span>
                <p>Person enjoying a meaningful conversation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer-section">
        <div className="footer-container">
          {/* Footer Content */}
          <div className="footer-content">
            {/* Left Side - Logo and Description */}
            <div className="footer-left">
              <h1 className="logo-text">TimeBank</h1>
              <p className="footer-description">
                Whether you need someone to talk to, or you're someone who listens TimeBank is for you.
              </p>
            </div>

            {/* Right Side - Navigation Links */}
            <div className="footer-right">
              <div className="footer-nav">
                <div className="nav-column">
                  <h3 className="nav-title">Company</h3>
                  <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About us</a></li>
                    <li><a href="#contact">Contact</a></li>
                    <li><a href="#offer">What we offer</a></li>
                  </ul>
                </div>
                <div className="nav-column">
                  <h3 className="nav-title">Support</h3>
                  <ul className="nav-links">
                    <li><a href="#terms">Terms of use</a></li>
                    <li><a href="#cookies">Cookies</a></li>
                    <li><a href="#privacy">Privacy Policy</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <div className="footer-copyright">
              <p>© 2025 TimeBank. All rights reserved.</p>
            </div>
            <div className="footer-social">
              <span className="social-text">Discover our story more on:</span>
              <div className="social-icons">
                {/* Instagram */}
                <a href="#instagram" className="social-link">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.40s-.644-1.44-1.439-1.40z"/>
                  </svg>
                </a>
                
                {/* Twitter/X */}
                <a href="#twitter" className="social-link">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                
                {/* YouTube */}
                <a href="#youtube" className="social-link">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
                
                {/* Facebook */}
                <a href="#facebook" className="social-link">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>  
  );
}

export default App;