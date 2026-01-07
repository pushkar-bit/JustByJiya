import React from 'react';
import { AiOutlineArrowRight, AiOutlineTag } from 'react-icons/ai';

const OrderSummary = ({ subtotal, onCheckout, isCartEmpty }) => {
  const tax = Math.round(subtotal * 0.1);
  const delivery = 0; // Free delivery
  const total = subtotal + tax + delivery;

  return (
    <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-[40px] border border-white shadow-2xl sticky top-24">
      <h2 className="text-2xl font-black text-gray-800 mb-8 italic">Order Summary</h2>
      
      <div className="space-y-4 mb-8">
        <div className="flex justify-between text-gray-500 font-medium">
          <span className="text-sm">Subtotal</span>
          <span className="font-bold">₹{subtotal}</span>
        </div>
        <div className="flex justify-between text-gray-500 font-medium">
          <span className="text-sm">Estimated Tax (10%)</span>
          <span className="font-bold">₹{tax}</span>
        </div>
        <div className="flex justify-between text-gray-500 font-medium">
          <span className="text-sm">Delivery</span>
          <span className="text-green-500 font-black uppercase text-[10px] tracking-widest bg-green-50 px-2 py-0.5 rounded-md">Free</span>
        </div>
        
        {/* Promo Code Placeholder */}
        <div className="pt-4">
          <div className="relative">
            <AiOutlineTag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Promo Code" 
              className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl py-3 pl-11 pr-4 text-xs font-bold uppercase tracking-widest outline-none focus:border-pink-200 transition-all"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase tracking-widest text-pink-500 hover:text-pink-600">Apply</button>
          </div>
        </div>

        <div className="h-px bg-gray-100 my-6"></div>
        
        <div className="flex justify-between items-end mb-2">
          <span className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px]">Grand Total</span>
          <span className="text-4xl font-black text-pink-600 tracking-tighter">₹{total}</span>
        </div>
      </div>

      <button 
        onClick={onCheckout}
        disabled={isCartEmpty}
        className={`w-full py-5 rounded-[28px] flex items-center justify-center space-x-3 font-black uppercase tracking-[0.2em] text-[10px] shadow-xl transition-all active:scale-95 group ${
          isCartEmpty 
            ? 'bg-gray-100 text-gray-300 cursor-not-allowed' 
            : 'bg-gradient-to-tr from-pink-500 to-purple-500 text-white shadow-pink-200/50 hover:shadow-pink-300/50 hover:scale-[1.02]'
        }`}
      >
        <span>Proceed to Checkout 💖</span>
        <AiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
      </button>

      <p className="mt-8 text-center text-[10px] text-gray-300 font-bold uppercase tracking-widest">
        Secure checkout powered by Stripe
      </p>

      <div className="mt-6 flex justify-center gap-4 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
        <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4" alt="Visa" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-4" alt="Mastercard" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4" alt="Paypal" />
      </div>
    </div>
  );
};

export default OrderSummary;
