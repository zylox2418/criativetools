
import React from 'react';
import { Product } from '../types';
import { 
  X, 
  ShieldCheck, 
  Lock,
  ExternalLink,
  CreditCard,
  Zap
} from 'lucide-react';

interface CheckoutModalProps {
  product: Product;
  onClose: () => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ product, onClose }) => {
  const handlePayClick = () => {
    window.open(product.checkoutLink, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="glass w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border-white/10 animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/5">
          <div className="flex items-center gap-2">
            <Lock size={18} className="text-blue-500" />
            <h3 className="font-bold text-lg">Checkout Seguro</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 md:p-8">
          <div className="space-y-6">
            {/* Product Summary */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/5 text-center">
              <p className="text-xs text-neutral-500 uppercase font-bold tracking-widest mb-1 text-blue-400">Confirmar Compra</p>
              <h4 className="font-bold text-2xl text-white mb-2">{product.name}</h4>
              <div className="inline-block px-5 py-2 rounded-full bg-blue-600/20 border border-blue-600/30 text-white font-bold text-2xl">
                {product.price}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 text-sm text-neutral-300">
                <ShieldCheck size={20} className="text-green-500 shrink-0" />
                <span>Transação segura via Kiwify</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 text-sm text-neutral-300">
                <Zap size={20} className="text-amber-500 shrink-0" />
                <span>Acesso imediato após o pagamento</span>
              </div>
            </div>

            <div className="pt-2">
              <button 
                onClick={handlePayClick}
                className="w-full py-5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg transition-all shadow-lg shadow-blue-900/40 active:scale-95 flex items-center justify-center gap-3 group"
              >
                <CreditCard size={20} className="group-hover:scale-110 transition-transform" />
                PAGAR E ACESSAR AGORA
                <ExternalLink size={16} className="opacity-50" />
              </button>
            </div>
            
            <p className="text-center text-[10px] text-neutral-500 uppercase tracking-widest font-medium">
              Você será redirecionado para a página oficial de pagamento
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
