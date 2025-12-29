import React from 'react'
import { Service } from '../types'

const ServicesSection: React.FC = () => {
  const services: Service[] = [
    {
      id: 1,
      icon: 'fas fa-bullhorn',
      title: 'Pre & Post-Launch Marketing',
      description: 'Building hype before launch and sustaining momentum after with strategic campaigns and community engagement.'
    },
    {
      id: 2,
      icon: 'fas fa-newspaper',
      title: 'CEX Listings',
      description: 'Helping projects secure listings on top centralized exchanges for increased visibility and liquidity.'
    },
    {
      id: 3,
      icon: 'fas fa-ad',
      title: 'Influencer Marketing',
      description: 'Connecting your project with top influencers to drive engagement and reach a wider audience.'
    },
    {
      id: 4,
      icon: 'fas fa-chart-line',
      title: 'Audit & Security',
      description: 'Ensuring your project is secure and trustworthy with comprehensive audits and security checks.'
    },
    {
      id: 5,
      icon: 'fas fa-users',
      title: 'Market Making',
      description: 'Providing liquidity solutions to maintain a stable and active trading environment.'
    },
    {
      id: 6,
      icon: 'fab fa-twitter',
      title: 'CMC & CG Listing',
      description: 'Getting your project listed on CoinMarketCap and CoinGecko for better exposure and credibility'
    },
    {
      id: 7,
      icon: 'fab fa-twitter',
      title: 'PR and Media Ads',
      description: 'Boosting your brand with strategic press releases and targeted media advertisements.'
    },
    {
      id: 8,
      icon: 'fab fa-twitter',
      title: 'Community Management & Moderation',
      description: 'Building and maintaining an active and engaged community through expert moderation.'
    }
  ]

  return (
    <section className="services-section" id="services-section">
      <h2>Web3 & Crypto Marketing Services</h2>
      <div className="services-grid">
        {services.map(service => (
          <div key={service.id} className="service-box">
            <h3>
              <i className={service.icon}></i>
              {service.title}
            </h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection