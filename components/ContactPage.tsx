
import React, { useState } from 'react';
import { 
  Send, 
  Loader2, 
  CheckCircle, 
  Linkedin, 
  Github, 
  Twitter, 
  Briefcase, 
  Send as Telegram, 
  Phone,
  ChevronRight,
  MessageSquare
} from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const triggerFallback = () => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const subject = encodeURIComponent(`Strategic Audit Request - ${formData.name}`);
    const body = encodeURIComponent(`Inquiry from: ${formData.name}\nEmail: ${formData.email}\n\nProject Brief:\n${formData.message}`);
    
    if (isMobile) {
      window.location.href = `mailto:contact.officialolastech@gmail.com?subject=${subject}&body=${body}`;
    } else {
      window.open(`https://mail.google.com/mail/?view=cm&to=contact.officialolastech@gmail.com&su=${subject}&body=${body}`, '_blank');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/send-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        triggerFallback();
      }
    } catch (error) {
      console.error("Communication Node Timeout", error);
      setStatus('error');
      triggerFallback();
    }
  };

  const socialLinks = [
    { icon: Phone, label: 'WhatsApp', href: SOCIAL_LINKS.whatsapp, color: 'hover:text-green-500' },
    { icon: Linkedin, label: 'LinkedIn', href: SOCIAL_LINKS.linkedin, color: 'hover:text-blue-600' },
    { icon: Github, label: 'GitHub', href: SOCIAL_LINKS.github, color: 'hover:text-white' },
    { icon: Twitter, label: 'Twitter', href: SOCIAL_LINKS.twitter, color: 'hover:text-blue-400' },
    { icon: Briefcase, label: 'Upwork', href: SOCIAL_LINKS.upwork, color: 'hover:text-green-400' },
    { icon: Telegram, label: 'Telegram', href: SOCIAL_LINKS.telegram, color: 'hover:text-blue-500' },
    { icon: MessageSquare, label: 'Discord', href: SOCIAL_LINKS.discord, color: 'hover:text-[#5865F2]' },
  ];

  return (
    <section className="view-transition py-24 md:py-40 min-h-screen bg-[#0c0d0e] text-white relative flex flex-col justify-center overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 md:gap-24 items-center w-full">
        <div className="space-y-12 md:space-y-16">
          <div>
            <h2 className="text-[10px] md:text-[11px] mono text-blue-500 uppercase tracking-[0.4em] mb-6 font-black">Contact Protocol</h2>
            <h3 className="text-5xl sm:text-7xl lg:text-9xl font-black tracking-tighter mb-8 md:mb-10 leading-[0.85] italic uppercase">
              Scale <br /><span className="text-gray-600">Now.</span>
            </h3>
            <p className="text-lg md:text-2xl text-gray-400 leading-relaxed font-light">
              Don't leave your revenue to chance. Secure the infrastructure required for the top 1% of eCommerce performance.
            </p>
          </div>

          <div className="space-y-8 md:space-y-10">
            <div className="flex flex-col gap-3 md:gap-4">
               <div className="text-[9px] md:text-[10px] mono text-gray-500 uppercase tracking-widest font-black">Direct Access</div>
               <a href={SOCIAL_LINKS.email} className="text-xl sm:text-2xl md:text-3xl font-black text-white hover:text-blue-500 transition-colors tracking-tight break-all">
                 contact.officialolastech@gmail.com
               </a>
            </div>

            <div className="flex flex-wrap gap-3 md:gap-4">
              {socialLinks.map((social) => (
                <a 
                  key={social.label}
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`w-12 h-12 md:w-14 md:h-14 bg-white/5 border border-white/10 rounded-sm flex items-center justify-center transition-all ${social.color} hover:bg-white/10 hover:scale-110 shadow-xl`}
                  title={social.label}
                >
                  <social.icon size={20} className="md:size-[24px]" />
                </a>
              ))}
            </div>
            
            <a 
              href={SOCIAL_LINKS.calendly}
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 md:gap-5 bg-white text-black px-8 md:px-12 py-5 md:py-6 rounded-sm hover:bg-blue-600 hover:text-white transition-all font-black uppercase tracking-[0.2em] shadow-2xl text-base md:text-lg group w-full sm:w-auto justify-center"
            >
              BOOK STRATEGIC AUDIT
              <ChevronRight className="group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>

        <div className="bg-[#0a0a0a] border border-white/10 p-8 md:p-12 shadow-[0_30px_100px_rgba(0,0,0,0.8)] rounded-sm relative mt-12 lg:mt-0">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-white to-blue-600" />
          
          {status === 'success' ? (
            <div className="text-center py-16 md:py-24 animate-in zoom-in-95 duration-700">
              <div className="w-16 h-16 md:w-24 md:h-24 bg-green-500/20 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-8 md:mb-10 shadow-[0_0_50px_rgba(34,197,94,0.3)]">
                <CheckCircle size={32} className="text-green-500 md:size-[48px]" />
              </div>
              <h4 className="text-3xl md:text-4xl font-black mb-4 md:mb-6 uppercase italic tracking-tighter">Transmission Received</h4>
              <p className="text-gray-400 text-base md:text-lg">The Strategic Architect has been notified. Check your inbox for response protocol.</p>
              <button 
                onClick={() => setStatus('idle')}
                className="mt-10 md:mt-12 text-blue-500 font-black border-b-2 border-blue-500 hover:text-white hover:border-white transition-all uppercase tracking-[0.3em] text-[10px] md:text-xs"
              >
                Send Another Brief
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 md:space-y-10">
              <div className="space-y-6 md:space-y-8">
                <div className="group">
                  <label className="text-[9px] md:text-[10px] mono uppercase tracking-widest font-black text-gray-500 mb-2 md:mb-3 block group-focus-within:text-blue-500 transition-colors">Identity (Name)</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 focus:border-blue-500 outline-none p-4 md:p-5 text-base md:text-lg transition-all text-white rounded-sm placeholder:text-gray-700 font-bold"
                    placeholder="John Doe"
                  />
                </div>
                <div className="group">
                  <label className="text-[9px] md:text-[10px] mono uppercase tracking-widest font-black text-gray-500 mb-2 md:mb-3 block group-focus-within:text-blue-500 transition-colors">Direct Comms (Email)</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 focus:border-blue-500 outline-none p-4 md:p-5 text-base md:text-lg transition-all text-white rounded-sm placeholder:text-gray-700 font-bold"
                    placeholder="john@revenue-scale.com"
                  />
                </div>
                <div className="group">
                  <label className="text-[9px] md:text-[10px] mono uppercase tracking-widest font-black text-gray-500 mb-2 md:mb-3 block group-focus-within:text-blue-500 transition-colors">Objective (Project Summary)</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 focus:border-blue-500 outline-none p-4 md:p-5 text-base md:text-lg transition-all text-white rounded-sm placeholder:text-gray-700 font-bold resize-none"
                    placeholder="Describe your current bottleneck..."
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-blue-600 text-white font-black py-6 md:py-8 text-lg md:text-xl flex items-center justify-center gap-4 hover:bg-white hover:text-black transition-all shadow-2xl group active:scale-95"
              >
                {status === 'loading' ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>
                    INITIATE CONTACT
                    <Send size={20} className="md:size-[24px] group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                  </>
                )}
              </button>
              {status === 'error' && <p className="text-red-500 text-[9px] md:text-[10px] text-center font-black uppercase tracking-widest mt-4">Protocol error. Triggering fallback comms node...</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
