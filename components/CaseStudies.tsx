
import React from 'react';
import { CASE_STUDIES } from '../constants';
import { ExternalLink, TrendingUp } from 'lucide-react';

const CaseStudies: React.FC = () => {
  return (
    <section id="proof" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
          <h2 className="text-sm mono text-gray-500 uppercase tracking-[0.3em] mb-4">Empirical Proof</h2>
          <h3 className="text-4xl md:text-6xl font-bold tracking-tight">Systems That Scale Revenue.</h3>
        </div>

        <div className="space-y-12">
          {CASE_STUDIES.map((cs, idx) => (
            <div key={cs.id} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
              <div className="flex-1 w-full">
                <div className="relative group overflow-hidden rounded-sm border border-white/10">
                  <img 
                    src={`https://picsum.photos/seed/${cs.id}/1200/800`} 
                    alt={cs.title}
                    className="w-full aspect-video object-cover opacity-60 group-hover:scale-105 group-hover:opacity-80 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                  <div className="absolute bottom-10 left-10">
                    <div className="text-xs mono text-white/50 mb-2 uppercase tracking-widest">{cs.client}</div>
                    <div className="text-3xl font-bold">{cs.title}</div>
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-8">
                <div className="flex flex-wrap gap-2">
                  {cs.tags.map(tag => (
                    <span key={tag} className="text-[10px] mono px-2 py-1 bg-white/5 border border-white/10 text-gray-400 uppercase tracking-widest">{tag}</span>
                  ))}
                </div>
                
                <p className="text-xl text-gray-300 leading-relaxed">
                  {cs.description}
                </p>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  {cs.metrics.map(metric => (
                    <div key={metric.label}>
                      <div className="text-2xl font-bold text-white mb-1">{metric.value}</div>
                      <div className="text-xs text-blue-500 font-bold mb-1 flex items-center gap-1">
                        <TrendingUp size={12} />
                        {metric.delta}
                      </div>
                      <div className="text-[10px] mono text-gray-500 uppercase tracking-tighter">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-blue-500 transition-colors">
                  VIEW FULL ARCHITECTURE BREAKDOWN
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
