
import React from 'react';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#0a0a0c]/90 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0">
            <Logo />
          </div>
          <div className="hidden md:flex space-x-8 lg:space-x-10 items-center">
            <a 
              href="#services" 
              onClick={(e) => scrollTo(e, 'services')}
              className="text-sm font-semibold text-gray-400 hover:text-white transition-colors"
            >
              Process
            </a>
            <a 
              href="#philosophy" 
              onClick={(e) => scrollTo(e, 'philosophy')}
              className="text-sm font-semibold text-gray-400 hover:text-white transition-colors"
            >
              Philosophy
            </a>
            <a 
              href="#testimonials" 
              onClick={(e) => scrollTo(e, 'testimonials')}
              className="text-sm font-semibold text-gray-400 hover:text-white transition-colors"
            >
              Results
            </a>
            <a 
              href="https://calendly.com/mentryxdigital" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-black hover:bg-blue-500 hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              Start a Project
            </a>
          </div>
          <div className="md:hidden flex items-center">
             <a 
              href="https://calendly.com/mentryxdigital" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-black px-5 py-2 rounded-full text-xs font-black"
            >
              Consult
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
