import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import PortfolioSection from '../components/PortfolioSection';
import AboutSection from '../components/AboutSection';
import ProcessSection from '../components/ProcessSection';
import WhyUsSection from '../components/WhyUsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FaqSection from '../components/FaqSection';
import EnquirySection from '../components/EnquirySection';

export default function HomePage() {
  const [selectedService, setSelectedService] = useState('');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [location.hash]);

  return (
    <main>
      <HeroSection />
      <ServicesSection onSelectService={setSelectedService} />
      <PortfolioSection />
      <AboutSection />
      <ProcessSection />
      <WhyUsSection />
      <TestimonialsSection />
      <FaqSection />
      <EnquirySection preselectedService={selectedService} />
    </main>
  );
}
