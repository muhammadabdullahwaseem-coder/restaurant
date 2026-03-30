import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const FloatingCart = () => {
  const { cartCount, setIsCartOpen } = useCart();

  return (
    <div className="fixed bottom-8 right-8 z-40">
      <button 
        onClick={() => setIsCartOpen(true)}
        className="w-16 h-16 rounded-full bg-white/[0.04] border border-white/[0.08] shadow-none backdrop-blur-none bg-transparent flex items-center justify-center hover:shadow-[0_0_20px_rgba(255,87,34,0.2)] hover:border-white/20 transition-all duration-300 group relative before:content-[''] before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-br before:from-white/10 before:to-transparent before:pointer-events-none before:z-0"
      >
        <ShoppingCart size={28} className="text-white relative z-10 group-hover:text-[var(--color-neon-yellow)] transition-colors" />
        
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 w-6 h-6 bg-white/[0.04] border border-white/[0.08] shadow-none backdrop-blur-none bg-transparent rounded-full flex items-center justify-center font-bold z-20 overflow-hidden">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-orange)] to-[var(--color-neon-yellow)] drop-shadow-[0_0_4px_rgba(255,87,34,0.8)] text-[11px] relative z-10 font-black">
              {cartCount}
            </span>
          </span>
        )}
      </button>
    </div>
  );
};

export default FloatingCart;
