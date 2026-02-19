
import React from 'react';
import { PILLARS, ICON_MAP } from '../constants';
import { Terminal, ShieldCheck } from 'lucide-react';

const Pillars: React.FC = () => {
  return (
    <section id="systems" className="py-40 bg-[#080808] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-24">
          <div className="max-w-3xl">
            <h2 className="text-sm mono text-blue-500 uppercase tracking-[0.4em] mb-6 font-bold">Strategic Pillars</h2>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-8">Engineering Performance.</h3>
          </div>
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-4 text-gray-500 mono text-[11px] uppercase tracking-widest font-bold">
              <ShieldCheck size={14} className="text-green-500" /> System Integrity Validated
            </div>
            <p className="text-gray-400 leading-relaxed font-medium">
              We deploy elite technology that transforms friction into cash-flow. Every system is build-ready for global scale.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-0 bg-white/10 border border-white/10 overflow-hidden">
          {PILLARS.map((pillar) => {
            const Icon = ICON_MAP[pillar.icon];
            return (
              <div key={pillar.id} className="bg-[#080808] p-12 lg:p-16 group hover:bg-[#0a0a0a] transition-all relative border-r last:border-r-0 border-white/5">
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity">
                   <Icon size={120} className="text-white" />
                </div>
                
                <div className="w-16 h-16 bg-white/5 flex items-center justify-center mb-12 border border-white/10 group-hover:border-white/40 group-hover:bg-white/10 transition-all shadow-inner">
                  <Icon className="text-white w-8 h-8" />
                </div>
                
                <h4 className="text-3xl font-black mb-8 tracking-tighter">{pillar.title}</h4>
                
                <p className="text-gray-400 mb-10 leading-relaxed min-h-[100px] text-lg font-medium">
                  {pillar.description}
                </p>

                <div className="space-y-6 mb-12">
                  {pillar.subServices.map(sub => (
                    <div key={sub} className="flex items-center gap-3 text-sm text-gray-300 font-bold group-hover:translate-x-1 transition-transform">
                      <div className="w-1 h-1 bg-blue-500 rounded-full" />
                      {sub}
                    </div>
                  ))}
                </div>
                
                <div className="space-y-8 pt-10 border-t border-white/5">
                  <div>
                    <div className="text-[11px] mono text-gray-500 uppercase tracking-[0.2em] mb-3 font-bold">Internal Logic</div>
                    <div className="text-sm font-semibold text-gray-200 bg-white/5 px-4 py-2 rounded-sm border border-white/5">{pillar.logic}</div>
                  </div>
                  <div>
                    <div className="text-[11px] mono text-gray-500 uppercase tracking-[0.2em] mb-3 font-bold">Revenue Alpha</div>
                    <div className="text-lg font-black text-blue-500 uppercase tracking-tighter">{pillar.impact}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pillars;
