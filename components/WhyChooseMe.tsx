
import React from 'react';
import { WHY_CHOOSE_ME } from '../constants';
import { ShieldCheck, Rocket } from 'lucide-react';

const WhyChooseMe: React.FC = () => {
  return (
    <section id="why-choose-me" className="py-12 md:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 md:gap-24 items-center">
        <div>
          <h2 className="text-[10px] md:text-[11px] mono text-blue-500 uppercase tracking-[0.5em] mb-6 md:mb-8 font-black">Operational Edge</h2>
          <h3 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.85] mb-8 md:mb-12 uppercase italic">
            Elite <br /> Growth <br /> Logic.
          </h3>
          <p className="text-lg md:text-2xl text-white font-bold mb-8 md:mb-10 italic leading-relaxed border-l-4 border-blue-600 pl-6 md:pl-8">
            {WHY_CHOOSE_ME.headline}
          </p>
          <p className="text-gray-400 text-base md:text-xl leading-relaxed mb-10 md:mb-12 font-light">
            {WHY_CHOOSE_ME.description}
          </p>
          <div className="flex items-center gap-3 md:gap-4 text-green-500 mono text-[9px] md:text-[11px] uppercase tracking-[0.2em] font-black bg-green-500/5 px-4 md:px-6 py-3 md:py-4 rounded-xl border border-green-500/10 w-fit">
            <ShieldCheck size={18} className="md:size-[20px]" /> Integrity Verified Protocol
          </div>
        </div>

        <div className="space-y-6 md:space-y-8">
          {WHY_CHOOSE_ME.points.map((point, i) => (
            <div key={i} className="dashboard-card group flex flex-col sm:flex-row gap-6 md:gap-10 hover:translate-x-1 md:hover:translate-x-2 bg-black border border-white/5 p-6 md:p-8 rounded-2xl">
              <div className="shrink-0 w-16 h-16 md:w-20 md:h-20 bg-black border border-white/5 flex items-center justify-center rounded-2xl group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-500 shadow-2xl">
                <point.icon className="text-white w-8 h-8 md:w-10 md:h-10 transition-transform group-hover:scale-110" />
              </div>
              <div>
                <h4 className="text-xl md:text-2xl font-black mb-3 md:mb-4 tracking-tighter group-hover:text-blue-500 transition-colors uppercase italic text-white leading-tight">{point.title}</h4>
                <p className="text-gray-500 leading-relaxed font-medium text-base md:text-lg">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
          
          <div className="pt-6 md:pt-8">
            <button className="flex items-center gap-4 md:gap-6 text-xs font-black uppercase tracking-[0.4em] text-white hover:text-blue-500 transition-all group border-b-2 border-blue-500 pb-3 md:pb-4">
              INITIATE SYSTEMS AUDIT
              <Rocket className="group-hover:translate-x-2 group-hover:-translate-y-2 md:group-hover:translate-x-3 md:group-hover:-translate-y-3 transition-all" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;
