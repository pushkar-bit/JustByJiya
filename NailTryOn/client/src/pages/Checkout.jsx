import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, User, ShoppingBag, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import Swal from 'sweetalert2';

const Checkout = () => {
  const { cart, cartCount, clearCart } = useCart();
  const { user, userData } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [address, setAddress] = useState(userData?.address || '');
  const [phone, setPhone] = useState('');
  const [fullName, setFullName] = useState(userData?.displayName || '');

  const subtotal = cart.total;
  const tax = Math.round(subtotal * 0.05);
  const shipping = subtotal > 0 ? 49 : 0;
  const total = subtotal + tax + shipping;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!address || !phone || !fullName) {
      Swal.fire({ icon: 'warning', title: 'Details Required', text: 'Please fill in all delivery information.' });
      return;
    }

    setLoading(true);
    try {
      const token = await user.getIdToken();
      const orderData = {
        items: cart.items,
        totalAmount: total,
        shippingAddress: {
          address,
          city: 'N/A', // Simplified for now
          pincode: 'N/A'
        }
      };

      await axios.post('/api/orders/create', orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Cart is cleared by backend, but we also clear local if any
      await clearCart();
      
      Swal.fire({
        icon: 'success',
        title: 'Order Confirmed! 💅✨',
        text: 'Your nails are on their way to greatness.',
        timer: 3000,
        showConfirmButton: false
      });

      navigate('/order-success');
    } catch (err) {
      console.error(err);
      Swal.fire({ icon: 'error', title: 'Order Failed', text: 'Something went wrong while placing your order.' });
    } finally {
      setLoading(false);
    }
  };

  if (cartCount === 0) {
    return (
      <div className="min-h-screen pt-24 bg-brand-dark flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white/5 backdrop-blur-3xl rounded-[3rem] p-12 text-center border border-white/10 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-4">Your bag is empty</h2>
          <p className="text-gray-400 mb-8">Looks like you haven't added any vibe to your cart yet.</p>
          <button 
            onClick={() => navigate('/')}
            className="bg-brand-pink text-white px-8 py-3 rounded-xl font-bold hover:brightness-110 transition-all shadow-lg shadow-brand-pink/20"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark pb-32 pt-24">
      <div className="container px-4">
        <div className="flex items-center gap-4 mb-10">
          <button 
            onClick={() => navigate(-1)} 
            className="w-12 h-12 bg-white/5 backdrop-blur-xl rounded-full flex items-center justify-center hover:bg-white/10 transition-all shadow-sm border border-white/10"
          >
            <ArrowLeft size={20} className="text-white" />
          </button>
          <h1 className="text-4xl font-black text-white tracking-tight drop-shadow-md">Secure <span className="text-brand-pink">Checkout</span></h1>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 items-start">
          {/* Delivery Form */}
          <div className="space-y-8 w-full">
            <div className="bg-white/5 backdrop-blur-3xl rounded-[3rem] p-8 shadow-2xl border border-white/10">
              <h2 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
                <MapPin className="text-brand-pink" />
                Where should we glow? 📍
              </h2>
              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] pl-4 flex items-center gap-2">
                    <User size={12} className="text-brand-pink" /> Full Name
                  </label>
                  <input 
                    type="text" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-black/40 border border-white/10 rounded-[1.5rem] p-5 text-white font-medium focus:ring-2 focus:ring-brand-pink transition-all outline-none placeholder:text-gray-600"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] pl-4 flex items-center gap-2">
                    <Phone size={12} className="text-brand-pink" /> Phone Number
                  </label>
                  <input 
                    type="tel" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91"
                    className="w-full bg-black/40 border border-white/10 rounded-[1.5rem] p-5 text-white font-medium focus:ring-2 focus:ring-brand-pink transition-all outline-none placeholder:text-gray-600"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] pl-4 flex items-center gap-2">
                    <MapPin size={12} className="text-brand-pink" /> Complete Address
                  </label>
                  <textarea 
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Where are you located?"
                    className="w-full bg-black/40 border border-white/10 rounded-[1.5rem] p-5 text-white font-medium focus:ring-2 focus:ring-brand-pink transition-all h-32 resize-none outline-none placeholder:text-gray-600"
                  />
                </div>
              </form>
            </div>

            <div className="bg-white/5 backdrop-blur-3xl rounded-[3rem] p-8 shadow-xl border border-white/10">
              <h2 className="text-xl font-black text-white mb-6 flex items-center gap-3">
                {/* Fixed incorrect import reference for CreditCard if needed, assuming ShoppingBag used elsewhere or just text */}
                <ShoppingBag className="text-brand-pink" />
                Payment & Billing
              </h2>
              <div className="p-6 bg-brand-pink/10 rounded-[2rem] border border-brand-pink/20 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand-pink rounded-full flex items-center justify-center text-white shadow-sm">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <span className="font-black text-white text-sm block">Cash on Delivery</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Safe & Reliable</span>
                  </div>
                </div>
                <span className="text-[10px] bg-brand-pink text-white px-4 py-1.5 rounded-full font-black tracking-widest shadow-sm">ACTIVE</span>
              </div>
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="w-full">
            <div className="bg-white/5 backdrop-blur-3xl rounded-[3rem] p-10 shadow-2xl border border-white/10 lg:sticky lg:top-24">
              <h2 className="text-2xl font-black text-white mb-10 flex items-center gap-3">
                <ShoppingBag className="text-brand-pink" />
                Order Summary
              </h2>
              
              <div className="space-y-6 max-h-[15rem] overflow-y-auto mb-10 pr-4 scrollbar-hide">
                {cart.items.map((item) => (
                  <div key={item.productId} className="flex items-center gap-4 group">
                    <div className="w-16 h-16 rounded-[1.5rem] overflow-hidden shadow-sm flex-shrink-0 bg-white/5">
                      <img src={item.imageURL} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-black text-white truncate text-sm leading-tight">{item.title}</p>
                      <p className="text-xs text-brand-pink font-bold mt-1">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-black text-white text-sm">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 border-t border-white/10 pt-8 mb-10">
                <div className="flex justify-between text-gray-400 text-xs font-black uppercase tracking-widest">
                  <span>Subtotal</span>
                  <span className="text-white">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-400 text-xs font-black uppercase tracking-widest">
                  <span>GST (5%)</span>
                  <span className="text-white">₹{tax}</span>
                </div>
                <div className="flex justify-between text-gray-400 text-xs font-black uppercase tracking-widest">
                  <span>Shipping</span>
                  <span className="text-brand-pink">FREE</span>
                </div>
                <div className="flex justify-between items-end pt-4">
                  <span className="text-lg font-black text-white">Grand Total</span>
                  <span className="text-4xl font-black text-brand-pink tracking-tighter drop-shadow-[0_0_10px_rgba(234,56,142,0.5)]">₹{total}</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className={`w-full py-6 rounded-[2.5rem] font-black text-xl flex items-center justify-center gap-3 transition-all shadow-2xl ${
                  loading 
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                    : 'bg-brand-pink text-white hover:brightness-110 shadow-[0_0_30px_rgba(234,56,142,0.4)]'
                }`}
              >
                {loading ? 'PROCESSING...' : 'Place Secure Order'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
