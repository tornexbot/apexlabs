import React from 'react'

const HeroSection: React.FC = () => {
  const handleGetProposal = () => {
    const subject = "Interested in Your Web3 Marketing Services"
    const body = `Hello Apex Labs,

I am interested in your Web3 marketing services for my project. I would like to learn more about how you can help with promotion and growth.

Here are some details about my project:

[Provide a brief description of your project]

Looking forward to your response.

Best,
[Your Name]`
    
    window.location.href = `mailto:contact@apexlabs.app?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="container" id="Home">
      <div className="content">
        <h3 style={{ color: 'black' }}>Pioneering the Next Era of Web3 and Crypto Marketing</h3>
        <h1>We Amplify Crypto Brands with Viral Strategies</h1>
        <p>Driving engagement, community, and adoption</p>
        <button className="proposal-btn" onClick={handleGetProposal}>
          GET A FREE PROPOSAL
        </button>
      </div>
      <div className="stats">
        <div className="stat-box">
          <h4>Happy Clients</h4>
          <p>600+</p>
        </div>
        <div className="stat-box">
          <h4>Coins</h4>
          <p>60+</p>
        </div>
        <div className="stat-box">
          <h4>Customer Support</h4>
          <p>24/7</p>
        </div>
        <div className="stat-box">
          <h4>Project Success Rate</h4>
          <p>100%</p>
        </div>
      </div>
    </div>
  )
}

export default HeroSection