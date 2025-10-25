// components/layout/PublicLayout.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header/Header';
import Footer from './Footer/Footer';
import './PublicLayout.css';

function PublicLayout({ children }) {
  const navigate = useNavigate();

  // Handle Join Now click in top banner
  const handleJoinNow = () => {
    navigate('/onboarding');
  };

  return (
    <div className="public-layout">
      {/* Top banner */}
      <div className="top-banner">
        <div className="container">
          <span className='waitlist'>Join the waitlist to be among the first to connect with a companion.</span>
          <button 
            onClick={handleJoinNow} 
            className="join-link"
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            Join Now!
          </button>
        </div>
      </div>

      {/* Header */}
      <Header />

      {/* Main content */}
      <main className="public-main">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default PublicLayout;