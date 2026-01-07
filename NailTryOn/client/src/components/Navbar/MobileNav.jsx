import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Star, Heart, ShoppingBag, User } from 'lucide-react';

const MobileNav = () => {
  const links = [
    { to: '/', icon: <Home size={22} />, label: 'Home' },
    { to: '/reviews', icon: <Star size={22} />, label: 'Reviews' },
    { to: '/favorites', icon: <Heart size={22} />, label: 'Favs' },
    { to: '/cart', icon: <ShoppingBag size={22} />, label: 'Cart' },
    { to: '/profile', icon: <User size={22} />, label: 'Me' },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 w-full px-4 pb-4 z-50">
      <nav className="h-[60px] bg-white/70 backdrop-blur-xl border border-pink-100 rounded-[2rem] shadow-lg shadow-pink-100/50 flex items-center justify-around px-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center space-y-1 transition-all duration-300 px-4 py-1 rounded-[1.5rem] ${
                isActive 
                  ? 'text-pink-500 scale-110 drop-shadow-[0_0_8px_rgba(244,114,182,0.3)]' 
                  : 'text-gray-400 hover:text-pink-300'
              }`
            }
          >
            {link.icon}
            <span className="text-[10px] font-black uppercase tracking-tight">{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default MobileNav;
