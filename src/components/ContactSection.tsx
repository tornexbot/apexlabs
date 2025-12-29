import React from 'react'

const ContactSection: React.FC = () => {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    
    try {
      const response = await fetch('https://formspree.io/f/xpwpwpne', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
      
      if (response.ok) {
        alert('Message sent successfully!')
        form.reset()
      } else {
        alert('Error sending message. Please try again.')
      }
    } catch (error) {
      alert('Error sending message. Please try again.')
    }
  }

  return (
    <section className="contact-section" id="contact-section">
      <h2>Contact Us</h2>
      <p>Have a project in mind? Let's talk.</p>
      
      <div className="contact-container">
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>Email: <a href="mailto:contact@apexlabs.app">contact@apexlabs.app</a></p>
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
        
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
      
      <div className="testimonial-box">
        <blockquote>
          "The best marketing team we've worked with! They truly understand the Web3 space."
        </blockquote>
        <cite>- Happy Client</cite>
      </div>
    </section>
  )
}

export default ContactSection