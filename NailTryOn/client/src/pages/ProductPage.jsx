import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductShimmer from '../components/shimmers/ProductShimmer';
import { ChevronLeft, ShoppingBag, Heart, Star, Sparkles } from 'lucide-react';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <ProductShimmer />;

  return (
    <div className="p-6 md:p-16 animate-in fade-in duration-500 lg:max-w-6xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="mb-10 flex items-center gap-2 text-gray-300 font-black hover:text-pink-500 transition-colors uppercase text-[10px] tracking-[0.3em]"
      >
        <ChevronLeft size={16} /> Back to Collection
      </button>

      <div className="flex flex-col lg:flex-row gap-16">
        <div className="lg:w-1/2 group">
          <div className="aspect-square bg-white rounded-[4rem] overflow-hidden shadow-2xl shadow-pink-100 border border-pink-50 p-6 relative">
             <div className="absolute top-8 left-8 z-10 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-pink-500 border border-pink-100 italic shadow-sm">
                <Sparkles size={12} /> Best Seller
             </div>
            <img 
              src="https://images.unsplash.com/photo-1582201957420-8712332e0e63?w=800"
              className="w-full h-full object-cover rounded-[3rem] transition-transform duration-700 group-hover:scale-110"
              alt="Elite Nail Set"
            />
          </div>
        </div>

        <div className="lg:w-1/2 flex flex-col justify-center space-y-10">
          <div>
            <div className="flex items-center gap-1 text-amber-400 mb-3">
              <Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" />
              <span className="text-[10px] font-black text-gray-300 ml-3 uppercase tracking-widest">2,400+ Trusted Reviews</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter mb-2 uppercase italic leading-none">Ocean Drift #{id}</h1>
            <p className="text-3xl font-black text-pink-500 drop-shadow-sm">₹1,299.00</p>
          </div>

          <p className="text-gray-500 font-medium leading-relaxed italic border-l-4 border-pink-100 pl-6 text-sm md:text-base">
            Hand-painted with premium Japanese gel, the Ocean Drift collection brings the tranquility of coastal mornings to your fingertips. Features a unique triple-gloss UV finish for 21-day wear.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 pt-4">
            <button className="flex-1 py-6 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-xl shadow-pink-200 hover:scale-[1.03] active:scale-95 transition-all flex items-center justify-center gap-4">
              <ShoppingBag size={22}/> Move to Shopping Bag
            </button>
            <button className="p-6 border-2 border-pink-100 text-pink-500 rounded-[2rem] hover:bg-pink-50 transition-all shadow-lg shadow-pink-50 active:scale-90">
              <Heart size={28} />
            </button>
          </div>
          
          <div className="grid grid-cols-3 gap-6 pt-10 border-t border-pink-50 uppercase font-black text-[9px] tracking-widest text-gray-300 text-center">
             <div><p className="text-gray-900 text-[11px] mb-1">Reusable</p> Yes (5x)</div>
             <div className="border-x border-pink-50"><p className="text-gray-900 text-[11px] mb-1">Application</p> 10 Mins</div>
             <div><p className="text-gray-900 text-[11px] mb-1">Fit</p> Custom Sized</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
