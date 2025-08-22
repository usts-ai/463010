import React from 'react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  return (
    <section 
      id="accueil" 
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{ 
        background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1495908333425-29a1e0918c5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80") no-repeat center center/cover'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-green-900/60 to-transparent"></div>
      
      {/* Élément décoratif - Feuilles animées */}
      <motion.div 
        className="absolute -left-20 bottom-10 md:left-10 md:bottom-20 text-8xl opacity-30"
        initial={{ rotate: -10, y: 100, opacity: 0 }}
        animate={{ rotate: 0, y: 0, opacity: 0.3 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      >
        🌿
      </motion.div>
      
      <motion.div 
        className="absolute right-10 top-40 text-7xl opacity-20"
        initial={{ rotate: 10, x: 100, opacity: 0 }}
        animate={{ rotate: 0, x: 0, opacity: 0.2 }}
        transition={{ duration: 1.5, delay: 0.8 }}
      >
        🍃
      </motion.div>
      
      <div className="container mx-auto px-4 z-10 text-center md:text-left">
        <div className="max-w-3xl">
          <motion.h1 
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Donnons une seconde vie <br />
            <motion.span 
              className="text-green-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              à nos plantes
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-200 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Re-plantes est une recyclerie végétale engagée pour l'environnement et la biodiversité.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.a 
              href="#nos-activites" 
              className="inline-block bg-green-600 hover:bg-green-700 text-white py-3 px-8 rounded-full font-medium transition duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir nos activités
            </motion.a>
            
            <motion.a 
              href="#contact" 
              className="inline-block bg-transparent border-2 border-white hover:bg-white hover:text-green-800 text-white py-3 px-8 rounded-full font-medium transition duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Nous contacter
            </motion.a>
          </motion.div>
        </div>
      </div>
      
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white"
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ 
          duration: 0.8, 
          delay: 1.2,
          repeat: Infinity,
          repeatType: "reverse",
          repeatDelay: 0.5
        }}
      >
        <a href="#qui-sommes-nous" className="flex flex-col items-center">
          <span className="mb-2 text-sm">Découvrir</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
