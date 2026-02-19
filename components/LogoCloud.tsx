
import React from 'react';
import { BRANDS } from '../constants';

const LogoCloud: React.FC = () => {
  return (
    <div className="py-20 bg-black border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <span className="text-[10px] mono uppercase tracking-[0.5em] text-gray-600 font-bold block text-center">Engineered for Major Platforms</span>
      </div>
      <div className="relative flex overflow-x-hidden">
        {/* logo-track implementation with CSS keyframe scroll */}
        <div className="logo-track py-4 flex items-center gap-16 md:gap-32 whitespace-nowrap">
          {[...BRANDS, ...BRANDS, ...BRANDS].map((brand, i) => (
            <span key={i} className="text-3xl md:text-5xl font-black text-white/20 hover:text-white transition-all cursor-default tracking-tighter uppercase italic">
              {brand}
            </span>
          ))}
        </div>

        <style>{`
          .logo-track {
            display: flex;
            width: fit-content;
            animation: scroll 40s linear infinite;
          }
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-33.333%); }
          }
          .logo-track:hover {
            animation-play-state: paused;
          }
        `}</style>
      </div>
    </div>
  );
};

export default LogoCloud;
