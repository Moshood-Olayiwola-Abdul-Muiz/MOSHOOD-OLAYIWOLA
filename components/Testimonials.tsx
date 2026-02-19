
import React, { useState, useRef, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';
import { PlayCircle, Star, X, Activity, Globe, Volume2, Shield } from 'lucide-react';

const BriefingModal: React.FC<{ video: { id: string; url: string }; onClose: () => void }> = ({ video, onClose }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  const openInNewTab = () => {
    const rawUrl = video.url.replace('/preview', '/view');
    window.open(rawUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/98 backdrop-blur-3xl" onClick={onClose} />
      
      <div className="relative w-full max-w-5xl bg-black border border-white/10 shadow-[0_0_100px_rgba(37,99,235,0.2)] rounded-xl overflow-hidden flex flex-col scale-in-center">
        <div className="p-4 border-b border-white/10 bg-[#0a0a0a] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <div className="text-[9px] md:text-[10px] mono text-gray-400 uppercase tracking-[0.3em] font-black">
              Strategic Briefing // Node_ID: {video.id}
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-all">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 bg-black p-2 md:p-6 overflow-hidden relative min-h-[350px] md:min-h-[400px] flex items-center justify-center">
          {!isLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-black">
              <div className="w-10 h-10 md:w-12 md:h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
              <div className="text-[9px] md:text-[10px] mono text-blue-500 uppercase tracking-widest font-black">Establishing Audio Port...</div>
            </div>
          )}
          
          <div className="w-full h-full relative" style={{ minHeight: '350px' }}>
              <iframe 
                  ref={iframeRef}
                  src={video.url}
                  onLoad={() => setIsLoaded(true)}
                  allow="autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write; web-share"
                  title={`Briefing ${video.id}`}
                  className="w-full h-full border-0 absolute inset-0 transition-opacity duration-700"
                  style={{ opacity: isLoaded ? 1 : 0 }}
                  onError={openInNewTab}
                  allowFullScreen>
              </iframe>
          </div>
        </div>

        <div className="p-4 bg-[#0a0a0a] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <div className="flex gap-4 md:gap-8">
            <div>
              <div className="text-[8px] md:text-[9px] mono text-gray-600 uppercase mb-1">Status</div>
              <div className="text-[10px] md:text-xs font-bold text-green-500 uppercase tracking-widest">Live Feed</div>
            </div>
            <div>
              <div className="text-[8px] md:text-[9px] mono text-gray-600 uppercase mb-1">Stream</div>
              <div className="text-[10px] md:text-xs font-bold text-white uppercase tracking-widest">Direct Comms</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3 text-blue-500/20 mono text-[9px] uppercase tracking-[0.4em]">
            <Volume2 size={12} className="text-blue-500" />
            <Activity size={12} /> SYNC_VERIFIED_v3.1
          </div>
        </div>
      </div>
      <style>{`
        .scale-in-center {
          animation: scale-in-center 0.4s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
        }
        @keyframes scale-in-center {
          0% { transform: scale(0.95); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

const Testimonials: React.FC = () => {
  const [activeBriefing, setActiveBriefing] = useState<null | { id: string; url: string }>(null);

  return (
    <section id="testimonial" className="py-12 md:py-20 bg-[#0a0a0a] w-full min-h-screen flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row items-end justify-between gap-8 md:gap-12 px-6">
          <div className="max-w-4xl">
            <h2 className="text-[10px] md:text-[11px] mono text-blue-500 uppercase tracking-[0.5em] mb-6 md:mb-8 font-black">Market Validation</h2>
            <h3 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.85] mb-8 md:mb-10 uppercase italic">Social <br /><span className="text-gray-600">Proof.</span></h3>
            <p className="text-lg md:text-2xl text-gray-400 leading-relaxed font-light">
              High-fidelity intelligence from founders who have achieved architectural dominance in their markets.
            </p>
          </div>
          <div className="hidden lg:flex p-6 bg-blue-600/5 border border-blue-600/10 rounded-2xl items-center gap-4 shadow-xl mb-4">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
             <div>
               <div className="text-[10px] mono text-gray-500 uppercase tracking-widest font-black mb-1">Integrity</div>
               <div className="text-sm font-black uppercase text-white tracking-widest">Verified Systems</div>
             </div>
          </div>
        </div>

        {/* Video Cards with REAL Preview */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 mb-16 md:mb-24 px-6 max-w-5xl mx-auto">
          {TESTIMONIALS.videos.map((video, idx) => (
            <div 
              key={video.id} 
              onClick={() => setActiveBriefing(video)}
              className="dashboard-card group cursor-pointer relative overflow-hidden flex flex-col hover:border-blue-500/40 transition-all duration-500 bg-black border border-white/5 p-4 md:p-6"
            >
              <div className="aspect-video relative bg-black rounded-xl overflow-hidden mb-6 md:mb-8 border border-white/5">
                <iframe 
                  src={video.url}
                  className="w-full h-full border-0 pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity"
                  title={`Preview ${video.id}`}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-white/5 backdrop-blur-md rounded-full border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-500 shadow-xl">
                    <PlayCircle size={24} className="text-white ml-0.5 md:size-[32px]" />
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 md:gap-6">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 border border-white/10 flex items-center justify-center rounded-xl">
                    <Globe size={18} className="text-blue-500 md:size-[20px]" />
                  </div>
                  <div>
                    <span className="text-[8px] md:text-[10px] mono text-gray-500 uppercase tracking-[0.3em] font-black block mb-0.5">Briefing Node</span>
                    <span className="text-sm md:text-base font-black text-white uppercase tracking-widest leading-none">Validation 0{idx + 1}</span>
                  </div>
                </div>
                <div className="flex gap-1 p-2 bg-white/[0.02] rounded-lg border border-white/5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} className="fill-blue-500 text-blue-500 md:size-[12px]" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10 max-w-6xl mx-auto px-6">
          {TESTIMONIALS.written.map((t, i) => (
            <div key={i} className="dashboard-card relative group border-l-4 border-l-blue-600 bg-black/50 p-6 md:p-10">
              <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white shadow-xl flex items-center justify-center font-black text-black text-lg md:text-xl rounded-xl">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-lg md:text-xl font-black text-white uppercase italic tracking-tighter mb-0.5">{t.name}</div>
                  <div className="text-[8px] md:text-[9px] mono text-blue-500 uppercase tracking-[0.3em] font-black">{t.role}</div>
                </div>
              </div>
              
              <p className="text-gray-300 text-base md:text-lg italic leading-relaxed font-medium mb-8 md:mb-10">
                "{t.content}"
              </p>
              
              <div className="pt-6 md:pt-8 border-t border-white/5 flex items-center justify-between">
                <div className="flex gap-1">
                   {[...Array(5)].map((_, i) => <Star key={i} size={12} className="fill-blue-500 text-blue-500 md:size-[14px]" />)}
                </div>
                <div className="flex items-center gap-2 text-[8px] md:text-[9px] mono text-gray-600 uppercase tracking-widest font-bold">
                   <Shield size={10} className="text-blue-500 md:size-[12px]" /> Verified Briefing
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeBriefing && (
        <BriefingModal 
          video={activeBriefing} 
          onClose={() => setActiveBriefing(null)} 
        />
      )}
    </section>
  );
};

export default Testimonials;
