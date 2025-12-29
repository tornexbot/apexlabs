import React, { useState } from 'react'
import { FAQ } from '../types'

const FAQSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const faqs: FAQ[] = [
    {
      id: 1,
      question: 'What is Web3 marketing, and how is it different from traditional marketing?',
      answer: 'Web3 marketing focuses on decentralized platforms, NFTs, and blockchain communities, unlike traditional marketing, which relies on centralized platforms and paid ads.'
    },
    {
      id: 2,
      question: 'How can I grow my Web3 project\'s community?',
      answer: 'Building a strong community requires engagement on Twitter, Telegram, and Discord, along with partnerships and influencer marketing.'
    },
    {
      id: 3,
      question: 'What platforms are best for Web3 marketing?',
      answer: 'Twitter, Discord, Telegram, Reddit, and niche blockchain forums are key platforms for Web3 marketing.'
    },
    {
      id: 4,
      question: 'How do I find influencers for my Web3 project?',
      answer: 'You can find influencers through platforms like Twitter, YouTube, and specialized Web3 marketing agencies.'
    },
    {
      id: 5,
      question: 'What are the best strategies for token promotion?',
      answer: 'Effective strategies include airdrops, staking rewards, influencer partnerships, and community-driven campaigns.'
    }
  ]

  const handleQuestionClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className="faq-section" id="faq">
      <h2>Frequently Asked Questions</h2>
      <div className="faq-container">
        {faqs.map(faq => (
          <div 
            key={faq.id} 
            className={`faq-item ${activeIndex === faq.id ? 'active' : ''}`}
          >
            <button 
              className="faq-question" 
              onClick={() => handleQuestionClick(faq.id)}
            >
              {faq.question}
            </button>
            <div 
              className="faq-answer" 
              style={{
                maxHeight: activeIndex === faq.id ? '1000px' : '0',
                opacity: activeIndex === faq.id ? 1 : 0
              }}
            >
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FAQSection