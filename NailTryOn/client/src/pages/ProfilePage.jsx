import React, { useState, useEffect } from 'react';
import ProfileShimmer from '../components/shimmers/ProfileShimmer';
import { User, LogOut, ChevronRight, Package, MapPin, CreditCard, Camera } from 'lucide-react';

const ProfilePage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <ProfileShimmer />;

  const menuItems = [
    { icon: <Package size={22}/>, label: "Your Nail Wardrobe", status: "2 Active Tracking" },
    { icon: <MapPin size={22}/>, label: "Saved Locations", status: "HSR Layout, Home" },
    { icon: <CreditCard size={22}/>, label: "Aura Wallets", status: "₹240 Credits Available" },
  ];

  return (
    <div className="p-6 py-20 animate-in zoom-in-95 duration-500 max-w-2xl mx-auto lg:p-12">
      <div className="text-center mb-16 relative">
        <div className="w-44 h-44 bg-gradient-to-br from-pink-50 to-purple-50 rounded-full mx-auto mb-8 flex items-center justify-center text-pink-300 border-[10px] border-white shadow-2xl relative group cursor-pointer transition-transform hover:rotate-3">
           <User size={90} strokeWidth={1} />
           <div className="absolute bottom-1 right-3 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-pink-50 text-pink-400 hover:bg-pink-400 hover:text-white transition-all scale-100 group-hover:scale-110">
              <Camera size={20} />
           </div>
        </div>
        <h1 className="text-4xl font-black text-gray-900 leading-none uppercase tracking-tighter italic">Jiya Sharma</h1>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.5em] mt-3 italic opacity-60">Elite Member ✨ Est. 2024</p>
      </div>

      <div className="space-y-5">
        {menuItems.map((item, idx) => (
          <button key={idx} className="w-full group p-8 bg-white border border-pink-50 rounded-[3rem] flex items-center gap-10 hover:bg-pink-50/40 transition-all shadow-sm hover:shadow-2xl hover:shadow-pink-100/40">
            <div className="w-16 h-16 bg-gray-50 rounded-[1.5rem] flex items-center justify-center text-gray-400 group-hover:text-pink-500 group-hover:bg-white transition-all shadow-inner group-hover:shadow-pink-100 group-hover:rotate-6">
              {item.icon}
            </div>
            <div className="text-left flex-1">
              <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest leading-none mb-2">{item.label}</p>
              <p className="text-base font-bold text-gray-800 tracking-tight italic">{item.status}</p>
            </div>
            <ChevronRight className="text-gray-200 group-hover:text-pink-400 transition-colors group-hover:translate-x-2 duration-300" />
          </button>
        ))}
        
        <button className="w-full mt-10 p-8 bg-rose-50 text-rose-500 rounded-[3rem] font-black text-[11px] uppercase tracking-[0.4em] flex items-center justify-center gap-5 hover:bg-rose-100 transition-all border border-rose-100 shadow-xl shadow-rose-100/30 group">
          <LogOut size={22} className="group-hover:rotate-180 transition-transform duration-500" /> End Current Session
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
