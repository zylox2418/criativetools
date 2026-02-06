
import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, X, User, Bot, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: number;
}

const FeedbackChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('ctpro_chat_history');
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      // Default welcome message
      const welcome: Message = {
        id: 'welcome',
        text: 'Olá! Sou o assistente da CreativeTools Pro. Como posso ajudar com seu feedback ou dúvida hoje?',
        sender: 'bot',
        timestamp: Date.now(),
      };
      setMessages([welcome]);
      localStorage.setItem('ctpro_chat_history', JSON.stringify([welcome]));
    }
  }, []);

  // Save history whenever messages change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('ctpro_chat_history', JSON.stringify(messages));
    }
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          {
            role: 'user',
            parts: [{ text: `Aja como o assistente de feedback da CreativeTools Pro. O usuário disse: "${input}". Responda de forma curta, profissional e prestativa em português do Brasil.` }]
          }
        ],
        config: {
          systemInstruction: "Você é o assistente de feedback da CreativeTools Pro. Receba elogios, sugestões e reclamações. Seja sempre educado e agradeça pela contribuição.",
          temperature: 0.7,
        }
      });

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text || "Obrigado pelo seu feedback! Vamos analisar isso com carinho.",
        sender: 'bot',
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Erro no chat:", error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      {isOpen && (
        <div className="glass w-[350px] h-[500px] mb-4 rounded-3xl overflow-hidden shadow-2xl border-white/10 flex flex-col animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-blue-600 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-white animate-pulse" />
              <span className="font-bold text-white">Feedback Pro</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-grow overflow-y-auto p-4 space-y-4 no-scrollbar bg-black/20">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.sender === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-white/10 text-neutral-200 rounded-bl-none border border-white/5'
                }`}>
                  <div className="flex items-center gap-1.5 mb-1 opacity-50 text-[10px] font-bold uppercase tracking-wider">
                    {msg.sender === 'user' ? <User size={10} /> : <Bot size={10} />}
                    {msg.sender === 'user' ? 'Você' : 'Assistente'}
                  </div>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-3 rounded-2xl rounded-bl-none border border-white/5 flex gap-1">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white/5 border-t border-white/5">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Escreva seu feedback..."
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-blue-500 hover:text-blue-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 flex items-center gap-2 ${
          isOpen ? 'bg-white text-black' : 'bg-blue-600 text-white'
        }`}
      >
        <MessageSquare size={24} />
        {!isOpen && <span className="font-bold text-sm pr-2">Feedback</span>}
      </button>
    </div>
  );
};

export default FeedbackChat;
