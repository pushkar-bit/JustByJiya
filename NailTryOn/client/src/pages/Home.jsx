import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import SearchBar from '../components/Home/SearchBar';
import Filters from '../components/Home/Filters';
import ProductCard from '../components/ProductCard';
import { ProductCardShimmer } from '../components/shimmers/ShimmerLoaders';
import { useNavigate } from 'react-router-dom';
import LazyLoad from 'react-lazyload';
import debounce from 'lodash/debounce';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('/api/nails');
        setProducts(res.data);
        setFilteredProducts(res.data);
      } catch (err) {
        console.error('Fetch products error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Debounced search handler
  const debouncedSearch = useCallback(
    debounce((query) => {
      setSearchQuery(query);
    }, 250),
    []
  );

  useEffect(() => {
    let result = products;

    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query)
      );
    }

    setFilteredProducts(result);
  }, [searchQuery, activeCategory, products]);

  return (
    <div className="min-h-screen bg-brand-dark pb-32">
      {/* Header Section */}
      <div className="pt-24 pb-16 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          Nail Your <span className="text-brand-pink italic drop-shadow-[0_0_20px_rgba(234,56,142,0.8)]">Aura</span> ✨
        </h1>
        <p className="text-gray-400 font-medium text-lg leading-relaxed mix-blend-screen">
          Premium hand-crafted designs that glow with your unique style. 
          Try them on in 3D and shop the latest collection.
        </p>
      </div>

      {/* Controls */}
      <div className="container px-4">
        <SearchBar onSearch={debouncedSearch} />
        <Filters 
          activeCategory={activeCategory} 
          onCategoryChange={setActiveCategory} 
        />

        {/* Product Grid */}
        <div className="mt-12">
          {loading ? (
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(i => <div key={i} className="break-inside-avoid mb-6"><ProductCardShimmer /></div>)}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
              {filteredProducts.map(product => (
                <div key={product._id} className="break-inside-avoid mb-6">
                  <LazyLoad height={400} offset={100} once>
                    <ProductCard product={product} />
                  </LazyLoad>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white/5 backdrop-blur-xl rounded-[3rem] border border-white/10">
              <div className="text-7xl mb-6">💅✨</div>
              <h2 className="text-3xl font-black text-white mb-2">Finding your vibe...</h2>
              <p className="text-gray-400 font-medium mb-8">No designs matched your search. Try another vibe!</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); window.location.reload(); }}
                className="bg-brand-pink text-white px-12 py-4 rounded-3xl shadow-[0_4px_0_rgb(160,20,80)] hover:brightness-110 active:scale-95 transition-all font-black uppercase tracking-widest text-xs"
              >
                Reset Collection
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Floating AR Button (Mobile Only hidden on desktop or kept as FAB) */}
      <button 
        onClick={() => navigate('/try-on-3d')}
        className="fixed bottom-24 right-6 z-[60] bg-white rounded-full p-1.5 shadow-2xl hover:scale-110 active:scale-95 transition-all group md:bottom-10 md:right-10"
      >
        <div className="bg-gradient-to-r from-[#FBC2EB] to-[#A6C1EE] text-white px-6 py-4 rounded-full flex items-center space-x-2 shadow-lg shadow-pink-200">
          <span className="text-xl">🤳</span>
          <span className="text-xs font-black uppercase tracking-[0.2em]">AR Studio</span>
        </div>
      </button>
    </div>
  );
};

export default Home;
