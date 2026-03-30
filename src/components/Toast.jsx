import React from 'react';
import { useCart } from '../context/CartContext';

const Toast = () => {
  const { toastMessage } = useCart();

  if (!toastMessage) return null;

  return (
    <div className="fixed top-24 right-4 md:right-8 z-50 animate-bounce">
      <div className="ios-glass px-6 py-3 text-white text-sm font-semibold flex items-center gap-2 !rounded-lg overflow-hidden">
        <span className="relative z-10 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--color-neon-yellow)] animate-pulse"></span>
          {toastMessage}
        </span>
      </div>
    </div>
  );
};

export default Toast;
