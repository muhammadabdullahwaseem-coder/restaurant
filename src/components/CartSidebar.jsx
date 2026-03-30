import React from 'react';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartSidebar = () => {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <>
      {/* Backdrop overlay */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Sidebar Panel */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] z-50 transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full w-full bg-[#0a0c0e] border-l border-white/[0.08] flex flex-col relative z-10 overflow-hidden">
          {/* Ambient sidebar background glows for refraction effect locally if we wanted it, but dark bg is fine for the pane */}
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-white/[0.08] flex items-center justify-between">
            <h2 className="text-xl font-bold text-white tracking-widest">YOUR <span className="text-[var(--color-neon-orange)]">CART</span></h2>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="p-2 ios-glass text-gray-400 hover:text-white transition-colors !rounded-full"
            >
              <X size={20} className="relative z-10" />
            </button>
          </div>

          {/* Items Container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 gap-4">
                <span className="text-4xl opacity-50">🍔</span>
                <p>Your cart is empty.</p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="ios-glass p-4 flex gap-4 text-white">
                  <div className="relative z-10 flex gap-4 w-full">
                    <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-white font-bold leading-tight line-clamp-1">{item.name}</h4>
                        <div className="text-[var(--color-neon-yellow)] font-mono mt-1">${item.price.toFixed(2)}</div>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                         <div className="flex items-center gap-3 ios-glass px-2 py-1 !rounded-full">
                           <button onClick={() => updateQuantity(item.id, -1)} className="text-gray-300 hover:text-white relative z-10">
                             <Minus size={14} />
                           </button>
                           <span className="text-white text-sm font-bold w-4 text-center relative z-10">{item.quantity}</span>
                           <button onClick={() => updateQuantity(item.id, 1)} className="text-gray-300 hover:text-white relative z-10">
                             <Plus size={14} />
                           </button>
                         </div>
                         <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-[var(--color-neon-red)]">
                           <Trash2 size={16} />
                         </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Totals */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-white/[0.08] bg-[#0a0c0e]">
              <div className="flex items-center justify-between mb-2 text-gray-400">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between mb-6 text-xl font-bold text-white">
                <span>Total</span>
                <span className="text-[var(--color-neon-orange)]">${cartTotal.toFixed(2)}</span>
              </div>
              <button className="w-full bg-gradient-to-r from-[var(--color-neon-orange)] to-[var(--color-neon-yellow)] text-gray-900 font-bold py-4 rounded-xl text-lg hover:opacity-90 transition-opacity">
                Checkout Now
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
