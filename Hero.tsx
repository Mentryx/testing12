import React from "react";

const Hero: React.FC = () => {
  const scrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden pt-24 pb-24 md:pt-32 md:pb-40 bg-[#0a0a0c] min-h-screen flex items-center">
      {/* Background Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div>
            {/* Experience Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-blue-500/10 border border-blue-500/20 rounded-full mb-8">
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-xs md:text-sm font-black text-blue-400 uppercase tracking-[0.15em]">
                Over 10+ years of website building experience
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 leading-[0.95]">
              Websites Engineered to Convert Visitors into Clients
            </h1>

            <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              We build high-performance systems designed to function, convert, and
              scale. No fluff, just results.
            </p>

            {/* Input */}
            <div className="mb-8">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
                Manifest your ideals into reality
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="type here"
                  className="flex-1 px-6 py-4 bg-[#111114] border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/50 transition-colors"
                  aria-label="Project description"
                />
                <a
                  href="https://calendly.com/mentryxdigital"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white text-black font-black text-sm rounded-xl hover:bg-blue-500 hover:text-white transition-all duration-300 transform hover:scale-105 text-center whitespace-nowrap"
                >
                  START PROJECT
                </a>
              </div>
            </div>

            <a
              href="#services"
              onClick={(e) => scrollTo(e, "services")}
              className="inline-flex items-center gap-2 text-gray-500 font-bold text-sm hover:text-white transition-colors group"
            >
              Our Process
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </a>
          </div>

          {/* Right Column */}
          <div className="relative hidden lg:block">
            {/* Code Card */}
            <div className="bg-[#1a1d29] rounded-2xl overflow-hidden border border-white/10 shadow-2xl mb-6">
              <div className="bg-[#1e2230] px-4 py-3 border-b border-white/5 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-xs text-gray-500 ml-3 font-mono">
                  ExecutionEngine.tsx
                </span>
              </div>

              <div className="p-6 font-mono text-sm space-y-1">
                <div className="flex">
                  <span className="text-purple-400">export</span>
                  <span className="text-blue-400 ml-2">const</span>
                  <span className="text-yellow-300 ml-2">
                    ManifestDreams
                  </span>
                  <span className="text-white ml-2">= () =&gt; {"{"}</span>
                </div>
                <div className="flex ml-4">
                  <span className="text-blue-400">const</span>
                  <span className="text-white ml-2">
                    [reality, setReality]
                  </span>
                  <span className="text-white ml-2">= useState(</span>
                  <span className="text-orange-400">false</span>
                  <span className="text-white">);</span>
                </div>
                <div className="ml-4 mt-2">
                  <span className="text-blue-400">useEffect</span>
                  <span className="text-white">(() =&gt; {"{"}</span>
                </div>
                <div className="flex ml-8">
                  <span className="text-yellow-300">transformVision</span>
                  <span className="text-white">({"{"}</span>
                </div>
                <div className="flex ml-12">
                  <span className="text-white">clarity:</span>
                  <span className="text-green-400 ml-2">100</span>,
                </div>
                <div className="flex ml-12">
                  <span className="text-white">doubt:</span>
                  <span className="text-green-400 ml-2">0</span>,
                </div>
                <div className="flex ml-12">
                  <span className="text-white">manifestation:</span>
                  <span className="text-blue-400 ml-2">true</span>
                </div>
                <div className="ml-8">
                  <span className="text-white">{"}"});</span>
                </div>
                <div className="ml-4">
                  <span className="text-white">{"}"}, []);</span>
                </div>
                <div>
                  <span className="text-white">{"}"}</span>
                </div>
              </div>
            </div>

            {/* System Health */}
            <div className="bg-[#111114] border border-white/10 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center border border-green-500/20">
                  <svg
                    className="w-6 h-6 text-green-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
                    System Health
                  </p>
                  <p className="text-2xl font-black text-white">
                    Scale Optimal
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;