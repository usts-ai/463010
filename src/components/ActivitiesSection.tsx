import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ActivitiesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  
  const activities = [
    {
      id: 0,
      title: 'Recyclage végétal',
      icon: '🌱',
      description: 'Collecte et revitalisation de plantes abandonnées ou en fin de vie.',
      image: 'https://images.unsplash.com/photo-1520302630591-fd1c66f09ec6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: [
        'Récupération de plantes auprès de particuliers',
        'Collectes dans les entreprises et administrations',
        'Soins et revitalisation en pépinière',
        'Redistribution via notre boutique solidaire'
      ]
    },
    {
      id: 1,
      title: 'Ateliers & Formations',
      icon: '🧑‍🌾',
      description: 'Transmission de connaissances et sensibilisation à la préservation végétale.',
      image: 'https://images.unsplash.com/photo-1591628001588-7624a1b5c746?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: [
        'Ateliers de bouturage et marcottage',
        'Formations sur le compostage',
        'Cours de jardinage écologique',
        'Animations pour les enfants'
      ]
    },
    {
      id: 2,
      title: 'Événements',
      icon: '🎉',
      description: 'Organisation et participation à des événements autour de la botanique.',
      image: 'https://images.unsplash.com/photo-1470753937643-efeb931202a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: [
        'Marchés aux plantes saisonniers',
        'Journées portes ouvertes',
        'Expositions botaniques',
        'Conférences sur la biodiversité'
      ]
    }
  ];

  return (
    <section id="nos-activites" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Nos activités</h2>
          <div className="w-20 h-1 bg-green-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Découvrez les différents services proposés par notre recyclerie végétale.
          </p>
        </motion.div>
        
        <div className="max-w-5xl mx-auto">
          {/* Navigation par onglets */}
          <motion.div 
            className="flex flex-wrap justify-center mb-10 gap-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {activities.map((activity, index) => (
              <motion.button
                key={index}
                className={`px-6 py-3 rounded-full text-lg font-medium transition-all duration-300 flex items-center 
                  ${activeTab === index 
                    ? 'bg-green-600 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                onClick={() => setActiveTab(index)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="mr-2">{activity.icon}</span>
                {activity.title}
              </motion.button>
            ))}
          </motion.div>
          
          {/* Contenu des onglets */}
          <div className="relative mt-6 overflow-hidden rounded-xl">
            {activities.map((activity, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl"
                initial={{ opacity: 0, x: index === activeTab ? 20 : -20 }}
                animate={{ 
                  opacity: index === activeTab ? 1 : 0,
                  x: 0,
                  display: index === activeTab ? 'block' : 'none'
                }}
                transition={{ duration: 0.5 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="order-2 md:order-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">
                      {activity.icon} {activity.title}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {activity.description}
                    </p>
                    
                    <ul className="space-y-3">
                      {activity.features.map((feature, featureIndex) => (
                        <motion.li 
                          key={featureIndex} 
                          className="flex items-start"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + featureIndex * 0.1 }}
                        >
                          <svg className="w-5 h-5 text-green-600 mt-1 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                          </svg>
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                    
                    <motion.div 
                      className="mt-8"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      <a 
                        href="#contact" 
                        className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-full font-medium transition duration-300"
                      >
                        En savoir plus
                        <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                        </svg>
                      </a>
                    </motion.div>
                  </div>
                  
                  <div className="order-1 md:order-2">
                    <motion.div 
                      className="rounded-xl overflow-hidden h-[300px] md:h-[400px] shadow-lg"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <img 
                        src={activity.image} 
                        alt={activity.title} 
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Ils nous font confiance</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {['Mairie de Paris', 'Centre culturel', 'École botanique', 'Jardin partagé'].map((partner, index) => (
              <motion.div 
                key={index}
                className="text-gray-500 font-semibold text-lg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                viewport={{ once: true }}
              >
                {partner}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ActivitiesSection;
