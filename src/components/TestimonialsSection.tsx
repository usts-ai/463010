import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const testimonials = [
    {
      name: "Marie Dupont",
      role: "Bénévole",
      quote: "Re-plantes m'a permis de donner un sens à ma passion pour les plantes. Je suis fière de contribuer à réduire le gaspillage végétal tout en sensibilisant les gens à l'importance de la biodiversité.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    },
    {
      name: "Thomas Martin",
      role: "Participant aux ateliers",
      quote: "Grâce aux formations de Re-plantes, j'ai appris à prendre soin de mes plantes et à les multiplier. L'ambiance est toujours conviviale et les conseils des animateurs sont précieux.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    },
    {
      name: "Sophie Bernard",
      role: "Directrice d'école",
      quote: "Notre partenariat avec Re-plantes a été une révélation pour nos élèves. Les ateliers pédagogiques ont éveillé leur conscience écologique et leur ont donné envie de créer leur propre jardin à l'école.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    }
  ];

  const next = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prev = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Ce qu'ils disent de nous</h2>
          <div className="w-20 h-1 bg-green-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Découvrez les témoignages de personnes qui partagent notre vision.
          </p>
        </motion.div>
        
        <div className="max-w-5xl mx-auto relative">
          {/* Décoration */}
          <motion.div 
            className="absolute -z-10 text-8xl text-green-100 -top-10 -left-10"
            initial={{ opacity: 0, rotate: -20 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            "
          </motion.div>
          
          <motion.div 
            className="absolute -z-10 text-8xl text-green-100 -bottom-40 -right-10 transform rotate-180"
            initial={{ opacity: 0, rotate: -200 }}
            whileInView={{ opacity: 1, rotate: -180 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            "
          </motion.div>

          {/* Témoignages */}
          <div className="relative h-[400px] md:h-[300px]">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="absolute w-full"
                initial={{ opacity: 0, x: index > activeIndex ? 100 : -100 }}
                animate={{ 
                  opacity: index === activeIndex ? 1 : 0,
                  x: index === activeIndex ? 0 : (index > activeIndex ? 100 : -100),
                  scale: index === activeIndex ? 1 : 0.9,
                }}
                transition={{ duration: 0.5 }}
                style={{ display: Math.abs(index - activeIndex) <= 1 ? 'block' : 'none' }}
              >
                <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg">
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                    <div className="shrink-0">
                      <motion.img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-20 h-20 rounded-full object-cover border-4 border-green-500"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-700 italic mb-6 text-lg">"{testimonial.quote}"</p>
                      <div>
                        <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                        <p className="text-green-600">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-center mt-8 gap-4">
            <motion.button 
              onClick={prev}
              className="p-3 rounded-full bg-green-600 text-white hover:bg-green-700 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
              </svg>
            </motion.button>
            
            {testimonials.map((_, index) => (
              <button 
                key={index} 
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${index === activeIndex ? 'bg-green-600' : 'bg-gray-300'}`}
                aria-label={`Témoignage ${index + 1}`}
              />
            ))}
            
            <motion.button 
              onClick={next}
              className="p-3 rounded-full bg-green-600 text-white hover:bg-green-700 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
