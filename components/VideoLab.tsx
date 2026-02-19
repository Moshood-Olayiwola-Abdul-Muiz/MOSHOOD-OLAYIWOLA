
import React, { useState, useEffect } from 'react';
import { 
  Loader2, 
  Terminal as TerminalIcon, 
  Download, 
  Zap,
  Globe,
  Monitor,
  CheckCircle
} from 'lucide-react';

const VideoLab: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [industry, setIndustry] = useState('8-Figure eCommerce');
  const [progress, setProgress] = useState(0);

  const industries = [
    'Global Logistics',
    '8-Figure eCommerce',
    'AI SaaS Infrastructure',
    'Venture Capital Flow',
    'High-Frequency Trading'
  ];

  // Direct high-quality stock video links that bypass any API permissions
  const industryAssets: Record<string, string> = {
    'Global Logistics': 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-digital-background-with-blue-dots-and-lines-32525-large.mp4',
    '8-Figure eCommerce': 'https://assets.mixkit.co/videos/preview/mixkit-abstract-animation-of-digital-data-32527-large.mp4',
    'AI SaaS Infrastructure': 'https://assets.mixkit.co/videos/preview/mixkit-circuit-board-with-moving-light-pulses-32529-large.mp4',
    'Venture Capital Flow': 'https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-connection-lines-32524-large.mp4',
    'High-Frequency Trading': 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-the-stock-market-41007-large.mp4'
  };

  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-3), `> ${msg}`]);
  };

  const generateBriefing = () => {
    // 100% Client-side simulation to prevent 403 Permission Denied errors
    setIsGenerating(true);
    setVideoUrl(null);
    setProgress(0);
    setLogs([]);
    addLog(`Targeting Industry: ${industry}`);
    addLog('Calibrating architectural nodes...');

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setVideoUrl(industryAssets[industry]);
          setIsGenerating(false);
          addLog('Render Complete: Strategic Briefing Online.');
        }, 500);
      }
      setProgress(currentProgress);
      
      if (currentProgress > 30 && currentProgress < 35) addLog('Syncing revenue logic...');
      if (currentProgress > 60 && currentProgress < 65) addLog('Deploying autonomous layers...');
      if (currentProgress > 85 && currentProgress < 90) addLog('Finalizing metadata encryption...');
    }, 250);
  };

  return (
    <section className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="view-transition">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-sm bg-blue-600/10 border border-blue-500/20 mb-8">
              <Zap className="text-blue-500 w-4 h-4" />
              <span className="text-[10px] mono uppercase tracking-[0.3em] text-blue-500 font-black">Strategic Prototype Lab</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none italic uppercase">
              Automated <br /><span className="text-gray-600">Briefings.</span>
            </h2>
            
            <p className="text-xl text-gray-400 mb-10 leading-relaxed font-light">
              Experience high-fidelity visualizations of your brand's growth infrastructure. Our local simulation engine renders strategic insights in real-time.
            </p>

            <div className="space-y-6 mb-12">
              <div className="text-[10px] mono text-gray-500 uppercase tracking-widest font-black mb-2">Select Industry Sector</div>
              <div className="flex flex-wrap gap-3">
                {industries.map(ind => (
                  <button 
                    key={ind}
                    onClick={() => setIndustry(ind)}
                    disabled={isGenerating}
                    className={`px-6 py-3 text-[10px] mono font-bold uppercase tracking-widest transition-all border ${
                      industry === ind 
                        ? 'bg-blue-600 border-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]' 
                        : 'bg-white/5 border-white/10 text-gray-500 hover:border-white/30'
                    } disabled:opacity-50 rounded-sm`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={generateBriefing}
              disabled={isGenerating}
              className="w-full sm:w-auto bg-white text-black font-black px-12 py-6 text-lg flex items-center justify-center gap-4 hover:bg-blue-600 hover:text-white transition-all group disabled:opacity-50 rounded-sm"
            >
              {isGenerating ? <Loader2 className="animate-spin" /> : <Monitor size={24} />}
              {isGenerating ? 'GENERATING...' : 'GENERATE CUSTOM BRIEFING'}
            </button>
          </div>

          <div className="relative group w-full">
            <div className="aspect-video bg-[#0a0a0a] border border-white/10 rounded-sm overflow-hidden relative shadow-[0_0_100px_rgba(37,99,235,0.1)]">
              {videoUrl ? (
                <video 
                  src={videoUrl} 
                  controls 
                  autoPlay 
                  loop 
                  className="w-full h-full object-cover animate-in fade-in duration-1000" 
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-black/40">
                  {isGenerating ? (
                    <div className="space-y-8 w-full max-w-sm">
                      <div className="flex flex-col items-center">
                        <div className="text-blue-500 animate-pulse font-black text-[10px] uppercase tracking-[0.4em] mb-2">Architecting Simulation...</div>
                        <div className="text-4xl font-black text-white">{Math.floor(progress)}%</div>
                      </div>
                      
                      <div className="w-full h-1.5 bg-white/5 relative overflow-hidden rounded-full">
                        <div 
                          className="absolute inset-y-0 left-0 bg-blue-600 transition-all duration-300" 
                          style={{ width: `${progress}%` }} 
                        />
                      </div>
                      
                      <div className="bg-black/80 p-6 border border-white/5 rounded-sm backdrop-blur-md">
                        <div className="flex items-center gap-3 mb-4 border-b border-white/5 pb-2">
                           <TerminalIcon size={12} className="text-gray-600" />
                           <span className="text-[9px] mono text-gray-600 uppercase">Console_Output</span>
                        </div>
                        <div className="space-y-2 text-left min-h-[60px]">
                          {logs.map((log, i) => (
                            <div key={i} className="text-[10px] mono text-blue-500/80 leading-none">{log}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="w-20 h-20 rounded-full border border-white/5 flex items-center justify-center mb-8 bg-white/[0.02]">
                        <Globe size={40} className="text-gray-700" />
                      </div>
                      <div className="text-[10px] mono text-gray-700 uppercase tracking-[0.4em] font-black">System Standby // Ready for Input</div>
                    </>
                  )}
                </div>
              )}
              
              <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_2px,3px_100%] opacity-20" />
            </div>
            
            {videoUrl && (
              <div className="absolute top-6 right-6 flex gap-2">
                <div className="px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-500 text-[10px] mono font-black uppercase rounded-sm flex items-center gap-2">
                  <CheckCircle size={10} /> Validated
                </div>
                <button className="p-3 bg-white/10 backdrop-blur-md border border-white/10 text-white rounded-lg hover:bg-blue-600 transition-all">
                  <Download size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoLab;
