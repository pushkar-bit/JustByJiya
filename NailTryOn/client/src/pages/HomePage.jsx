import React, { useState, useEffect } from 'react';
import HomeShimmer from '../components/shimmers/HomeShimmer';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <HomeShimmer />;

  return (
    <div className="p-6 md:p-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
      <header className="mb-12">
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight tracking-tighter">
          Nails that <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">Actually Glow</span> 💅
        </h1>
        <p className="text-gray-400 font-bold mt-4 text-sm md:text-base selection:bg-pink-100 selection:text-pink-600 uppercase tracking-widest italic opacity-70">
          Hand-painted salon quality, delivered to your doorstep.
        </p>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((id) => (
          <ProductCard 
            key={id} 
            product={{ 
              id, 
              name: `Aura Set #${id}`, 
              price: 599 + id * 100, 
              img: "https://images.unsplash.com/photo-1558649938-c580ddfbe955?w=400",
              description: "High-shine UV gel finish with triple-coat protection."
            }} 
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
