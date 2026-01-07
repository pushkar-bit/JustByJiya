import React, { useState } from 'react';
import { AiOutlineClose, AiOutlineFilter, AiFillStar } from 'react-icons/ai';

const FilterSidebar = ({ filters, setFilter, isOpen, onClose }) => {
  const categories = ['Acrylic', 'Gel', 'Temporary', 'Extensions', 'Salon Service', 'Home Service'];
  const stockOptions = [
    { label: 'In Stock', value: 'In Stock' },
    { label: 'Pre-order', value: 'Pre-order' },
    { label: 'Upcoming', value: 'Upcoming' },
  ];

  const handleToggle = (list, item, key) => {
    const updated = list.includes(item)
      ? list.filter((i) => i !== item)
      : [...list, item];
    setFilter(key, updated);
  };

  const desktopClasses = "hidden md:block w-72 sticky top-24 h-[calc(100vh-120px)] overflow-y-auto pr-4 scrollbar-hide";
  const mobileClasses = `fixed inset-0 z-[60] md:hidden transition-all duration-500 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`;

  const FilterContent = () => (
    <div className="space-y-8 bg-white/50 backdrop-blur-sm p-6 rounded-[40px] border border-white/50 shadow-sm">
      {/* Search Header (Mobile Only) */}
      <div className="md:hidden flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Filters 💅</h2>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
          <AiOutlineClose size={24} />
        </button>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Price Range</h3>
        <input
          type="range"
          min="0"
          max="5000"
          step="100"
          value={filters.priceRange[1]}
          onChange={(e) => setFilter('price', `0-${e.target.value}`)}
          className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-400"
        />
        <div className="flex justify-between mt-2 text-xs font-bold text-gray-600">
          <span>₹0</span>
          <span className="bg-pink-50 text-pink-600 px-2 py-0.5 rounded-lg">Up to ₹{filters.priceRange[1]}</span>
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Categories</h3>
        <div className="space-y-3">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center group cursor-pointer">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat)}
                onChange={() => handleToggle(filters.categories, cat, 'cats')}
                className="hidden"
              />
              <div className={`w-5 h-5 rounded-lg border-2 mr-3 transition-all flex items-center justify-center ${
                filters.categories.includes(cat) ? 'bg-pink-400 border-pink-400' : 'border-gray-200 group-hover:border-pink-200'
              }`}>
                {filters.categories.includes(cat) && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
              </div>
              <span className={`text-sm transition-colors ${
                filters.categories.includes(cat) ? 'text-gray-900 font-bold' : 'text-gray-500'
              }`}>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Ratings */}
      <div>
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Min Rating</h3>
        <div className="flex space-x-2">
          {[4, 3, 2, 0].map((r) => (
            <button
              key={r}
              onClick={() => setFilter('rating', r.toString())}
              className={`flex-grow py-2 rounded-2xl border text-xs font-bold transition-all flex items-center justify-center ${
                filters.minRating === r
                  ? 'bg-pink-50 border-pink-200 text-pink-600'
                  : 'bg-white border-gray-100 text-gray-400 hover:border-pink-100'
              }`}
            >
              {r === 0 ? 'All' : <>{r}<AiFillStar className="ml-0.5" /></>}
            </button>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Availability</h3>
        <div className="flex flex-wrap gap-2">
          {stockOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleToggle(filters.stock, opt.value, 'stock')}
              className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all ${
                filters.stock.includes(opt.value)
                  ? 'bg-gray-800 border-gray-800 text-white'
                  : 'bg-white border-gray-100 text-gray-400'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
      
      <button 
        onClick={() => setFilter('cats', []) || setFilter('stock', []) || setFilter('rating', '0') || setFilter('price', '0-5000')}
        className="w-full py-3 text-xs font-bold text-gray-400 uppercase tracking-tighter hover:text-pink-500 transition-colors"
      >
        Clear all filters
      </button>
    </div>
  );

  return (
    <>
      <aside className={desktopClasses}>
        <FilterContent />
      </aside>

      <div className={mobileClasses}>
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
        <div className={`absolute bottom-0 left-0 right-0 bg-white rounded-t-[40px] p-2 transition-transform duration-500 ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}>
          <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto my-4" />
          <div className="max-h-[80vh] overflow-y-auto px-2">
            <FilterContent />
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;
