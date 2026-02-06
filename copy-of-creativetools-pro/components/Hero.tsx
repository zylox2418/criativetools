
import React from 'react';
import { ArrowRight, ShieldCheck, DownloadCloud } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <div className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-32 px-4">
      {/* Decorative gradient background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-blue-600/10 via-transparent to-transparent blur-3xl -z-10 opacity-50"></div>
      
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
          <ShieldCheck size={16} />
          <span>Qualidade Profissional Garantida</span>
        </div>
        
        <h1 className="text-4xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
          Recursos Premium para sua Edição e Design
        </h1>
        
        <p className="text-lg md:text-xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Ativos de alta performance selecionados para elevar o nível das suas produções. Simples, limpo e confiável.
        </p>

        <div className="glass p-6 md:p-8 rounded-2xl mb-12 max-w-lg mx-auto border-blue-500/10">
          <div className="flex items-center justify-center gap-3 text-blue-400 mb-2">
            <DownloadCloud size={24} />
            <span className="font-semibold text-lg uppercase tracking-wider">Tamanho dos arquivos</span>
          </div>
          <p className="text-neutral-300">
            Dependendo do produto adquirido, os arquivos variam entre <span className="text-white font-bold">6GB e 15GB</span> de conteúdo bruto.
          </p>
        </div>

        <button 
          onClick={onCtaClick}
          className="group relative inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
        >
          Ver ferramentas
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default Hero;
