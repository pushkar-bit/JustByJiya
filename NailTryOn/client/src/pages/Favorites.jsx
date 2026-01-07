import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import ProductCard from '../components/ProductCard';
import ShimmerCard from '../components/ShimmerCard';
import { AiOutlineHeart, AiOutlineShopping } from 'react-icons/ai';

const Favorites = () => {
  const { favorites, loading } = useFavorites();

  if (loading && favorites.length === 0) {
    return (
      <div className="min-h-screen bg-brand-dark p-6 md:p-12">
        <h1 className="text-3xl font-black text-white mb-8 tracking-tight">My Wishlist</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => <ShimmerCard key={i} />)}
        </div>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center p-6 text-center">
        <div className="relative mb-8 group">
          <div className="w-32 h-32 bg-white/5 backdrop-blur-xl rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(234,56,142,0.4)] transform group-hover:rotate-12 transition-transform duration-500 border border-white/10">
            <AiOutlineHeart className="text-brand-pink text-6xl" />
          </div>
          <div className="absolute -top-2 -right-2 w-10 h-10 bg-brand-pink/20 rounded-full blur-xl animate-pulse"></div>
        </div>
        
        <h2 className="text-2xl font-black text-white mb-2">No favorites yet</h2>
        <p className="text-gray-400 mb-8 max-w-xs font-medium">
          Start adding some premium nails to your collection by tapping the heart icon 💅
        </p>
        
        <Link to="/" className="bg-brand-pink text-white px-10 py-4 rounded-3xl shadow-[0_4px_0_rgb(160,20,80)] hover:brightness-110 transition-all active:scale-95 text-xs font-black uppercase tracking-widest">
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark p-6 md:p-12 pb-32 md:pb-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight drop-shadow-md">My Wishlist</h1>
            <p className="text-gray-400 text-sm font-medium mt-1">Saved premium hand-made nail sets</p>
          </div>
          <div className="hidden md:flex items-center space-x-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
            <span className="w-2 h-2 bg-brand-pink rounded-full animate-ping"></span>
            <span className="text-xs font-black text-gray-300 uppercase tracking-widest">{favorites.length} Saved</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {favorites.map((product) => (
            <LazyLoad key={product._id || product.id} height={400} offset={100} once>
              <div className="transform hover:scale-[1.03] transition-transform duration-300 h-full">
                <ProductCard product={product} />
              </div>
            </LazyLoad>
          ))}
        </div>
        
        {/* Footnote */}
        <div className="mt-20 text-center">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em]">Crafted with love at 21DEV Nails</p>
        </div>
      </div>
    </div>
  );
};

export default Favorites;
