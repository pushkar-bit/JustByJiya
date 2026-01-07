import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ChevronRight, CreditCard, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartItemCard from '../components/Cart/CartItemCard';
import Swal from 'sweetalert2';

const Cart = () => {
  const { cart, loading, cartCount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const subtotal = cart.total;
  const tax = Math.round(subtotal * 0.05);
  const shipping = subtotal > 0 ? 49 : 0;
  const total = subtotal + tax + shipping;

  const handleCheckout = () => {
    if (!user) {
      Swal.fire({
        icon: 'info',
        title: 'Login Required 💖',
        text: 'Please login to checkout your premium nail haul!',
        showCancelButton: true,
        confirmButtonText: 'Login Now',
        confirmButtonColor: '#f3a683',
        cancelButtonText: 'Stay as Guest',
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/login', { state: { from: '/checkout' } });
        }
      });
      return;
    }
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-dark pt-24 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-pink/30 border-t-brand-pink rounded-full animate-spin"></div>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center p-6 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative mb-8"
        >
          <div className="w-40 h-40 bg-white/5 rounded-full flex items-center justify-center border border-white/10 shadow-[0_0_30px_rgba(234,56,142,0.2)]">
            <ShoppingBag size={80} className="text-brand-pink" />
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -top-2 -right-2 text-4xl"
          >
            💔
          </motion.div>
        </motion.div>
        
        <h2 className="text-3xl font-black text-white mb-2 drop-shadow-md">Your cart is lonely</h2>
        <p className="text-gray-400 mb-8 max-w-xs">
          Add some magic to your life with our exclusive nail designs! ✨
        </p>
        
        <Link 
          to="/" 
          className="bg-brand-pink text-white px-10 py-4 rounded-2xl font-black shadow-[0_0_15px_rgba(234,56,142,0.4)] hover:shadow-[0_0_25px_rgba(234,56,142,0.6)] hover:scale-105 transition-all"
        >
          SHOP COLLECTION
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark pb-32 pt-24">
      <div className="container px-4">
        <div className="flex items-center gap-4 mb-10">
          <button 
            onClick={() => navigate(-1)} 
            className="w-12 h-12 bg-white/5 backdrop-blur-xl rounded-full flex items-center justify-center hover:bg-brand-pink hover:text-white transition-all shadow-lg border border-white/10 text-white"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-4xl font-black text-white tracking-tight drop-shadow-lg">Your Bag <span className="text-brand-pink">({cartCount})</span></h1>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-12 items-start">
          {/* Item List */}
          <div className="lg:col-span-2 space-y-6 w-full">
            <AnimatePresence mode="popLayout">
              {cart.items.map((item) => (
                <CartItemCard key={item.productId} item={item} />
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="w-full lg:sticky lg:top-24">
            <div className="bg-white/40 backdrop-blur-3xl rounded-[3rem] p-8 shadow-2xl border border-white">
              <h2 className="text-2xl font-black text-[#1F0A24] mb-8">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#1F0A24]">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Tax (5%)</span>
                  <span className="font-bold text-[#1F0A24]">₹{tax}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-medium border-b border-white/50 pb-4">
                  <span>Shipping</span>
                  <span className="font-bold text-green-500">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between items-end pt-4">
                  <span className="text-lg font-black text-[#1F0A24]">Total</span>
                  <span className="text-4xl font-black text-[#FBC2EB] tracking-tighter">₹{total}</span>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleCheckout}
                  className="w-full py-5 bg-gradient-to-r from-[#FBC2EB] to-[#A6C1EE] text-white rounded-[2rem] font-black text-xl flex items-center justify-center gap-2 shadow-xl shadow-pink-100/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Checkout Now 💸
                  <ChevronRight size={20} />
                </button>
                
                <p className="text-[10px] text-center text-gray-400 font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                  <CreditCard size={12} className="text-[#FBC2EB]" />
                  Verified & Secure
                </p>
              </div>
            </div>

            <button
              onClick={clearCart}
              className="w-full mt-6 text-gray-400 hover:text-red-400 transition-colors text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2"
            >
              Empty Bag 🗑️
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Checkout (Only on small screens) */}
      <div className="fixed bottom-24 left-0 right-0 p-4 lg:hidden z-50 pointer-events-none">
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="container pointer-events-auto"
          >
            <button
              onClick={handleCheckout}
              className="w-full py-4 bg-white/60 backdrop-blur-3xl rounded-[2rem] border border-white shadow-2xl flex items-center justify-between px-8"
            >
              <div className="text-left">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Total Amount</p>
                <p className="text-2xl font-black text-[#FBC2EB] leading-none">₹{total}</p>
              </div>
              <div className="flex items-center gap-2 bg-[#FBC2EB] text-white px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-widest shadow-lg">
                Final Step <ChevronRight size={14} />
              </div>
            </button>
          </motion.div>
      </div>
    </div>
  );
};

export default Cart;
