// components/Header/Header.js
import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="main-header">
      <div className="container">
        <div className="logo">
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
  );
}

export default Header;