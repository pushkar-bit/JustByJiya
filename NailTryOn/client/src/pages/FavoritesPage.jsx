import React, { useState, useEffect } from 'react';
import FavoritesShimmer from '../components/shimmers/FavoritesShimmer';
import ProductCard from '../components/ProductCard';
import { Heart, Sparkles } from 'lucide-react';

const FavoritesPage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <FavoritesShimmer />;

  return (
    <div className="p-6 lg:p-10 animate-in slide-in-from-left-5 duration-500">
      <div className="flex items-center gap-6 mb-12">
        <div className="w-14 h-14 bg-pink-100 rounded-[1.5rem] flex items-center justify-center text-pink-500 shadow-inner">
          <Heart fill="currentColor" size={28} />
        </div>
        <div>
           <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter leading-none">Heart List</h1>
           <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.35em] mt-1 italic">Everything you've fallen for</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {[1, 2].map((id) => (
          <ProductCard 
            key={id} 
            product={{ 
              id, 
              name: `Saved Glam #${id}`, 
              price: 899, 
              img: "https://images.unsplash.com/photo-1601045373458-1cf87e9e9fb7?w=400",
              description: "Elegant pastel hues with subtle hand-placed glitter accents."
            }} 
          />
        ))}

        <div className="aspect-[3/4] border-2 border-dashed border-pink-100 rounded-[3rem] flex flex-col items-center justify-center text-pink-200 group cursor-pointer hover:bg-pink-50/20 transition-all">
           <Sparkles size={32} className="mb-3 opacity-40 group-hover:scale-125 transition-transform" />
           <p className="font-black text-[10px] uppercase tracking-widest opacity-60">Add More Magic?</p>
        </div>
      </div>
    </div>
  );
};

export default FavoritesPage;
