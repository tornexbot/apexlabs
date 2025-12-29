import React from 'react'

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section logo-section">
          <img src="/images/logo.png" alt="Company Logo" />
          <p>Your trusted partner in Web3 marketing and promotion.</p>
        </div>
        
        <div className="footer-section">
          <h3>QUICK LINKS</h3>
          <ul>
            <li><a href="#Home">Home</a></li>
            <li><a href="#info-section">About Us</a></li>
            <li><a href="#services-section">Services</a></li>
            <li><a href="#faq">FAQs</a></li>
            <li><a href="#contact-section">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>CONTACT US</h3>
          <a href="mailto:contact@apexlabs.app">contact@apexlabs.app</a>
        </div>
        
        <div className="footer-section">
          <h3>FOLLOW US</h3>
          <div className="footer-social-links">
            <a href="https://x.com/apexlabs_app" target="_blank" rel="noopener noreferrer" className="footer-social-item">
              <i className="fab fa-twitter"></i>
              <span className="footer-text">X</span>
            </a>
            <a href="https://t.me/ApexLabs_app" target="_blank" rel="noopener noreferrer" className="footer-social-item">
              <i className="fab fa-telegram-plane"></i>
              <span className="footer-text">Telegram</span>
            </a>
            <a href="mailto:contact@apexlabs.app" className="footer-social-item">
              <i className="fas fa-envelope"></i>
              <span className="footer-text">Email</span>
            </a>
            <a href="https://t.me/ApexLabschat" target="_blank" rel="noopener noreferrer" className="footer-social-item">
              <i className="fas fa-comment-dots"></i>
              <span className="footer-text">Telegram Chat</span>
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        &copy; 2025 apexlabs. All Rights Reserved.
      </div>
    </footer>
  )
}

export default Footer