import React from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="ios-glass text-white p-5 flex flex-col group hover:-translate-y-2 transition-transform duration-300">
      <div className="relative w-full h-48 mb-6 rounded-xl overflow-hidden bg-[#0a0c0e]">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 relative z-10"
        />
        <div className="absolute top-3 right-3 ios-glass px-3 py-1 !rounded-full text-xs font-bold text-[var(--color-neon-yellow)] z-20 overflow-hidden !border-none">
          <span className="relative z-10">{product.category}</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between w-full relative z-10">
        <div>
          <h3 className="text-xl font-bold mb-2 text-white leading-tight">{product.name}</h3>
          <p className="text-sm text-gray-300 mb-6 line-clamp-2">{product.description}</p>
        </div>
        
        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-black text-[var(--color-neon-orange)]">
            ${product.price.toFixed(2)}
          </span>
          <button 
            onClick={() => addToCart(product)}
            className="w-12 h-12 flex items-center justify-center ios-glass transition-colors shrink-0 overflow-hidden group/btn hover:brightness-125 !rounded-full hover:!border-[var(--color-neon-orange)]"
          >
            <Plus size={24} className="text-white relative z-10 group-hover/btn:rotate-90 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
