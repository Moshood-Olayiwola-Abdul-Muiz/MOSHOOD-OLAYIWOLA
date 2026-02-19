
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Terminal, 
  Home, 
  Calendar,
  Layers,
  Star,
  Activity,
  Phone,
  Mail,
  Github,
  Linkedin
} from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

interface NavbarProps {
  currentView: string;
  setView: (view: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'services', label: 'Services', icon: Layers },
    { id: 'testimonial', label: 'Testimonial', icon: Star },
    { id: 'why-choose-me', label: 'Why You Should Choose Me', icon: Activity },
    { id: 'contact', label: 'Contact Us', icon: Phone },
  ];

  const handleNavClick = (id: string) => {
    if (id === 'book-call') {
      window.open(SOCIAL_LINKS.calendly, '_blank');
      return;
    }
    setView(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  const SidebarContent = ({ isMobile = false }) => (
    <div className={`flex flex-col h-full bg-[#080808] w-full ${!isMobile ? 'border-r border-white/5' : ''}`}>
      {/* Sidebar Header */}
      <div className={`p-8 ${isMobile ? 'pb-4' : 'pb-8'} shrink-0`}>
        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => handleNavClick('home')}>
          <div className="w-12 h-12 bg-blue-600 flex items-center justify-center rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-transform group-hover:scale-105">
            <Terminal className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold tracking-tighter text-xl block leading-none text-white uppercase italic">OLASTECH<span className="text-blue-500">.</span></span>
            <span className="text-[10px] mono text-blue-500/80 uppercase tracking-[0.2em] block font-black mt-1">Systems Admin</span>
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <nav className={`flex-1 px-4 ${isMobile ? 'py-2' : 'py-4'} space-y-2 overflow-y-auto scrollbar-hide flex flex-col`}>
        {!isMobile && (
          <div className="px-4 mb-4">
            <span className="text-[10px] mono text-gray-600 uppercase tracking-[0.4em] font-black">Main Console</span>
          </div>
        )}
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = currentView === link.id;
          return (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl transition-all group relative shrink-0 ${
                isActive 
                  ? 'bg-blue-600/10 text-white border border-blue-500/20' 
                  : 'text-gray-500 hover:bg-white/[0.03] hover:text-white border border-transparent'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-blue-500' : 'group-hover:text-blue-500 transition-colors'} />
              <span className={`text-[12px] font-bold tracking-tight uppercase transition-colors ${isActive ? 'text-white' : 'text-gray-500'}`}>{link.label}</span>
              {isActive && (
                <div className="absolute left-0 w-1 h-5 bg-blue-600 rounded-r-full" />
              )}
            </button>
          );
        })}
        {/* Extra spacer for mobile to prevent clipping under footer */}
        {isMobile && <div className="h-20 shrink-0" />}
      </nav>

      {/* Sidebar Footer */}
      <div className={`p-6 border-t border-white/5 space-y-4 shrink-0 bg-[#080808] ${isMobile ? 'pb-10' : ''}`}>
        <button
          onClick={() => handleNavClick('book-call')}
          className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl text-black bg-white hover:bg-blue-600 hover:text-white transition-all font-extrabold uppercase tracking-[0.2em] text-[10px] shadow-2xl"
        >
          <Calendar size={16} />
          BOOK AUDIT
        </button>

        <div className="grid grid-cols-4 gap-2 px-2">
          {[
            { icon: Linkedin, href: SOCIAL_LINKS.linkedin },
            { icon: Github, href: SOCIAL_LINKS.github },
            { icon: Mail, href: SOCIAL_LINKS.email },
            { icon: Phone, href: SOCIAL_LINKS.whatsapp }
          ].map((social, i) => (
            <a 
              key={i}
              href={social.href} 
              target="_blank"
              className="p-2.5 bg-white/[0.03] border border-white/10 rounded-lg hover:bg-white/[0.08] hover:text-blue-500 transition-all flex items-center justify-center text-gray-600"
            >
              <social.icon size={14} />
            </a>
          ))}
        </div>
        
        <div className="text-center pt-1">
           <span className="text-[8px] mono text-gray-700 uppercase tracking-[0.3em] font-black">Architecture Protocol v3.1</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block fixed top-0 left-0 bottom-0 w-[var(--sidebar-width)] z-[100]">
        <SidebarContent />
      </aside>

      <div className="lg:hidden fixed top-0 left-0 right-0 h-20 bg-black/95 backdrop-blur-xl border-b border-white/10 z-[90] flex items-center justify-between px-6">
        <div className="flex items-center gap-3" onClick={() => handleNavClick('home')}>
          <div className="w-10 h-10 bg-blue-600 flex items-center justify-center rounded-lg shadow-lg">
            <Terminal size={20} className="text-white" />
          </div>
          <span className="font-black text-xl text-white uppercase italic tracking-tighter leading-none">OlasTech<span className="text-blue-500">.</span></span>
        </div>
        
        <button 
          className="p-3 bg-white/10 text-white rounded-xl border border-white/10 active:scale-95 transition-transform"
          onClick={() => setIsOpen(true)}
        >
          <Menu size={24} />
        </button>
      </div>

      <div className={`lg:hidden fixed inset-0 z-[150] transition-all duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div 
          className="absolute inset-0 bg-black/98 backdrop-blur-2xl"
          onClick={() => setIsOpen(false)}
        />
        <div className={`absolute top-0 right-0 bottom-0 w-full max-w-[300px] shadow-2xl transition-transform duration-400 ease-out bg-[#080808] flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex-1 overflow-hidden relative">
            <SidebarContent isMobile={true} />
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 p-3 bg-white/5 text-white rounded-xl hover:bg-white/10 transition-all z-[160]"
          >
            <X size={20} />
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
