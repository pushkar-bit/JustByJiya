import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Star, Heart, ShoppingBag, User } from 'lucide-react';

const DesktopSidebar = () => {
  const links = [
    { to: '/', icon: <Home size={20} />, label: 'Home' },
    { to: '/reviews', icon: <Star size={20} />, label: 'Reviews' },
    { to: '/favorites', icon: <Heart size={20} />, label: 'Favorites' },
    { to: '/cart', icon: <ShoppingBag size={20} />, label: 'Shopping Bag' },
    { to: '/profile', icon: <User size={20} />, label: 'My Account' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-72 h-screen sticky top-0 left-0 bg-white border-r border-pink-50 px-8 py-10 z-50 overflow-y-auto">
      <div className="mb-14 px-4">
        <h1 className="text-2xl font-black tracking-tighter text-pink-500 italic flex items-center gap-2 uppercase">
          <div className="w-8 h-8 bg-pink-400 rounded-xl shadow-lg shadow-pink-200" /> NAILTRYON
        </h1>
      </div>
      
      <nav className="flex-1 space-y-4">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-4 px-6 py-4 rounded-[1.5rem] font-black transition-all duration-300 ${
                isActive 
                  ? 'bg-gradient-to-r from-pink-50 to-purple-50 text-pink-500 shadow-sm shadow-pink-100 border border-pink-100' 
                  : 'text-gray-400 hover:bg-pink-50/20 hover:text-pink-300'
              }`
            }
          >
            {link.icon}
            <span className="text-sm tracking-wide">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto p-6 bg-gradient-to-br from-[#FFD1DC] via-[#E6E6FA] to-[#B3E5FC] rounded-[2.5rem] text-pink-600 shadow-xl shadow-pink-50 border border-white">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-1">Elite Access</p>
        <p className="text-sm font-bold leading-tight">Try 500+ premium nail sets in AR!</p>
        <button className="mt-5 w-full py-3 bg-white text-pink-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-md">
          Open Studio
        </button>
      </div>
    </aside>
  );
};

export default DesktopSidebar;
