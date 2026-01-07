import React, { useState, useEffect } from 'react';
import CartShimmer from '../components/shimmers/CartShimmer';
import { ShoppingBag, ArrowRight, Trash2, ShieldCheck, Truck } from 'lucide-react';

const CartPage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <CartShimmer />;

  return (
    <div className="p-6 lg:p-12 animate-in slide-in-from-right-10 duration-700">
      <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-14 uppercase tracking-tighter flex items-center gap-5">
        Shopping Bag <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center text-pink-500 shadow-sm"><ShoppingBag size={24} /></div>
      </h1>

      <div className="flex flex-col xl:flex-row gap-20">
        <div className="flex-1 space-y-8">
          {[1, 2].map(item => (
            <div key={item} className="p-8 bg-white rounded-[3.5rem] border border-pink-50 shadow-sm flex flex-col sm:flex-row gap-10 items-center group transition-all hover:shadow-2xl hover:shadow-pink-100/30">
              <div className="w-40 h-40 bg-pink-50 rounded-[2.5rem] overflow-hidden shadow-inner flex-shrink-0 relative">
                <img src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400" className="w-full h-full object-cover p-1 rounded-[2.5rem]" alt="Cart Item" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-2xl font-black text-gray-800 tracking-tight italic uppercase">Champagne Glaze</h3>
                <p className="text-gray-400 text-xs font-bold uppercase mt-1 tracking-[0.2em]">Custom Sized: S/M</p>
                <div className="mt-8 flex flex-wrap justify-center sm:justify-start gap-6 items-center">
                   <div className="px-5 py-2 bg-gray-50 rounded-full flex gap-6 font-black text-sm border border-gray-100 shadow-inner">
                      <button className="hover:text-pink-500 transition-colors">-</button>
                      <span className="w-4 text-center">1</span>
                      <button className="hover:text-pink-500 transition-colors">+</button>
                   </div>
                   <p className="text-2xl font-black text-pink-500 italic">₹899.00</p>
                </div>
              </div>
              <button className="p-5 text-gray-300 hover:text-rose-400 hover:bg-rose-50 rounded-2xl transition-all self-center md:self-auto"><Trash2 size={24}/></button>
            </div>
          ))}
          
          <div className="p-8 border-2 border-dashed border-pink-100 rounded-[3rem] flex items-center justify-between text-pink-300 font-bold italic text-sm px-12">
             <div className="flex items-center gap-3"><Truck size={20} /> Standard Shipping</div>
             <span className="uppercase text-[10px] tracking-widest font-black text-emerald-400">Arrives in 3-5 days</span>
          </div>
        </div>

        <div className="xl:w-96">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[4rem] text-white shadow-2xl sticky top-8">
            <h3 className="text-lg font-black uppercase tracking-[0.4em] mb-12 border-b border-white/10 pb-6 opacity-70">Bag Summary</h3>
            <div className="space-y-6 mb-12 font-black uppercase text-[10px] tracking-widest opacity-60 italic">
               <div className="flex justify-between"><span>Items subtotal</span><span>₹1,798</span></div>
               <div className="flex justify-between"><span>Gift Wrapping</span><span className="text-emerald-400">FREE</span></div>
               <div className="flex justify-between text-2xl font-black pt-8 border-t border-white/10 opacity-100 !tracking-tighter !not-italic">
                <span className="text-xs self-center tracking-[0.5em] opacity-50">FINAL TOTAL</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 animate-pulse">₹1,798</span>
              </div>
            </div>
            
            <button className="w-full py-7 bg-gradient-to-r from-pink-400 to-purple-400 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-4 hover:scale-[1.03] active:scale-95 transition-all shadow-xl shadow-pink-900/60 group">
              Confirm & Pay <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
            
            <div className="mt-12 flex flex-col items-center gap-4 opacity-30">
               <ShieldCheck size={40} strokeWidth={1} />
               <p className="text-[9px] text-center uppercase tracking-[0.3em] font-black">Secure Checkout & 100% Aura Guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
