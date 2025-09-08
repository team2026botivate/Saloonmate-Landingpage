import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-blue-100 glass shadow-sm border-b border-gray-100 sticky top-0 z-50 glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex justify-between items-center h-14 md:h-16">
          <div className="flex items-center space-x-2">
            <div className="bg-white p-1.5 md:p-2 rounded-lg shadow-sm overflow-hidden">
              <img
                src="public/3.png"
                alt="SaloonMate logo"
                className="h-8 w-8 md:h-10 md:w-10 object-contain"
                loading="eager"
                decoding="async"
              />
            </div>
            <span className="text-xl md:text-2xl font-bold text-gray-900">SaloonMate</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a href="#features" className="text-gray-700 hover:text-blue-500 transition-colors font-medium text-sm lg:text-base">Features</a>
            <a href="#services" className="text-gray-700 hover:text-blue-500 transition-colors font-medium text-sm lg:text-base">Services</a>
            <a href="#about" className="text-gray-700 hover:text-blue-500 transition-colors font-medium text-sm lg:text-base">About</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-500 transition-colors font-medium text-sm lg:text-base">Contact</a>
          </nav>

          <button 
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5 md:h-6 md:w-6" /> : <Menu className="h-5 w-5 md:h-6 md:w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 bg-white/95 backdrop-blur-sm">
            <div className="flex flex-col space-y-3 px-4">
              <a href="#features" className="text-gray-700 hover:text-blue-500 transition-colors font-medium text-base py-2" onClick={() => setIsMenuOpen(false)}>Features</a>
              <a href="#services" className="text-gray-700 hover:text-blue-500 transition-colors font-medium text-base py-2" onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href="#about" className="text-gray-700 hover:text-blue-500 transition-colors font-medium text-base py-2" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-500 transition-colors font-medium text-base py-2" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;