import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0a0a0c] pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Column */}
          <div className="col-span-1 lg:col-span-2">
            <Logo className="mb-6" />
            <p className="text-gray-500 max-w-sm text-lg leading-relaxed">
              Brisbane-based digital execution consultancy. Mentryx turns clear thinking into tangible results for businesses across Australia. Built for scale, designed for conversion.
            </p>
          </div>

          {/* Contact Us Section */}
          <div className="col-span-1">
            <h3 className="text-2xl font-serif font-medium text-white mb-8 tracking-tight">Contact Us</h3>
            <div className="space-y-6">
              <a 
                href="mailto:mentryxdigital@gmail.com" 
                className="group flex items-center gap-4 text-gray-400 hover:text-white transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-blue-500/50 group-hover:bg-blue-500/10 transition-all">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-lg">mentryxdigital@gmail.com</span>
              </a>
              <a 
                href="tel:0422964386" 
                className="group flex items-center gap-4 text-gray-400 hover:text-white transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-green-500/50 group-hover:bg-green-500/10 transition-all">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span className="text-lg">0422964386</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-8">Navigation</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#services" onClick={(e) => scrollTo(e, 'services')} className="hover:text-blue-500 transition-colors">Process</a></li>
              <li><a href="#philosophy" onClick={(e) => scrollTo(e, 'philosophy')} className="hover:text-blue-500 transition-colors">Philosophy</a></li>
              <li><a href="https://calendly.com/mentryxdigital" className="hover:text-blue-500 transition-colors">Book Consultation</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
          <div className="flex space-x-6 text-gray-600 text-xs font-medium">
            <span>© {new Date().getFullYear()} Mentryx Digital</span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <div className="flex gap-4">
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;