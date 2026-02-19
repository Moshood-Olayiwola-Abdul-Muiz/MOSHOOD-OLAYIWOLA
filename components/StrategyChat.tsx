
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, X } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { Message } from '../types';

const StrategyChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Nice to see you! I am the Strategic Systems Advisor for OlasTech. Are you looking to scale your revenue today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    const newMessages: Message[] = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      const aiResponse = await getGeminiResponse(userMsg, history);
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I had a brief connection hiccup. What were we discussing regarding your growth?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`fixed bottom-8 right-8 z-[200] transition-all duration-700 ease-in-out ${isExpanded ? 'w-[calc(100vw-40px)] md:w-[420px] h-[580px]' : 'w-16 h-16'}`}>
      {!isExpanded ? (
        <button 
          onClick={() => setIsExpanded(true)}
          className="w-full h-full bg-blue-600 text-white flex items-center justify-center rounded-full hover:scale-110 transition-all shadow-[0_0_40px_rgba(37,99,235,0.4)] overflow-hidden relative"
        >
          <Bot size={32} />
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-700 to-blue-400 opacity-50" />
        </button>
      ) : (
        <div className="w-full h-full bg-[#080808] border border-white/10 rounded-2xl overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-500">
          <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#0a0a0a]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <Bot size={20} />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] leading-none mb-1">Strategic Advisor</div>
                <div className="text-[9px] text-green-500 mono flex items-center gap-1 font-bold uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Online
                </div>
              </div>
            </div>
            <button onClick={() => setIsExpanded(false)} className="text-gray-500 hover:text-white transition-all">
              <X size={20} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 bg-black/40 scrollbar-hide">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}>
                <div className={`max-w-[85%] p-4 rounded-xl text-[13px] leading-relaxed shadow-sm ${
                  m.role === 'user' 
                    ? 'bg-blue-600 text-white font-bold' 
                    : 'bg-white/5 text-gray-200 border border-white/10'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center gap-1">
                  <div className="flex space-x-2 items-center h-6 px-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-white/5 bg-[#0a0a0a]">
            <form onSubmit={handleSend} className="relative flex items-center">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-xs focus:outline-none focus:border-blue-500 transition-all text-white placeholder:text-gray-600"
              />
              <button 
                type="submit"
                disabled={isLoading}
                className="absolute right-2 text-blue-500 hover:text-white p-2 transition-all disabled:opacity-30"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .animate-bounce {
          animation: bounce 0.6s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default StrategyChat;
