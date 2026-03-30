import React from 'react';
import { categories } from '../data/mockData';

const CategoryMenu = ({ activeCategory, setActiveCategory }) => {
  const allCategories = [{ id: 'all', name: 'All', icon: '🔥' }, ...categories];

  return (
    <section className="py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 overflow-x-auto hide-scrollbar pb-6 pt-2 px-2">
          {allCategories.map((cat) => (
            <button 
              key={cat.id}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex items-center gap-3 px-6 py-3 whitespace-nowrap transition-colors duration-300 ios-glass text-white hover:brightness-110 ${activeCategory === cat.name ? '!border-[var(--color-neon-orange)]' : ''}`}
            >
              <span className="text-xl relative z-10">{cat.icon}</span>
              <span className="font-semibold relative z-10">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryMenu;
