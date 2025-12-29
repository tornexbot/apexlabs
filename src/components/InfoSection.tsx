import React from 'react'
import { InfoBlock } from '../types'

const InfoSection: React.FC = () => {
  const infoBlocks: InfoBlock[] = [
    {
      id: 1,
      title: 'INFLUENCER & THOUGHT LEADER MARKETING',
      subtitle: 'We help innovative companies promote their brands with the biggest names in Web3.',
      description: "We're proud to be the leading crypto influencer marketing agency, managing the largest network of cryptocurrency, Web3, blockchain, & NFT influencers in the world across Twitter, YouTube, TikTok, Instagram, and more.",
      image: 'first.png',
      ctaLink: 'https://t.me/ApexLabs_app'
    },
    {
      id: 2,
      title: 'COMMUNITY MANAGEMENT & SET UP',
      subtitle: 'We help Web3 companies create engaging and vibrant Telegram & Discord communities',
      description: 'When it comes to building a community on Discord or Telegram, our crypto marketing agency is the leader. We will make sure your server is set up correctly with the right channels, roles, bots, and more and manage your community in a way proven to engage your members.',
      image: 'second.png',
      ctaLink: 'https://t.me/ApexLabs_app',
      reverse: true
    },
    {
      id: 3,
      title: 'PUBLIC RELATIONS & EARNED MEDIA',
      subtitle: 'We help crypto companies secure amazing organic coverage from industry media.',
      description: 'Apex Labs delivers deep crypto and Web3 PR industry expertise which allows us to develop comprehensive communications strategies to reach a massively wide audience.',
      image: 'third.png',
      ctaLink: 'https://t.me/ApexLabs_app'
    },
    {
      id: 4,
      title: 'WEB3 LEAD GEN',
      subtitle: 'We help B2B Web3 companies build powerful outbound sales processes at scale.',
      description: 'As a leading web3 and crypto marketing agency, we create powerful outbound sales processes that bring you a steady stream of qualified leads. Our performance-based pricing means you only pay for the results we generate.',
      image: 'forth.png',
      ctaLink: 'https://t.me/ApexLabs_app',
      reverse: true
    }
  ]

  return (
    <section className="info-section" id="info-section">
      <div className="info-container">
        {infoBlocks.map(block => (
          <div key={block.id} className={`info-block ${block.reverse ? 'alternate' : ''}`}>
            <img src={`/images/${block.image}`} alt={`Image ${block.id}`} />
            <div className="info-text">
              <h5>{block.title}</h5>
              <h2>{block.subtitle}</h2>
              <p>{block.description}</p>
              <a href={block.ctaLink} className="cta-button" target="_blank" rel="noopener noreferrer">
                Learn More
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default InfoSection