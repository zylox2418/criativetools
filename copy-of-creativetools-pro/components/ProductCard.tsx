
import React from 'react';
import { Product } from '../types';
import { getIcon } from '../constants';
import { CheckCircle2, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onBuy: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onBuy }) => {
  return (
    <div className="glass group rounded-3xl p-8 flex flex-col h-full hover:border-blue-500/30 transition-all duration-500">
      <div className="flex items-start justify-between mb-6">
        <div className="p-4 rounded-2xl bg-blue-500/10 text-blue-400 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-500">
          {getIcon(product.icon, 32)}
        </div>
        <div className="text-right">
          <p className="text-xs text-neutral-500 uppercase tracking-widest mb-1">Preço Especial</p>
          <p className="text-2xl font-bold text-blue-400">{product.price}</p>
        </div>
      </div>

      <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors">
        {product.name}
      </h3>
      
      <p className="text-neutral-400 mb-8 leading-relaxed">
        {product.description}
      </p>

      <ul className="space-y-3 mb-10 flex-grow">
        {product.features.map((feature, idx) => (
          <li key={idx} className="flex items-center gap-2 text-sm text-neutral-300">
            <CheckCircle2 size={16} className="text-blue-500" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="space-y-3">
        <button
          onClick={() => onBuy(product)}
          className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98]"
        >
          <ShoppingCart size={20} />
          Comprar agora
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
