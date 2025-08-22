import React from 'react';
import { motion } from 'framer-motion';

const AboutSection: React.FC = () => {
  return (
    <section id="qui-sommes-nous" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Qui sommes-nous ?</h2>
          <div className="w-20 h-1 bg-green-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Découvrez notre association dédiée au recyclage et à la valorisation des plantes.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="relative rounded-lg overflow-hidden h-[400px] md:h-[500px]"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" 
              alt="Équipe de Re-plantes" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <div className="text-white">
                <h3 className="text-xl font-bold">Notre équipe passionnée</h3>
                <p className="text-gray-200">Des bénévoles engagés pour la préservation des végétaux</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Notre mission</h3>
            <p className="text-gray-600 mb-6">
              Fondée en 2018, Re-plantes est née d'une passion commune pour la botanique et d'une volonté de lutter contre le gaspillage végétal. Notre recyclerie collecte, soigne et donne une seconde vie aux plantes abandonnées ou délaissées.
            </p>
            <p className="text-gray-600 mb-8">
              Nous travaillons avec des particuliers, des entreprises et des collectivités pour récupérer des plantes qui auraient été jetées et les revitaliser. Notre approche s'inscrit dans une démarche écologique et durable.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: '🌿', title: 'Récupération', text: 'Plus de 1000 plantes sauvées chaque année' },
                { icon: '💚', title: 'Sensibilisation', text: 'Ateliers et formations pour tous les âges' },
                { icon: '🔄', title: 'Économie circulaire', text: 'Promotion du circuit court végétal' },
                { icon: '🌎', title: 'Impact local', text: 'Actions dans plus de 15 communes' }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  className="flex items-start p-4 bg-white rounded-lg shadow-sm"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                >
                  <div className="text-2xl mr-4">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-gray-800">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="mt-20 bg-green-600 text-white rounded-lg p-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-4">Nos valeurs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              { value: 'Écologie', description: 'Nous agissons pour réduire l\'impact environnemental et promouvoir la biodiversité.' },
              { value: 'Partage', description: 'Nous croyons à l\'échange de connaissances et à la transmission des savoirs botaniques.' },
              { value: 'Innovation', description: 'Nous recherchons constamment de nouvelles méthodes de recyclage et de valorisation végétale.' }
            ].map((item, index) => (
              <motion.div 
                key={index}
                className="p-6 rounded-lg bg-green-700 h-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
              >
                <h4 className="text-xl font-bold mb-3">{item.value}</h4>
                <p className="text-green-100">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
