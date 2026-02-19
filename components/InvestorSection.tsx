
import React from 'react';
import { ROADMAP } from '../constants';
import { ShieldCheck, Target, Zap, TrendingUp } from 'lucide-react';

const InvestorSection: React.FC = () => {
  return (
    <section id="strategy" className="py-32 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div>
            <h2 className="text-sm mono text-blue-500 uppercase tracking-[0.3em] mb-4">Venture Strategy</h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">Architecting the Next Digital Frontier.</h3>
            
            <p className="text-xl text-gray-400 mb-12 leading-relaxed">
              Our vision extends beyond consulting. We are building a proprietary ecosystem of AI agents and revenue infrastructure tools designed for high-frequency commerce.
            </p>

            <div className="space-y-8">
              {[
                { icon: Target, title: 'Market Opportunity', text: 'Addressing the $500B+ enterprise commerce automation gap with deterministic AI systems.' },
                { icon: Zap, title: 'Scalability Roadmap', text: 'Proprietary "System OS" framework transitioning into a licensing model by late 2025.' },
                { icon: ShieldCheck, title: 'Risk Mitigation', text: 'Diverse portfolio of 8-figure clients providing deep R&D funding for SaaS development.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="mt-1">
                    <item.icon className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-10 border border-white/10 rounded-sm relative">
            <div className="absolute top-0 right-0 p-4">
              <TrendingUp className="text-white/20" size={100} />
            </div>
            
            <h4 className="text-xl font-bold mb-10 tracking-tight flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-blue-500" />
              SYSTEM_EXPANSION_LOG
            </h4>

            <div className="space-y-12">
              {ROADMAP.map((item, i) => (
                <div key={i} className="relative pl-12 border-l border-white/10 last:border-0 pb-12 last:pb-0">
                  <div className="absolute left-[-9px] top-0 w-[17px] h-[17px] bg-[#050505] border-2 border-white flex items-center justify-center">
                    <div className={`w-1 h-1 ${item.status === 'Completed' ? 'bg-green-500' : item.status === 'In Progress' ? 'bg-blue-500' : 'bg-gray-600'}`} />
                  </div>
                  <div className="text-[10px] mono text-gray-500 uppercase tracking-widest mb-1">{item.year} — {item.status}</div>
                  <h5 className="text-lg font-bold mb-3">{item.title}</h5>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvestorSection;
