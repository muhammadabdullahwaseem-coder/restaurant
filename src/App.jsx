import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryMenu from './components/CategoryMenu';
import ProductCard from './components/ProductCard';
import FloatingCart from './components/FloatingCart';
import CartSidebar from './components/CartSidebar';
import Toast from './components/Toast';
import { products } from './data/mockData';
import { CartProvider } from './context/CartContext';

function AppContent() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[var(--color-dark-bg)] text-white font-sans relative">
      {/* Background decorations for the ios glass to refract */}
      <div className="fixed top-[10%] left-[20%] w-[40%] h-[40%] bg-[var(--color-neon-red)]/10 rounded-full blur-[140px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[10%] right-[10%] w-[50%] h-[50%] bg-[var(--color-neon-orange)]/10 rounded-full blur-[150px] pointer-events-none z-0"></div>
      
      <Navbar />
      
      <main className="relative w-full pt-4 z-10">
        <Hero />
        
        <CategoryMenu activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

        <section className="py-12 px-4 max-w-7xl mx-auto min-h-[50vh]">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">
              {activeCategory === "All" ? "Popular " : activeCategory + " "}<span className="text-[var(--color-neon-orange)]">Choices</span>
            </h2>
            <button className="text-sm font-semibold ios-glass text-white px-5 py-2 hover:brightness-110 transition-colors">
              <span className="relative z-10">View All</span>
            </button>
          </div>
          
          {filteredProducts.length === 0 ? (
             <div className="text-gray-500 py-12 text-center text-lg">No items available in this category.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 relative z-20">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </main>

      <FloatingCart />
      <CartSidebar />
      <Toast />
      
      <footer className="mt-20 border-t border-white/[0.08] py-10 relative z-10 bg-[#0f1115]/50 backdrop-blur-3xl mx-4 md:mx-auto max-w-7xl mb-8 md:mb-0 rounded-t-3xl">
        <div className="text-center relative z-10">
          <h3 className="text-2xl font-bold text-[var(--color-neon-orange)] mb-4">NEONBITE</h3>
          <p className="text-gray-400 text-sm">© 2026 NeonBite Fast Food. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
