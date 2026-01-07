import React, { useState, useEffect } from 'react';
import ReviewsShimmer from '../components/shimmers/ReviewsShimmer';
import { Star, MessageCircleQuote, CheckCircle2 } from 'lucide-react';

const ReviewsPage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <ReviewsShimmer />;

  return (
    <div className="p-6 md:p-12 animate-in fade-in duration-500 lg:max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
        <div>
           <h1 className="text-5xl md:text-8xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-4 italic">Glow Board</h1>
           <p className="font-black text-pink-500 uppercase text-xs tracking-[0.35em] flex items-center gap-2 italic ml-1">
            <Star fill="currentColor" size={16} /> Community Trusted Testimonials
           </p>
        </div>
        <button className="px-12 py-5 bg-gray-900 text-white rounded-[2.5rem] font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:-translate-y-2 hover:bg-black transition-all shadow-pink-200">
          Write Your Report
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {[1, 2, 3, 4, 5, 6].map(idx => (
          <div key={idx} className="p-10 bg-white border border-pink-50 rounded-[4rem] shadow-sm relative group hover:shadow-2xl hover:shadow-pink-100 transition-all duration-700">
            <MessageCircleQuote className="absolute top-10 right-12 text-pink-50/50 group-hover:text-pink-100 transition-colors" size={60} />
            
            <div className="flex items-center gap-5 mb-10">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full border-4 border-white shadow-xl flex-shrink-0"></div>
              <div>
                <p className="font-black text-gray-800 text-sm tracking-tight uppercase italic">Aura Member #{idx}</p>
                <div className="flex text-amber-400 mt-1"><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor" /></div>
              </div>
            </div>

            <p className="text-gray-500 font-medium italic leading-relaxed text-sm md:text-base selection:bg-pink-50 selection:text-pink-500">
              "The finish is unbelievable. They look exactly like high-end extensions from my local studio but took me only 10 minutes to apply. Best investment for my weekend vibe!"
            </p>

            <div className="mt-8 pt-8 border-t border-pink-50 flex justify-between items-center text-emerald-500">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest italic leading-none">
                    <CheckCircle2 size={14} /> Verified Order
                </div>
                <span className="text-[10px] font-black text-gray-200 uppercase tracking-[0.2em] italic">#PRO0{idx}</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-20 text-center p-20 bg-pink-50/30 rounded-[5rem] border border-pink-50">
         <h2 className="text-2xl font-black text-pink-400 uppercase tracking-tighter mb-4 italic">Ready to Glow?</h2>
         <p className="text-gray-400 text-sm font-medium mb-10 max-w-sm mx-auto">Join 15,000+ happy goddesses who swapped salons for aura sets.</p>
         <button className="px-10 py-5 bg-white text-pink-500 border-2 border-pink-100 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-pink-500 hover:text-white hover:border-pink-500 transition-all shadow-lg shadow-pink-100">Browse Best Sellers</button>
      </div>
    </div>
  );
};

export default ReviewsPage;
