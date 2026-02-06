
import React from 'react';
import { Product } from './types';
import { 
  Type, 
  Puzzle, 
  Layers, 
  Sliders, 
  Monitor, 
  Terminal, 
  PlayCircle 
} from 'lucide-react';

export const PRODUCTS: Product[] = [
  {
    id: 'fontes',
    name: 'Fontes',
    description: 'Uma curadoria exclusiva de tipografias modernas para destacar seus títulos e designs.',
    price: 'R$20,00',
    links: ['https://drive.usercontent.google.com/download?id=1IVFfutt8t8yXk3Nhgdvd_gucTlhnehoN&export=download&authuser=0'],
    icon: 'Type',
    features: ['Formatos OTF/TTF', 'Licença Comercial', 'Suporte a Glifos'],
    checkoutLink: 'https://pay.kiwify.com.br/11dkodr'
  },
  {
    id: 'plugins',
    name: 'Plugins',
    description: 'Acelere seu fluxo de trabalho com plugins essenciais para os principais softwares de edição.',
    price: 'R$25,00',
    links: ['https://drive.usercontent.google.com/download?id=1A7Xd8X_vE7xuySr7yUBE9BqBHgBRc5R_&export=download&authuser=0'],
    icon: 'Puzzle',
    features: ['Compatibilidade Total', 'Instalação Simples', 'Atualizados'],
    checkoutLink: 'https://pay.kiwify.com.br/11dkodr'
  },
  {
    id: 'texturas',
    name: 'Texturas',
    description: 'Pacote de texturas em alta resolução para dar profundidade e estilo aos seus projetos visuais.',
    price: 'R$18,00',
    links: ['https://drive.usercontent.google.com/download?id=1ySPWy-RWAAdOA4gtSA84KfjTuC8zChqE&export=download&authuser=0'],
    icon: 'Layers',
    features: ['4K Resolution', 'Seamless Loops', 'Estilos Variados'],
    checkoutLink: 'https://pay.kiwify.com.br/11dkodr'
  },
  {
    id: 'presets',
    name: 'Presets',
    description: 'Colorização profissional em um clique. Alcance o visual cinematográfico que você sempre quis.',
    price: 'R$22,00',
    links: ['https://drive.usercontent.google.com/download?id=1W6UzNct42ImWmxO7xE6bDQbYwPnEELE7&export=download&authuser=0'],
    icon: 'Sliders',
    features: ['Fácil Aplicação', 'Looks Cinematográficos', 'Ajustáveis'],
    checkoutLink: 'https://pay.kiwify.com.br/11dkodr'
  },
  {
    id: 'programas',
    name: 'Programas (Pacote Completo)',
    description: 'Suíte completa de ferramentas robustas para profissionais de vídeo e design.',
    price: 'R$45,00',
    links: [
      'https://drive.usercontent.google.com/download?id=1pzpcTY4p2ix1RatuZuQmV48txqysj8MY&export=download&authuser=0',
      'https://drive.usercontent.goole.com/download?id=18ukYmXr8N90QD7SGxRJGOHW06NX6IcVd&export=download&authuser=0',
      'https://drive.usercontent.google.com/download?id=1obk_a9Ba7j92dwGkCr2QILhneuWdGbnK&export=download&authuser=0',
      'https://drive.usercontent.google.com/download?id=1A4n6xZCk8mMhXAhaGCjrTWFdzU1Nc0Mx&export=download&authuser=0'
    ],
    icon: 'Monitor',
    features: ['Instaladores Limpos', 'Guia de Uso', 'Máxima Performance'],
    checkoutLink: 'https://pay.kiwify.com.br/11dkodr'
  },
  {
    id: 'scripts',
    name: 'Scripts',
    description: 'Automatize tarefas complexas e ganhe tempo precioso em cada exportação.',
    price: 'R$18,00',
    links: ['https://drive.usercontent.google.com/u/0/uc?id=1UQZ4JYBTCwziUXzx8IpwI-KOaz0LVsCv&export=download'],
    icon: 'Terminal',
    features: ['Workflow Otimizado', 'Código Limpo', 'Multitarefas'],
    checkoutLink: 'https://pay.kiwify.com.br/11dkodr'
  },
  {
    id: 'animation-kit',
    name: 'Animation Kit',
    description: 'Tudo o que você precisa para criar animações de tirar o fôlego de forma rápida.',
    price: 'R$25,00',
    links: ['https://drive.usercontent.google.com/download?id=1549oP3fxhuecy0kIZXW06ZcafwiLbIPU&export=download&authuser=0'],
    icon: 'PlayCircle',
    features: ['Keyframe Ready', 'Elementos 2D/3D', 'Render Leve'],
    checkoutLink: 'https://pay.kiwify.com.br/11dkodr'
  }
];

export const getIcon = (name: string, size = 20) => {
  switch (name) {
    case 'Type': return <Type size={size} />;
    case 'Puzzle': return <Puzzle size={size} />;
    case 'Layers': return <Layers size={size} />;
    case 'Sliders': return <Sliders size={size} />;
    case 'Monitor': return <Monitor size={size} />;
    case 'Terminal': return <Terminal size={size} />;
    case 'PlayCircle': return <PlayCircle size={size} />;
    default: return <Type size={size} />;
  }
};
