import React, { useState } from 'react'

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="logo">
        <img src="/images/logo.png" alt="APEXLABS.CO Logo" />
      </div>
      <div className="nav-links">
        <ul>
          <li><a href="#services-section">Services</a></li>
          <li><a href="#clients-section">Partners</a></li>
          <li><a href="#info-section">About Us</a></li>
          <li><a href="#contact-section">Contact</a></li>
        </ul>
        <button 
          className="call-btn" 
          onClick={() => window.open('https://calendly.com/contact-apexlabs', '_blank')}
        >
          Book a Call
        </button>
      </div>
      
      <div className={`off-screen-menu ${menuOpen ? 'active' : ''}`}>
        <ul>
          <li><a href="#services-section" onClick={closeMenu}>Services</a></li>
          <li><a href="#clients-section" onClick={closeMenu}>Partners</a></li>
          <li><a href="#info-section" onClick={closeMenu}>About Us</a></li>
          <li><a href="#contact-section" onClick={closeMenu}>Contact</a></li>
        </ul>
        <button 
          className="call-btn" 
          onClick={() => {
            window.open('https://calendly.com/contact-apexlabs', '_blank')
            closeMenu()
          }}
        >
          Book a Call
        </button>
        <div className="folow">
          <h3>FOLLOW US</h3>
        </div>
        <div className="social-links">
          <a href="https://x.com/apexlabs_app" target="_blank" rel="noopener noreferrer" className="social-item">
            <i className="fab fa-twitter"></i>
            <span className="small-text">X</span>
          </a>
          <a href="https://t.me/ApexLabs_app" target="_blank" rel="noopener noreferrer" className="social-item">
            <i className="fab fa-telegram-plane"></i>
            <span className="small-text">Telegram</span>
          </a>
          <a href="mailto:contact@apexlabs.app" className="social-item">
            <i className="fas fa-envelope"></i>
            <span className="small-text">Email</span>
          </a>
          <a href="https://t.me/ApexLabschat" target="_blank" rel="noopener noreferrer" className="social-item">
            <i className="fas fa-comment-dots"></i>
            <span className="small-text">Telegram Chat</span>
          </a>
        </div>
      </div>

      <div className="hamburger" onClick={toggleMenu}>
        <div className={`ham-menu ${menuOpen ? 'active' : ''}`}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  )
}

export default Header