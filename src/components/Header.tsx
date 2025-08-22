import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const menuItems = [
    { title: 'Accueil', link: '#accueil' },
    { title: 'Qui sommes-nous', link: '#qui-sommes-nous', 
      submenu: [
        { title: 'Notre histoire', link: '#notre-histoire' },
        { title: 'Notre équipe', link: '#notre-equipe' },
        { title: 'Nos valeurs', link: '#nos-valeurs' }
      ]
    },
    { title: 'Nos activités', link: '#nos-activites',
      submenu: [
        { title: 'Recyclage végétal', link: '#recyclage' },
        { title: 'Ateliers', link: '#ateliers' },
        { title: 'Événements', link: '#evenements' }
      ]
    },
    { title: 'Contact', link: '#contact' }
  ];

  const [activeSubmenu, setActiveSubmenu] = useState<number | null>(null);

  const handleSubmenuToggle = (index: number) => {
    if (activeSubmenu === index) {
      setActiveSubmenu(null);
    } else {
      setActiveSubmenu(index);
    }
  };

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <a href="#accueil" className="flex items-center">
              <span className="text-2xl font-bold text-green-700 mr-2">🌱</span>
              <motion.span 
                className={`font-bold text-xl md:text-2xl ${isScrolled ? 'text-green-700' : 'text-white'}`}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Re-plantes
              </motion.span>
            </a>
          </motion.div>
          
          {/* Menu Desktop */}
          <nav className="hidden md:flex">
            <ul className="flex space-x-6">
              {menuItems.map((item, index) => (
                <li key={index} className="relative group">
                  <a 
                    href={item.link}
                    className={`font-medium hover:text-green-500 transition-colors duration-300 ${
                      isScrolled ? 'text-gray-800' : 'text-white'
                    }`}
                    onMouseEnter={() => item.submenu && setActiveSubmenu(index)}
                    onMouseLeave={() => item.submenu && setActiveSubmenu(null)}
                  >
                    <div className="flex items-center">
                      {item.title}
                      {item.submenu && (
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      )}
                    </div>
                  </a>
                  
                  {/* Sous-menu desktop */}
                  {item.submenu && (
                    <motion.div
                      className={`absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-20 transform origin-top`}
                      initial={{ opacity: 0, scaleY: 0 }}
                      animate={{ 
                        opacity: activeSubmenu === index ? 1 : 0,
                        scaleY: activeSubmenu === index ? 1 : 0
                      }}
                      transition={{ duration: 0.2 }}
                      style={{ display: activeSubmenu === index ? 'block' : 'none' }}
                    >
                      {item.submenu.map((subItem, subIndex) => (
                        <motion.a
                          key={subIndex}
                          href={subItem.link}
                          className="block px-4 py-2 text-sm text-gray-800 hover:bg-green-100 hover:text-green-700"
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {subItem.title}
                        </motion.a>
                      ))}
                    </motion.div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Bouton menu mobile */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md focus:outline-none ${
                isScrolled ? 'text-gray-800' : 'text-white'
              }`}
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      <motion.div
        className="md:hidden"
        initial={{ height: 0, opacity: 0 }}
        animate={{ 
          height: isMobileMenuOpen ? 'auto' : 0,
          opacity: isMobileMenuOpen ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
        style={{ overflow: 'hidden' }}
      >
        <div className={`px-4 py-3 ${isScrolled ? 'bg-white' : 'bg-green-700'}`}>
          <ul className="space-y-2">
            {menuItems.map((item, index) => (
              <li key={index}>
                <div>
                  <div 
                    className="flex justify-between items-center"
                    onClick={() => item.submenu && handleSubmenuToggle(index)}
                  >
                    <a 
                      href={item.link}
                      className={`block py-2 font-medium ${
                        isScrolled ? 'text-gray-800' : 'text-white'
                      }`}
                    >
                      {item.title}
                    </a>
                    {item.submenu && (
                      <button
                        className={`p-1 ${
                          isScrolled ? 'text-gray-800' : 'text-white'
                        }`}
                      >
                        <svg className={`w-4 h-4 transition-transform duration-300 ${activeSubmenu === index ? 'transform rotate-180' : ''}`} 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24" 
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </button>
                    )}
                  </div>
                  
                  {/* Sous-menu mobile */}
                  {item.submenu && (
                    <motion.div
                      className="pl-4"
                      initial={{ height: 0 }}
                      animate={{ height: activeSubmenu === index ? 'auto' : 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden' }}
                    >
                      {item.submenu.map((subItem, subIndex) => (
                        <a
                          key={subIndex}
                          href={subItem.link}
                          className={`block py-2 text-sm ${
                            isScrolled ? 'text-gray-600' : 'text-white opacity-90'
                          } hover:opacity-100`}
                        >
                          {subItem.title}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Header;
