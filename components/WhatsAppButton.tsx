
import React, { useState } from 'react';
import { MessageCircle, Send, X, User } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      window.open(`https://wa.me/2348039472326?text=${encodeURIComponent(message)}`, '_blank');
      setMessage('');
      setIsOpen(false);
    }
  };

  return (
    <div className="fixed bottom-8 left-8 z-[200]">
      {isOpen && (
        <div className="absolute bottom-20 left-0 w-80 bg-white shadow-2xl overflow-hidden rounded-sm animate-in slide-in-from-bottom-5 duration-300 border border-gray-100">
          <div className="bg-[#075E54] p-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <User size={20} />
              </div>
              <div>
                <div className="text-sm font-bold">AbdulMuiz Olayiwola</div>
                <div className="text-[10px] opacity-70">Direct Communication Line</div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:opacity-60 transition-opacity">
              <X size={20} />
            </button>
          </div>
          
          <div className="p-4 bg-[#E5DDD5] min-h-[120px] flex flex-col gap-2 relative">
             <div className="absolute inset-0 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] opacity-10 pointer-events-none" />
             <div className="bg-white p-3 text-[12px] text-black shadow-sm rounded-r-lg rounded-bl-lg max-w-[85%] relative z-10 leading-relaxed font-medium">
               Hello! I'm the Strategic Architect. How can I help you grow your brand infrastructure today?
             </div>
          </div>

          <div className="p-3 bg-gray-50 flex gap-2 items-center border-t border-gray-100">
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Message AbdulMuiz..." 
              className="flex-1 text-xs outline-none p-3 border border-gray-200 focus:border-green-500 rounded-sm bg-white text-black"
            />
            <button 
              onClick={handleSend}
              className="bg-[#25D366] text-white p-3 rounded-full hover:scale-110 transition-transform shadow-md"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-[0_10px_40px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform group"
      >
        <MessageCircle size={32} />
      </button>
    </div>
  );
};

export default WhatsAppButton;
