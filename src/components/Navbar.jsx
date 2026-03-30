import React from 'react';
import { ShoppingBag, Search, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cartCount, setIsCartOpen } = useCart();

  return (
    // Applied pure Tailwind utilities directly to the fixed nav to guarantee production rendering
    <nav className="fixed w-full z-40 top-0 bg-white/[0.08] backdrop-blur-[40px] backdrop-saturate-[180%] border-b border-white/25">
      
      {/* Recreated the subtle light flare from your ios-glass ::before pseudo-element */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.3),transparent_60%)] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto text-white px-6 py-4 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2 relative z-10">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[var(--color-neon-orange)] to-[var(--color-neon-yellow)] flex items-center justify-center shadow-lg">
            <span className="text-gray-900 font-bold text-lg leading-none">N</span>
          </div>
          <span className="text-white font-bold text-xl tracking-wider">NEON<span className="text-[var(--color-neon-orange)]">BITE</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium relative z-10">
          <a href="#" className="text-white hover:text-[var(--color-neon-orange)] transition-colors">Menu</a>
          <a href="#" className="text-gray-300 hover:text-[var(--color-neon-orange)] transition-colors">Offers</a>
          <a href="#" className="text-gray-300 hover:text-[var(--color-neon-orange)] transition-colors">Locations</a>
        </div>

        <div className="flex items-center gap-4 relative z-10">
          {/* Kept .ios-glass here because it works perfectly on isolated buttons without overrides */}
          <button className="ios-glass w-10 h-10 flex items-center justify-center !rounded-full text-white hover:brightness-125 transition-all">
            <Search size={20} className="relative z-10" />
          </button>
          
          <button 
            className="ios-glass w-10 h-10 flex items-center justify-center !rounded-full text-white hover:brightness-125 transition-all relative"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag size={20} className="relative z-10" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--color-neon-red)] rounded-full text-[10px] flex items-center justify-center font-bold text-white z-20 shadow-lg">{cartCount}</span>
            )}
          </button>
          
          <button className="md:hidden ios-glass w-10 h-10 flex items-center justify-center !rounded-full text-white">
            <Menu size={20} className="relative z-10" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;