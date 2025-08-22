import React, { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ActivitiesSection from '../components/ActivitiesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';

const HomePage: React.FC = () => {
  // Effet pour appliquer le bon padding au contenu en fonction du header
  useEffect(() => {
    // Ajouter le CDN de Tailwind CSS si ce n'est pas déjà fait
    if (!document.getElementById('tailwind-cdn')) {
      const tailwindLink = document.createElement('link');
      tailwindLink.id = 'tailwind-cdn';
      tailwindLink.rel = 'stylesheet';
      tailwindLink.href = 'https://cdn.tailwindcss.com';
      document.head.appendChild(tailwindLink);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <ActivitiesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default HomePage;
