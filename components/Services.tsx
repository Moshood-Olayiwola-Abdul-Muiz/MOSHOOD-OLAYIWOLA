
import React from 'react';
import { SERVICES } from '../constants';
import { ArrowUpRight, TrendingUp } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-12 md:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 max-w-4xl">
          <h2 className="text-[10px] md:text-[11px] mono text-blue-500 uppercase tracking-[0.5em] mb-6 md:mb-8 font-black">Strategic Infrastructure</h2>
          <h3 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.85] mb-8 md:mb-12 uppercase italic">
            Revenue <br /><span className="text-gray-600">Architected.</span>
          </h3>
          <p className="text-lg md:text-2xl text-gray-400 font-light leading-relaxed">
            Eliminating technical bottlenecks through high-IQ autonomous systems. We deploy deterministic architecture for global market dominance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {SERVICES.map((service, i) => (
            <div key={i} className="dashboard-card group flex flex-col h-full bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 md:p-8">
              <div className="aspect-[16/10] overflow-hidden relative bg-black rounded-xl mb-6 md:mb-10 border border-white/5">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 w-10 h-10 md:w-12 md:h-12 bg-white text-black flex items-center justify-center rounded-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-2xl">
                   <ArrowUpRight size={20} className="md:size-[24px]" />
                </div>
              </div>
              
              <div className="flex flex-col flex-grow">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-600 flex items-center justify-center rounded-2xl mb-6 md:mb-8 group-hover:rotate-12 transition-all duration-500 shadow-[0_0_30px_rgba(37,99,235,0.2)]">
                  <service.icon className="text-white w-6 h-6 md:w-8 md:h-8" />
                </div>
                
                <h4 className="text-xl md:text-2xl font-black mb-4 md:mb-6 tracking-tighter uppercase italic leading-none text-white">{service.title}</h4>
                
                <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8 md:mb-12 font-medium">
                  {service.description}
                </p>
                
                <div className="mt-auto pt-6 md:pt-10 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 md:gap-3">
                    <TrendingUp size={14} className="text-green-500 md:size-[16px]" />
                    <span className="text-[8px] md:text-[10px] mono text-gray-500 uppercase tracking-widest font-black">Active Node</span>
                  </div>
                  <button className="text-[9px] md:text-[11px] font-black uppercase tracking-widest text-blue-500 hover:text-white transition-all">
                    Explore Stack
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
