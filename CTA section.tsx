import React from 'react';

const CTASection: React.FC = () => {
  return (
    <section className="py-40 bg-[#000] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-500/10 blur-[150px] rounded-full pointer-events-none" />
      
      {/* Central Connector Node */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_20px_rgba(96,165,250,1)] z-20 hidden lg:block" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-none">
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-300 via-blue-500 to-indigo-600 drop-shadow-[0_0_35px_rgba(59,130,246,0.5)]">
            Ready to execute?
          </span>
        </h2>
        <p className="text-2xl text-gray-400 mb-14 max-w-2xl mx-auto font-light leading-relaxed">
          Tell us what you're building — we'll map the <span className="text-white font-bold italic underline decoration-blue-500 underline-offset-8 decoration-2">fastest path</span> to launch.
        </p>
        <a 
          href="https://calendly.com/mentryxdigital" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block px-14 py-6 bg-white text-black font-black text-2xl rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-[0_20px_50px_rgba(59,130,246,0.3)]"
        >
          Start a Project
        </a>
      </div>
    </section>
  );
};

export default CTASection;