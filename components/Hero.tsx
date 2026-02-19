
import React from 'react';
import { ArrowRight, ChevronRight, Activity } from 'lucide-react';

interface HeroProps {
  setView: (view: string) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <section className="relative min-h-[85vh] lg:min-h-screen py-12 md:py-20 flex items-center overflow-hidden bg-black">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 -mr-60 mt-20 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-blue-600/5 rounded-full blur-[100px] md:blur-[160px] -z-10" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.04] -z-10" />

      <div className="w-full">
        <div className="max-w-5xl">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-sm bg-white/5 border border-white/10 mb-6 md:mb-10 animate-fade-in-up">
            <Activity className="text-green-500 w-3 h-3 md:w-4 md:h-4" />
            <span className="text-[9px] md:text-[11px] mono uppercase tracking-[0.3em] text-gray-400 font-bold">Protocol 3.1: Active</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-8xl xl:text-9xl font-black tracking-tighter mb-6 md:mb-10 leading-[0.95] animate-fade-in-up stagger-1 uppercase italic">
            Architecting <br /> <span className="text-gray-500">Revenue</span> <br /> Infrastructure.
          </h1>
          
          <p className="text-base sm:text-xl lg:text-2xl text-gray-400 mb-8 md:mb-14 max-w-2xl leading-relaxed animate-fade-in-up stagger-2 font-medium">
            Engineering high-velocity systems for 8-figure brands. We replace technical debt with <span className="text-white">strategic dominance.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 animate-fade-in-up stagger-3">
            <button 
              onClick={() => setView('contact')}
              className="w-full sm:w-auto bg-white text-black font-black px-8 md:px-12 py-4 md:py-6 text-sm md:text-lg flex items-center justify-center gap-3 hover:bg-gray-200 transition-all group active:scale-95 rounded-sm uppercase tracking-tighter"
            >
              INITIATE AUDIT
              <ArrowRight className="w-4 h-4 md:w-6 md:h-6 group-hover:translate-x-2 transition-transform" />
            </button>
            <button 
              onClick={() => setView('services')}
              className="w-full sm:w-auto px-8 md:px-12 py-4 md:py-6 flex items-center justify-center gap-3 text-white font-bold text-sm md:text-lg hover:bg-white/5 transition-all border border-white/10 group active:scale-95 rounded-sm uppercase tracking-tighter"
            >
              VIEW THE SYSTEM
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="mt-12 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 animate-fade-in-up stagger-4 border-t border-white/10 pt-10 md:pt-12">
            {[
              { label: 'Revenue Architected', val: '$240M+' },
              { label: 'SaaS Units Shipped', val: '12' },
              { label: 'AI Integrations', val: '150+' },
              { label: 'Growth Alpha', val: '+42%' },
            ].map((stat) => (
              <div key={stat.label} className="group">
                <div className="text-xl md:text-3xl font-black mb-1 md:mb-2 text-white group-hover:text-blue-500 transition-colors tracking-tight">{stat.val}</div>
                <div className="text-[8px] md:text-[10px] mono text-gray-600 uppercase tracking-widest font-bold group-hover:text-gray-400 transition-colors">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
