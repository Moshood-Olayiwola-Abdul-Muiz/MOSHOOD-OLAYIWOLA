
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoCloud from './components/LogoCloud';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import InvestorSection from './components/InvestorSection';
import StrategyChat from './components/StrategyChat';
import ContactPage from './components/ContactPage';
import WhatsAppButton from './components/WhatsAppButton';
import Testimonials from './components/Testimonials';
import WhyChooseMe from './components/WhyChooseMe';
import VideoLab from './components/VideoLab';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import { SOCIAL_LINKS } from './constants';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  MessageCircle, 
  Mail, 
  Briefcase, 
  Send as Telegram,
  ExternalLink,
  ChevronUp,
  MessageSquare,
  Hash
} from 'lucide-react';

const LoadingScreen: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const allLogs = ["Handshake initialized", "Systems architecture decrypted", "Protocol 3.1 engaged", "STRATEGY_OS ACTIVE"];

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      if (current < allLogs.length) {
        setLogs(prev => [...prev, allLogs[current]]);
        current++;
      } else {
        clearInterval(interval);
      }
    }, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center font-mono">
      <div className="w-full max-w-xs space-y-2 text-[10px] uppercase tracking-[0.3em] text-gray-600 font-bold">
        {logs.map((log, i) => (
          <div key={i} className="flex gap-2 animate-in slide-in-from-bottom-2 duration-500">
            <span className="text-blue-500 font-black">[OK]</span> {log}
          </div>
        ))}
      </div>
      <div className="mt-8 w-48 h-[1px] bg-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-500 animate-[loading_1.5s_infinite]" />
      </div>
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="view-transition space-y-20 md:space-y-32 bg-[#050505]">
            <Hero setView={setCurrentView} />
            <LogoCloud />
            <Services />
            <VideoLab />
            <CaseStudies />
            <WhyChooseMe />
          </div>
        );
      case 'services':
        return <div className="view-transition bg-[#080a12]"><Services /></div>;
      case 'testimonial':
        return <div className="view-transition bg-[#0a0a0a]"><Testimonials /></div>;
      case 'why-choose-me':
        return <div className="view-transition bg-[#080c10]"><WhyChooseMe /></div>;
      case 'contact':
        return <div className="view-transition bg-[#0c0d0e]"><ContactPage /></div>;
      case 'privacy':
        return <div className="view-transition bg-[#050505]"><PrivacyPolicy /></div>;
      case 'terms':
        return <div className="view-transition bg-[#050505]"><TermsOfService /></div>;
      default:
        return <div className="view-transition bg-[#050505]"><Hero setView={setCurrentView} /></div>;
    }
  };

  if (loading) return <LoadingScreen />;

  const footerSocials = [
    { icon: MessageCircle, href: SOCIAL_LINKS.whatsapp, label: 'WhatsApp', color: 'hover:text-green-500' },
    { icon: Mail, href: SOCIAL_LINKS.email, label: 'Email', color: 'hover:text-blue-400' },
    { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn', color: 'hover:text-blue-600' },
    { icon: Twitter, href: SOCIAL_LINKS.twitter, label: 'Twitter', color: 'hover:text-blue-400' },
    { icon: Briefcase, href: SOCIAL_LINKS.upwork, label: 'Upwork', color: 'hover:text-green-400' },
    { icon: Telegram, href: SOCIAL_LINKS.telegram, label: 'Telegram', color: 'hover:text-blue-500' },
    { icon: MessageSquare, href: SOCIAL_LINKS.discord, label: 'Discord', color: 'hover:text-[#5865F2]' },
    { icon: Github, href: SOCIAL_LINKS.github, label: 'GitHub', color: 'hover:text-white' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col selection:bg-blue-600 selection:text-white">
      <Navbar currentView={currentView} setView={setCurrentView} />
      
      <div className="dashboard-main flex-grow overflow-x-hidden">
        <main className="relative z-10 pt-20 lg:pt-0 w-full">
          <div className="max-w-[1400px] mx-auto content-padding">
            {renderView()}
          </div>
        </main>

        <footer className="bg-black border-t border-white/5 py-16 md:py-24 relative z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
          
          <div className="max-w-[1200px] mx-auto px-6 md:px-10">
            <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-16 mb-16 md:mb-24">
              <div className="text-center lg:text-left">
                <div className="text-3xl md:text-4xl font-black italic tracking-tighter uppercase mb-6 leading-none">OLASTECH<span className="text-blue-500">.</span></div>
                <p className="text-gray-500 text-sm max-w-xs leading-relaxed font-medium mx-auto lg:mx-0">
                  Architecting high-frequency digital commerce dominance through strategic AI and autonomous infrastructure.
                </p>
              </div>
              
              <div className="flex flex-col items-center lg:items-end gap-6 md:gap-10">
                <div className="text-[10px] mono text-gray-600 uppercase tracking-[0.4em] font-black">Operational Comms Node</div>
                <div className="flex flex-wrap justify-center gap-4">
                  {footerSocials.map((social, i) => (
                    <a 
                      key={i}
                      href={social.href} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={`w-10 h-10 md:w-12 md:h-12 bg-white/5 border border-white/10 flex items-center justify-center transition-all ${social.color} hover:bg-white/10 hover:-translate-y-1 shadow-lg rounded-xl group`}
                      title={social.label}
                    >
                      <social.icon size={18} className="group-hover:drop-shadow-[0_0_8px_currentColor] md:size-[20px]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-12 md:pt-16 gap-8">
              <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
                <p className="text-gray-500 mono text-[10px] uppercase tracking-[0.4em] font-black">
                  &copy; 2026 ABDULMUIZ OLAYIWOLA MOSHOOD
                </p>
                <span className="text-[8px] mono text-gray-700 uppercase tracking-[0.2em] font-bold">All Operational Rights Reserved // Protocol 3.1</span>
              </div>
              
              <div className="flex gap-6 md:gap-12 flex-wrap justify-center">
                 <button 
                  onClick={() => {
                    setCurrentView('privacy');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }} 
                  className="text-gray-600 hover:text-white transition-colors uppercase font-black text-[10px] md:text-[11px] tracking-widest"
                 >
                   Privacy Policy
                 </button>
                 <button 
                  onClick={() => {
                    setCurrentView('terms');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }} 
                  className="text-gray-600 hover:text-white transition-colors uppercase font-black text-[10px] md:text-[11px] tracking-widest"
                 >
                   Terms of Service
                 </button>
                 <a 
                  href={SOCIAL_LINKS.calendly} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-white transition-all uppercase font-black text-[10px] md:text-[11px] tracking-widest flex items-center gap-2 group"
                 >
                   Book Audit <ExternalLink size={12} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                 </a>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[200] flex flex-col gap-4 items-end">
        <WhatsAppButton />
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-10 h-10 md:w-12 md:h-12 bg-white/5 border border-white/10 text-gray-400 flex items-center justify-center rounded-xl hover:bg-white/10 hover:text-white transition-all shadow-xl"
        >
          <ChevronUp size={24} />
        </button>
      </div>

      <StrategyChat />
    </div>
  );
};

export default App;
