import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orderService';
import OrderHistoryCard from '../components/OrderHistoryCard';
import { AiOutlineLogout, AiOutlineHome, AiOutlineMail, AiOutlineHeart, AiOutlineShopping } from 'react-icons/ai';
import Swal from 'sweetalert2';

const Profile = () => {
  const { user, userData, logout, saveAddress, loading: authLoading } = useAuth();
  const [address, setAddress] = useState(userData?.address || '');
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      Swal.fire({
        icon: 'warning',
        title: 'Sign in to access profile 💅✨',
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (user) {
        try {
          const token = await user.getIdToken();
          const data = await orderService.getUserOrders(token);
          setOrders(data);
        } catch (err) {
          console.error('Fetch Orders Error:', err);
        } finally {
          setOrdersLoading(false);
        }
      }
    };
    fetchOrders();
  }, [user]);

  useEffect(() => {
    if (userData?.address) setAddress(userData.address);
  }, [userData]);

  const handleSaveAddress = async () => {
    await saveAddress(address);
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-brand-dark flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-brand-pink border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark p-6 md:p-12 pb-24">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* User Bio Card */}
          <div className="lg:col-span-1 bg-white/5 backdrop-blur-2xl p-8 rounded-[40px] border border-white/10 shadow-2xl flex flex-col items-center text-center">
            <div className="w-32 h-32 bg-gradient-to-tr from-brand-pink to-brand-pink-light rounded-full flex items-center justify-center text-5xl font-black text-white shadow-[0_0_20px_rgba(234,56,142,0.6)] mb-6 border-4 border-white/20">
              {userData?.displayName?.[0] || user.email[0].toUpperCase()}
            </div>
            <h1 className="text-3xl font-black text-white italic drop-shadow-md">Hello, {userData?.displayName || 'Glamourist'}!</h1>
            <p className="text-gray-400 font-medium mt-1">Welcome back to your sanctuary ✨</p>
            
            <div className="w-full mt-8 space-y-4">
              <div className="flex items-center gap-4 p-4 bg-black/40 rounded-2xl border border-white/10">
                <AiOutlineMail className="text-brand-pink" size={20} />
                <div className="text-left">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Email</p>
                  <p className="text-sm font-bold text-white truncate">{user.email}</p>
                </div>
              </div>
              <button 
                onClick={logout}
                className="w-full flex items-center justify-center gap-2 bg-red-900/20 text-red-400 py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-red-900/40 transition-all active:scale-95 border border-red-500/20"
              >
                <AiOutlineLogout size={16} />
                Logout
              </button>
            </div>
          </div>

          {/* Address & Stats Section */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white/5 backdrop-blur-2xl p-8 rounded-[40px] border border-white/10 shadow-2xl h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-brand-pink/20 rounded-xl flex items-center justify-center">
                  <AiOutlineHome className="text-brand-pink" size={22} />
                </div>
                <h2 className="text-xl font-black text-white italic">Shipping Address</h2>
              </div>
              
              <div className="space-y-4">
                <textarea 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="No address saved yet. Where should we send your glow-kits? 🏠"
                  className="w-full h-32 bg-black/40 border border-white/10 rounded-[24px] p-6 text-sm font-medium outline-none focus:border-brand-pink transition-all resize-none placeholder:text-gray-600 text-white"
                ></textarea>
                <button 
                  onClick={handleSaveAddress}
                  className="bg-brand-pink text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-[0_4px_0_rgb(160,20,80)] hover:brightness-110 active:scale-95 transition-all"
                >
                  Save Address ✨
                </button>
              </div>

              {/* Mini Stats */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="p-6 bg-white/5 rounded-[32px] border border-white/10 group hover:border-brand-pink/30 transition-all">
                  <AiOutlineHeart className="text-brand-pink mb-2" size={24} />
                  <p className="text-2xl font-black text-white">12</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Favorite Nails</p>
                </div>
                <div className="p-6 bg-white/5 rounded-[32px] border border-white/10 group hover:border-brand-pink/30 transition-all">
                  <AiOutlineShopping className="text-brand-pink-light mb-2" size={24} />
                  <p className="text-2xl font-black text-white">{orders.length}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Orders</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order History Section */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <h2 className="text-4xl font-black text-white tracking-tight italic">Your Orders 📦</h2>
              <p className="text-gray-400 font-medium">Track your past glam moments ✨</p>
            </div>
            {orders.length > 0 && <span className="text-brand-pink font-black text-sm">{orders.length} orders total</span>}
          </div>

          {ordersLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-64 bg-white/5 rounded-[32px] animate-pulse border border-white/5"></div>
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-white/5 backdrop-blur-xl p-12 rounded-[40px] border border-white/10 text-center">
              <div className="w-20 h-20 bg-brand-pink/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <AiOutlineShopping className="text-brand-pink" size={40} />
              </div>
              <h3 className="text-xl font-black text-white italic mb-2">No orders yet 💔</h3>
              <p className="text-gray-400 mb-8 font-medium">Your collection is waiting to be started!</p>
              <button 
                onClick={() => navigate('/')}
                className="bg-brand-pink text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-[0_4px_0_rgb(160,20,80)] active:scale-95 transition-all"
              >
                Start Shopping 💅
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {orders.map(order => (
                <OrderHistoryCard key={order._id} order={order} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
