import React from 'react'
import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import ClientsSection from '../components/ClientsSection'
import ServicesSection from '../components/ServicesSection'
import InfoSection from '../components/InfoSection'
import FAQSection from '../components/FAQSection'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'

const HomePage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ClientsSection />
        <ServicesSection />
        <InfoSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default HomePage