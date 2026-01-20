import React from 'react';

interface ServiceCardProps {
  id?: string;
  number: string;
  title: string;
  description: string;
  accentColor: string;
  glowColor: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ id, number, title, description, accentColor, glowColor }) => {
  return (
    <div id={id} className={`group relative bg-[#111114] border border-white/5 p-12 rounded-[2.5rem] transition-all duration-700 hover:border-white/20 hover:-translate-y-4 hover:shadow-[0_30px_60px_-12px_${glowColor}] scroll-mt-32`}>
      {/* Dynamic Glow */}
      <div className={`absolute -top-px -left-px -right-px h-1 bg-gradient-to-r from-transparent via-${accentColor}-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-t-[2.5rem] shadow-[0_0_20px_${glowColor}]`} />
      
      <div className="flex flex-col h-full relative z-10">
        <div className={`text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent mb-10 group-hover:from-${accentColor}-500/20 transition-all duration-500`}>
          {number}
        </div>
        <h3 className="text-3xl font-black text-white mb-8 leading-tight tracking-tight">
          {title}
        </h3>
        <p className="text-gray-400 text-lg leading-relaxed font-medium opacity-70 group-hover:opacity-100 transition-all duration-500">
          {description}
        </p>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-40 bg-[#050507] relative overflow-hidden">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8">
               How we <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-400">build.</span>
            </h2>
            <p className="text-2xl text-gray-500 font-medium">A defined three-stage process focused on clarity, strategy, and rapid execution.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <ServiceCard 
            number="01"
            title="Focused Strategy Call"
            description="We start with a concise 30-minute consultation to understand your business and goals. This ensures we identify opportunities quickly — without wasting your time."
            accentColor="blue"
            glowColor="rgba(59,130,246,0.2)"
          />
          <ServiceCard 
            id="phase-2"
            number="02"
            title="Strategic Assessment"
            description="If you have a site, we break down why it isn't converting. If you don't, we build one around your strengths and growth potential, built with intent."
            accentColor="indigo"
            glowColor="rgba(99,102,241,0.2)"
          />
          <ServiceCard 
            number="03"
            title="Execution Zero Risk"
            description="We transform ideas into conversion-focused results through a clean, purpose-built website. You only pay once you're completely satisfied."
            accentColor="purple"
            glowColor="rgba(168,85,247,0.2)"
          />
        </div>
      </div>
    </section>
  );
};

export default Services;