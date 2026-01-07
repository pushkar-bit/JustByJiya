import React from 'react';

const Filters = ({ activeCategory, onCategoryChange }) => {
  const categories = [
    { id: 'All', label: 'All Designs' },
    { id: 'Acrylic', label: 'Acrylic' },
    { id: 'Press-on', label: 'Press-on' },
    { id: 'Temporary', label: 'Temporary' }
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mb-10 px-4">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onCategoryChange(cat.id)}
          className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 active:scale-95 ${
            activeCategory === cat.id
              ? 'bg-gradient-to-r from-pink-400/80 to-purple-400/80 text-white shadow-glow translate-y-[-2px]'
              : 'bg-white/50 text-gray-500 border border-white hover:bg-white/80 hover:text-pink-500'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
};

export default Filters;
