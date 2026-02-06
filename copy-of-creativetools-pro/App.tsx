
import React, { useState, useRef } from 'react';
import { PRODUCTS, getIcon } from './constants';
import { TabType, Product } from './types';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import CheckoutModal from './components/CheckoutModal';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const productsRef = useRef<HTMLDivElement>(null);

  const scrollToProducts = () => {
    setActiveTab(PRODUCTS[0].id);
    setTimeout(() => {
      productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleOpenCheckout = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseCheckout = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen selection:bg-blue-500/30 selection:text-blue-200">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setActiveTab('home')}
        >
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white group-hover:scale-110 transition-transform">CP</div>
          <span className="font-bold text-lg hidden sm:block">CreativeTools Pro</span>
        </div>
        
        <div className="flex items-center gap-2 md:gap-4 overflow-x-auto no-scrollbar max-w-md md:max-w-none">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === 'home' 
                ? 'bg-white text-black' 
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Início
          </button>
          <div className="h-4 w-px bg-neutral-800 mx-1 hidden md:block"></div>
          {PRODUCTS.map((prod) => (
            <button
              key={prod.id}
              onClick={() => setActiveTab(prod.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === prod.id 
                  ? 'bg-blue-600 text-white' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {prod.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        {activeTab === 'home' ? (
          <>
            <Hero onCtaClick={scrollToProducts} />
            
            {/* Featured Grid for Home */}
            <section className="max-w-7xl mx-auto px-4 pb-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4 text-white">Explore Nossa Coleção</h2>
                <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {PRODUCTS.map((prod) => (
                  <div 
                    key={prod.id}
                    onClick={() => setActiveTab(prod.id)}
                    className="glass p-6 rounded-2xl cursor-pointer hover:bg-white/5 transition-all group border border-white/5"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <div className="text-blue-500 group-hover:scale-110 transition-transform">
                        {getIcon(prod.icon)}
                      </div>
                      <h3 className="font-bold text-lg text-white">{prod.name}</h3>
                    </div>
                    <p className="text-neutral-500 text-sm mb-4 line-clamp-2">{prod.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-400 font-bold text-lg tracking-tighter">{prod.price}</span>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenCheckout(prod);
                        }}
                        className="text-white bg-blue-600 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-widest hover:bg-blue-500 transition-all"
                      >
                        Comprar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          <div ref={productsRef} className="max-w-7xl mx-auto px-4 py-12 md:py-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="max-w-2xl mb-12">
              <button 
                onClick={() => setActiveTab('home')}
                className="text-neutral-500 hover:text-white mb-6 flex items-center gap-2 transition-colors text-sm"
              >
                ← Voltar para o início
              </button>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                {PRODUCTS.find(p => p.id === activeTab)?.name}
              </h2>
              <p className="text-neutral-400 text-lg">
                Ficha técnica e links diretos para download.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="order-2 lg:order-1">
                <ProductCard 
                  product={PRODUCTS.find(p => p.id === activeTab)!} 
                  onBuy={handleOpenCheckout}
                />
              </div>
              <div className="order-1 lg:order-2 space-y-8">
                <div className="glass p-8 rounded-3xl">
                  <h4 className="text-xl font-bold mb-4 text-white">Recursos Premium</h4>
                  <p className="text-neutral-400 leading-relaxed mb-6">
                    Acesso imediato após a confirmação do pagamento. Servidores ultra-velozes para downloads de até 15GB.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-neutral-900 border border-white/5">
                      <p className="text-blue-400 font-bold mb-1">Pagamento Pix</p>
                      <p className="text-neutral-500 text-xs uppercase">Instantâneo</p>
                    </div>
                    <div className="p-4 rounded-xl bg-neutral-900 border border-white/5">
                      <p className="text-green-400 font-bold mb-1">Vitalício</p>
                      <p className="text-neutral-500 text-xs uppercase">Sempre disponível</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {selectedProduct && (
        <CheckoutModal 
          product={selectedProduct} 
          onClose={handleCloseCheckout} 
        />
      )}

      <Footer />
    </div>
  );
};

export default App;
