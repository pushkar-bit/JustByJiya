import React, { useState } from 'react';
import { AiOutlineHeart, AiFillHeart, AiOutlineShoppingCart, AiOutlineEdit } from 'react-icons/ai';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useNavigate } from 'react-router-dom';
import { useTryOn } from '../context/TryOnContext';
import Swal from 'sweetalert2';
import '../styles/shimmer.css';

const ProductCard = ({ product }) => {
  const [isBouncing, setIsBouncing] = useState(false);
  const { user, isAdmin } = useAuth();
  const { addToCart } = useCart();
  const { toggleFavorite, isProductFavorite, loadingIds } = useFavorites();
  const { setNailAndGo } = useTryOn();
  const navigate = useNavigate();

  const productId = product._id || product.id;
  const isFavorite = isProductFavorite(productId);
  const isHeartLoading = loadingIds.has(productId);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    if (isAdmin) return; // Tooltip handled in UI
    toggleFavorite(product);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (isAdmin) return;
    setIsBouncing(true);
    addToCart(product);
    setTimeout(() => setIsBouncing(false), 400);
  };

  const handleTryOn = (e) => {
    e.stopPropagation();
    navigate(`/try-on?id=${productId}`);
  };

  const isService = product.type?.toLowerCase().includes('service');

  return (
    <div className="card-premium group relative break-inside-avoid mb-6 bg-[#121212]/80 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-white/5">
        <img
          src={product.image || 'https://via.placeholder.com/300x400?text=Premium+Nails'}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Badges and Icons Overlay */}
        <div className="absolute top-4 left-4 flex space-x-2 z-10">
           {isService && (
              <span className="bg-[#A6C1EE] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md shadow-lg shadow-blue-100/50">
                Service
              </span>
           )}
           {product.stockStatus === 'Pre-order' && (
              <span className="bg-brand-pink text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md shadow-[0_0_10px_rgba(234,56,142,0.6)]">
                Pre-order
              </span>
           )}
        </div>

        <div className="absolute top-4 right-4 flex flex-col space-y-3 z-10">
          {isAdmin && (
             <button
                onClick={(e) => { e.stopPropagation(); Swal.fire('Admin Mode', 'Redirecting to Edit Page...', 'info'); }}
                className="w-10 h-10 bg-white/40 backdrop-blur-md text-[#1F0A24] rounded-full shadow-lg border border-white/50 flex items-center justify-center hover:bg-white hover:scale-110 active:scale-95 transition-all"
                title="Edit Product"
             >
                <AiOutlineEdit size={20} />
             </button>
          )}
          
          <div className="relative group/fav">
            <button
              onClick={handleFavoriteClick}
              disabled={isAdmin || isHeartLoading}
              className={`w-10 h-10 bg-black/40 backdrop-blur-md rounded-full shadow-lg border border-white/20 flex items-center justify-center transition-all active:scale-95 ${
                isAdmin ? 'cursor-not-allowed opacity-50' : 'hover:bg-brand-pink hover:border-brand-pink hover:scale-110'
              } ${isHeartLoading ? 'animate-pulse' : ''}`}
            >
              {isHeartLoading ? (
                <div className="w-5 h-5 border-2 border-[#FBC2EB]/20 border-t-[#FBC2EB] rounded-full animate-spin"></div>
              ) : isFavorite ? (
                <AiFillHeart className="text-white text-xl drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]" />
              ) : (
                <AiOutlineHeart className="text-white text-xl" />
              )}
            </button>
            {isAdmin && (
              <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 px-3 py-1 bg-gray-900 text-white text-[10px] rounded-lg opacity-0 group-hover/fav:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                Admins cannot favorite
              </div>
            )}
          </div>

          {!isService && !isAdmin && (
            <button
              onClick={handleAddToCart}
              className={`w-10 h-10 bg-black/40 backdrop-blur-md rounded-full shadow-lg border border-white/20 flex items-center justify-center hover:bg-brand-pink hover:border-brand-pink hover:scale-110 transition-all active:scale-95 ${
                isBouncing ? 'nav-bounce' : ''
              }`}
            >
              <AiOutlineShoppingCart className="text-white text-xl" />
            </button>
          )}
        </div>
        
        {/* Try-On Button (Only for products with assets) */}
        {!isService && (
          <div className="absolute bottom-4 inset-x-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20">
            {product.image ? (
              <button 
                onClick={() => setNailAndGo({
                  id: product._id || product.id,
                  name: product.name,
                  url: product.image,
                  color: '#ea388e' // Default brand fallback color
                }, navigate)}
                className="w-full relative overflow-hidden bg-brand-pink text-white text-[10px] font-black uppercase tracking-[0.3em] py-4 rounded-[1.5rem] shadow-[0_5px_20px_rgba(234,56,142,0.6)] hover:shadow-[0_5px_30px_rgba(234,56,142,0.8)] transition-all active:scale-95 group/btn"
              >
                {/* Shimmer Layer */}
                <div className="absolute inset-0 bg-shimmer pointer-events-none opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
                <span className="relative z-10">AI STUDIO ✨</span>
              </button>
            ) : (
                <div className="w-full bg-white/40 backdrop-blur-md text-[#1F0A24]/40 text-[8px] font-black uppercase tracking-widest py-4 rounded-[1.5rem] text-center border border-white/40 italic">
                  Not Previewable 💅
                </div>
            )}
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col space-y-4">
        <div className="flex justify-between items-start">
          <div className="min-w-0">
             <h3 className="font-black text-white text-xl line-clamp-1 leading-tight">{product.name}</h3>
             <div className="flex items-center space-x-2 mt-1">
                <span className="text-xs font-black text-brand-pink drop-shadow-[0_0_8px_rgba(234,56,142,0.8)]">★ {product.rating}</span>
                <span className="text-[10px] font-bold text-gray-400">({product.reviewsCount} reviews)</span>
             </div>
          </div>
          <span className="text-xl font-black text-white drop-shadow-md">₹{product.price}</span>
        </div>
        
        <div className="flex items-center justify-between pt-2">
           <span className="text-[10px] uppercase font-black tracking-[0.2em] text-brand-pink-light bg-brand-pink/10 px-3 py-1 rounded-full border border-brand-pink/20">
            {product.category}
           </span>
           {!isService ? (
             <div className="relative group/tooltip">
               <button 
                  onClick={handleAddToCart}
                  disabled={isAdmin}
                  className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                    isAdmin 
                      ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                      : 'bg-white text-brand-black hover:bg-brand-pink hover:text-white hover:shadow-[0_0_20px_rgba(234,56,142,0.6)]'
                  } ${isBouncing ? 'nav-bounce' : ''}`}
               >
                {isAdmin ? 'Admin View' : 'Add to Bag'}
              </button>
              {isAdmin && (
                <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-900 text-white text-[10px] rounded-lg pointer-events-none opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-2xl font-bold">
                  Managing Mood... 💅
                </div>
              )}
             </div>
           ) : (
             <button 
                onClick={(e) => { e.stopPropagation(); Swal.fire('Booking ✨', 'Redirecting to calendar...', 'success'); }}
                className="bg-white border border-[#A6C1EE] text-[#A6C1EE] px-6 py-2 text-[10px] font-black uppercase tracking-[0.2em] rounded-full hover:bg-[#A6C1EE] hover:text-white transition-all shadow-sm"
             >
              Book Now
            </button>
           )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
