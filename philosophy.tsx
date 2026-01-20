import React from 'react';

const Philosophy: React.FC = () => {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="philosophy" className="py-32 bg-[#0a0a0c] relative overflow-hidden scroll-mt-20">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      
      {/* Connection Node */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-2 h-2 bg-blue-500 rounded-full opacity-40 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <h2 className="text-5xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter mb-8">
              <span className="block opacity-30 text-blue-900 drop-shadow-2xl">Clarity precedes</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-white drop-shadow-sm italic">execution.</span>
            </h2>
            <div className="pt-4">
               <a 
                 href="#phase-2" 
                 onClick={(e) => scrollTo(e, 'phase-2')}
                 className="inline-flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-blue-400 font-bold rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 group shadow-xl"
               >
                  See Strategic Assessment
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
               </a>
            </div>
          </div>
          
          <div className="lg:col-span-7 space-y-10 text-xl text-gray-400 leading-relaxed font-light">
            <div className="space-y-6">
              <p className="text-white font-medium text-2xl leading-snug">
                At Mentryx, we believe clarity precedes execution. Before anything is built, we take the time to understand the problem being solved, the audience being addressed, and the outcome that actually matters.
              </p>
              <p>
                Without this foundation, design becomes decoration and technology becomes noise. We don't treat websites as visual assets — we treat them as systems. Every element exists for a reason, from the structure of the page to the flow of information and the decisions a visitor is guided toward.
              </p>
            </div>

            <div className="space-y-6">
              <p>
                A website should not simply exist online; it should function as an extension of your business. Execution is where most projects fail. Many firms overpromise, overcomplicate, or prioritise speed at the expense of outcome.
              </p>
              <p className="border-l-2 border-blue-600 pl-8 italic">
                Our approach is deliberate. We work methodically, with defined steps, clear checkpoints, and full accountability at every stage. Progress is measured, not assumed.
              </p>
            </div>

            <div className="space-y-6">
              <p>
                We value restraint over excess. Instead of chasing trends or layering on unnecessary features, we focus on building clean, scalable foundations that are easy to understand, maintain, and improve over time. Longevity matters more than novelty.
              </p>
              <p>
                Above all, we believe trust is earned through action. That's why we operate transparently, communicate clearly, and tie our success to your satisfaction. Our work isn't finished when a site launches — it's finished when it performs as intended.
              </p>
              <p className="text-white font-bold text-2xl pt-6">
                Mentryx exists to execute hidden ideas into tangible results — with discipline, clarity, and purpose.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;