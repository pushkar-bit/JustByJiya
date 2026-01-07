import React from 'react';

const SortBar = ({ totalResults, currentSort, onSortChange }) => {
  const options = [
    { label: 'Recommended', value: 'recommended' },
    { label: 'Newest', value: 'newest' },
    { label: 'Price: Low to High', value: 'price-asc' },
    { label: 'Price: High to Low', value: 'price-desc' },
    { label: 'Popularity', value: 'popularity' },
  ];

  return (
    <div className="hidden md:flex items-center justify-between bg-white/80 backdrop-blur-md px-6 py-4 rounded-3xl border border-gray-100 shadow-sm mb-6 sticky top-24 z-20">
      <div className="flex items-center space-x-2">
        <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">{totalResults} Results Found</span>
        <div className="h-4 w-[1px] bg-gray-200" />
        <span className="text-xs text-pink-500 font-medium italic">💅 Free delivery on orders above ₹999</span>
      </div>

      <div className="flex items-center space-x-3">
        <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Sort By:</span>
        <div className="flex bg-gray-50 p-1 rounded-2xl border border-gray-100">
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onSortChange(opt.value)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                currentSort === opt.value
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SortBar;
