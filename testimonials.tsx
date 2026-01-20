import React from 'react';

interface TestimonialItem {
  id: number;
  clientName: string;
  quote: string;
}

const testimonials: TestimonialItem[] = [
  {
    id: 1,
    clientName: "Real Market Edge",
    quote: "10/10 service and experience — delivered exactly what I wanted, the way I wanted."
  },
  {
    id: 2,
    clientName: "Betterment Web",
    quote: "Amazing service — handled my needs perfectly."
  },
  {
    id: 3,
    clientName: "Genet Cleaning Services",
    quote: "Handled all my needs efficiently."
  }
];

const TestimonialCard: React.FC<TestimonialItem> = ({ clientName, quote }) => {
  return (
    <div className="group relative bg-[#111114] border border-white/5 rounded-[2rem] overflow-hidden transition-all duration-500 hover:border-blue-500/30 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] flex flex-col h-full">
      {/* Premium Header */}
      <div className="bg-[#1a1a1e] px-6 py-3 border-b border-white/5 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/40" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/40" />
          <div className="w-2 h-2 rounded-full bg-green-500/40" />
        </div>
        <div className="mx-auto text-[10px] font-black text-gray-500 tracking-widest uppercase opacity-50">
          Client Feedback
        </div>
      </div>

      {/* Content Area */}
      <div className="p-10 flex-grow flex flex-col justify-between">
        <div className="mb-8">
          <svg className="w-10 h-10 text-blue-500/20 mb-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V12C14.017 12.5523 13.5693 13 13.017 13H12.017V21H14.017ZM6.017 21L6.017 18C6.017 16.8954 6.91243 16 8.017 16H11.017C11.5693 16 12.017 15.5523 12.017 15V9C12.017 8.44772 11.5693 8 11.017 8H7.017C6.46472 8 6.017 8.44772 6.017 9V12C6.017 12.5523 5.56929 13 5.017 13H4.017V21H6.017Z" />
          </svg>
          <p className="text-2xl md:text-3xl font-medium text-white leading-tight tracking-tight italic">
            "{quote}"
          </p>
        </div>
        
        <div className="flex items-center gap-4 pt-8 border-t border-white/5">
          <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 font-black text-sm">
            {clientName.charAt(0)}
          </div>
          <div className="flex flex-col">
            <span className="text-white text-lg font-black tracking-tight">{clientName}</span>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">Partner Success</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-32 bg-[#0a0a0c] relative overflow-hidden scroll-mt-20">
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-indigo-600/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6 leading-none">
            Real Market <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Edge.</span>
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">
            Direct feedback from businesses that prioritized execution over aesthetics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <TestimonialCard key={item.id} {...item} />
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-white/5 border border-white/10 rounded-full">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-black text-gray-400 tracking-widest uppercase">Verified Client Outcomes</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;