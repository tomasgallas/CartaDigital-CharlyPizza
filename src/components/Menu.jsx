import React, { useState } from 'react';
import ProductCard from './ProductCard';
import menuData from '../data/menu.json';

const Menu = ({ base }) => {
  const [activeCategory, setActiveCategory] = useState('burguers');

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex gap-3 mb-8 overflow-x-auto pb-3 scrollbar-hide justify-start sm:justify-center">
        {Object.keys(menuData).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 rounded-full font-bold transition-all whitespace-nowrap border text-sm ${
              activeCategory === cat 
                ? 'bg-charly-accent text-white border-charly-accent shadow-lg shadow-charly-accent/30' 
                : 'bg-gray-900/50 text-gray-400 border-white/5 hover:border-gray-500'
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="animate-fade-in space-y-2">
        {menuData[activeCategory].map((item) => (
          <ProductCard key={item.id} item={item} base={base} />
        ))}
      </div>
    </div>
  );
};

export default Menu;
