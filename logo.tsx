import React from 'react';

const Logo: React.FC<{ showText?: boolean; className?: string }> = ({ showText = true, className = "" }) => {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="relative w-16 h-16 flex-shrink-0">
        <img
          src="/mentryx-logo.png"
          alt="Mentryx Digital - Web Design & Digital Execution Agency"
          className="w-full h-full object-contain"
        />
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-black text-2xl tracking-tighter text-white">MENTRYX</span>
          <span className="text-[11px] font-bold text-blue-500 tracking-[0.25em] uppercase">Digital</span>
        </div>
      )}
    </div>
  );
};

export default Logo;