import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = ({ scrollToSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleScrollToSection = (sectionId) => {
    scrollToSection(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 navbar-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <motion.div
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
           <img src="/kaa.png" alt="Logo" className="h-16 w-auto" />
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            {['Home', 'About', 'Services', 'Mission', 'Board', 'Management', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => handleScrollToSection(item.toLowerCase())}
                className="text-gray-700 hover:text-amber-700 font-medium transition-colors duration-200 text-lg"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-amber-700 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-4 space-y-4">
              {['Home', 'About', 'Services', 'Mission', 'Board', 'Management', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => handleScrollToSection(item.toLowerCase())}
                  className="block w-full text-left text-gray-700 hover:text-amber-700 font-medium transition-colors duration-200 py-2"
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;