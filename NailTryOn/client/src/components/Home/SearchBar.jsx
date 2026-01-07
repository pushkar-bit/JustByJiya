import React, { useState } from 'react';
import { AiOutlineSearch } from 'react-icons/ai';

const SearchBar = ({ onSearch }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="flex justify-center w-full px-4 mb-8">
      <div 
        className={`relative transition-all duration-500 ease-out ${
          isFocused ? 'w-full max-w-2xl' : 'w-full max-w-md'
        }`}
      >
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <AiOutlineSearch className={`text-xl transition-colors ${isFocused ? 'text-pink-500' : 'text-gray-400'}`} />
        </div>
        <input
          type="text"
          placeholder="Search collections..."
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full py-4 pl-12 pr-4 bg-white/70 backdrop-blur-xl border border-white/50 rounded-2xl shadow-soft focus:shadow-glow focus:bg-white transition-all outline-none text-gray-700 placeholder-gray-400 font-medium"
        />
      </div>
    </div>
  );
};

export default SearchBar;
