import React from 'react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-4 min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="z-10 flex flex-col items-start gap-6">
          <div className="ios-glass text-white px-4 py-2 inline-block !rounded-full">
            <span className="text-[var(--color-neon-orange)] font-semibold text-sm flex items-center gap-2 relative z-10">
              <span className="w-2 h-2 rounded-full bg-[var(--color-neon-orange)] animate-pulse"></span>
              100% Premium Ingredients
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black leading-tight tracking-tight text-white relative z-10">
            TASTE THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-orange)] to-[var(--color-neon-yellow)] hover:opacity-90">
              FUTURE
            </span>
          </h1>
          <p className="text-lg text-gray-300 max-w-md leading-relaxed relative z-10">
            Experience the ultimate fusion of classic flavors and modern iOS 26 glass aesthetics.
          </p>
          <div className="flex items-center gap-4 mt-4 relative z-10">
            <button className="ios-glass text-[var(--color-neon-orange)] font-black px-8 py-4 text-lg hover:brightness-125 transition-all hover:scale-105 group">
              <span className="relative z-10 flex items-center gap-2">
                Order Now
              </span>
            </button>
            <button className="ios-glass text-white font-bold px-8 py-4 text-lg transition-colors hover:brightness-110">
              <span className="relative z-10">Explore Menu</span>
            </button>
          </div>
        </div>
        
        <div className="relative h-[400px] md:h-[600px] w-full flex items-center justify-center">
          <img 
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Premium Neon Burger" 
            className="w-full max-w-[500px] object-cover rounded-full animate-[bounce_6s_ease-in-out_infinite] z-20 relative"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
