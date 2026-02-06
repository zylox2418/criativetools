
import React from 'react';
import { 
  MessageCircle, 
  Globe, 
  AlertTriangle, 
  Wifi, 
  Code, 
  Paintbrush, 
  ShoppingBag, 
  Sparkles, 
  Terminal, 
  Cpu, 
  Palette, 
  PenTool, 
  BookOpen, 
  ShieldCheck, 
  Star,
  Store,
  ArrowUpRight
} from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-neutral-800 pt-20 pb-12 px-4 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div className="space-y-4">
            <h4 className="text-xl font-bold flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-sm">CP</span>
              CreativeTools Pro
            </h4>
            <p className="text-neutral-500 max-w-xs">
              Recursos de elite para quem não aceita o básico. Qualidade profissional para resultados extraordinários.
            </p>
          </div>

          <div className="space-y-4">
            <h5 className="font-bold text-neutral-300">Informações de Download</h5>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm text-neutral-400">
                <AlertTriangle size={18} className="text-amber-500 flex-shrink-0" />
                <p>Os arquivos são robustos (6GB a 15GB). Certifique-se de ter espaço disponível em seu disco.</p>
              </div>
              <div className="flex items-start gap-3 text-sm text-neutral-400">
                <Wifi size={18} className="text-blue-500 flex-shrink-0" />
                <p>Recomendamos uma conexão estável e veloz para garantir a integridade dos downloads.</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h5 className="font-bold text-neutral-300">Suporte & Contato</h5>
            <div className="flex flex-col gap-3">
              <a 
                href="https://wa.me/5561981671686" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors group"
              >
                <MessageCircle size={18} className="group-hover:text-green-500 transition-colors" />
                <span>(61) 98167-1686 (WhatsApp)</span>
              </a>
              <div className="flex items-center gap-2 text-neutral-400">
                <Globe size={18} />
                <span>Atendimento 24/7</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-neutral-900 flex flex-col items-center justify-center gap-10">
          
          <div className="flex items-center gap-8 md:gap-12 flex-wrap justify-center w-full">
            {/* Design Credit - Thaly Silva */}
            <a 
              href="https://www.instagram.com/thalysilv4/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-5 group relative p-6 rounded-3xl border border-white/5 hover:border-purple-500/40 transition-all duration-700 overflow-hidden min-w-[280px]"
            >
              <div className="design-art-bg group-hover:opacity-60 transition-opacity">
                <div className="ink-bloom -top-4 -left-10" style={{ animationDelay: '0s' }}></div>
                <div className="ink-bloom -bottom-10 -right-10" style={{ animationDelay: '-5s' }}></div>
                <div className="sketch-element w-20 h-20 top-4 right-4 rounded-[40%_60%_70%_30%]" style={{ transform: 'rotate(15deg)', animationDelay: '-1s' }}></div>
                <div className="sketch-element w-32 h-1 top-1/2 -left-10" style={{ transform: 'rotate(-5deg)', animationDelay: '-3s' }}></div>
                <div className="sketch-element w-1 h-24 bottom-2 left-1/3" style={{ transform: 'rotate(45deg)', animationDelay: '-2s' }}></div>
              </div>

              <div className="relative p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-700 z-10 shadow-lg shadow-purple-900/10">
                <PenTool size={24} className="text-purple-300 group-hover:text-white transition-colors" />
                <div className="absolute -top-1 -right-1">
                  <Sparkles size={14} className="text-purple-400 animate-pulse" />
                </div>
              </div>

              <div className="flex flex-col z-10">
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/5 border border-white/10 group-hover:border-purple-500/30 transition-colors">
                    <BookOpen size={10} className="text-neutral-500 group-hover:text-purple-400" />
                    <span className="text-[9px] text-neutral-500 group-hover:text-purple-200 uppercase font-black tracking-widest">Master of Art</span>
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-neutral-400 uppercase font-bold tracking-[0.4em] mb-0.5 opacity-50">DESIGNER</span>
                  <span className="design-premium-text text-2xl md:text-3xl leading-tight">Thaly Silva</span>
                </div>
              </div>
            </a>

            {/* Dev Credit - Fabin (Standardized size to match others) */}
            <a 
              href="https://www.instagram.com/fabinmz/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-5 group relative p-6 rounded-3xl border border-white/5 hover:border-green-500/30 transition-all duration-500 overflow-hidden min-w-[280px]"
            >
              <div className="dev-terminal-bg group-hover:opacity-30 transition-opacity">
                <div className="dev-terminal-content">
                  {[...Array(20)].map((_, i) => (
                    <div key={i} className="whitespace-nowrap">
                      {`0x${Math.random().toString(16).substr(2, 4)} core.init()... DONE`}
                      {` git commit -m "update game mechanics" --force`}
                      {` build success: status 200 OK`}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative p-4 rounded-xl bg-green-500/5 border border-green-500/20 group-hover:scale-110 transition-transform duration-500 z-10">
                <Cpu size={24} className="text-green-500 group-hover:animate-pulse" />
                <div className="dev-scanline opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              <div className="flex flex-col z-10">
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-green-500/10 border border-green-500/20">
                    <span className="text-[8px] font-black text-green-400 uppercase tracking-tighter">Level 99</span>
                  </div>
                  <div className="w-16 h-1 bg-neutral-800 rounded-full overflow-hidden">
                    <div className="xp-bar-fill w-[85%]"></div>
                  </div>
                </div>
                
                <div className="relative">
                  <span className="text-[10px] text-neutral-500 uppercase font-black tracking-widest block mb-0.5">DEV</span>
                  <div className="flex items-center font-bold text-2xl md:text-3xl font-mono text-green-500 group-hover:animate-[code-glitch_0.5s_infinite]">
                    Fabin<span className="text-green-400 cursor-blink">_</span>
                  </div>
                </div>
              </div>
            </a>

            {/* GGMAX Credit - Full Marketplace/Platform Aesthetic */}
            <a 
              href="https://ggmax.com.br/perfil/zylox" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-5 group relative p-6 rounded-3xl border border-white/5 hover:border-amber-500/40 transition-all duration-700 overflow-hidden min-w-[280px]"
            >
              {/* Marketplace Dashboard Effect */}
              <div className="marketplace-bg"></div>
              <div className="market-dashboard-feed">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/5 rounded text-[8px] text-neutral-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                    <span>Venda #43{i} processada</span>
                  </div>
                ))}
              </div>

              {/* Logo: Store/Marketplace Identity */}
              <div className="relative p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 group-hover:scale-110 transition-all duration-500 z-10 market-icon-anim">
                <Store size={24} className="text-amber-400 group-hover:text-amber-300" />
                <div className="absolute -bottom-1 -right-1 p-1 bg-amber-500 rounded-full">
                  <ShieldCheck size={10} className="text-black" />
                </div>
              </div>

              <div className="flex flex-col z-10">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                    <Star size={10} className="text-amber-400 fill-amber-400" />
                    <span className="text-[9px] font-black text-amber-200 uppercase">Top Seller</span>
                  </div>
                  <span className="text-[8px] text-neutral-500 uppercase tracking-tighter">999+ Vendas</span>
                </div>
                
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-neutral-400 uppercase font-black tracking-[0.2em] opacity-60">FORNECEDOR</span>
                    <ArrowUpRight size={12} className="text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <span className="shimmer-gold text-2xl md:text-3xl leading-none">GGMAX</span>
                </div>
              </div>
            </a>
          </div>

          <p className="text-neutral-600 text-[10px] uppercase tracking-[0.2em] font-medium">
            © {new Date().getFullYear()} CreativeTools Pro. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
