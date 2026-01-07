import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  HiOutlineHome, HiHome,
  HiOutlineStar, HiStar,
  HiOutlineHeart, HiHeart,
  HiOutlineShoppingCart, HiShoppingCart,
  HiOutlineUser, HiUser,
  HiOutlineLogout, HiOutlineViewGrid,
  HiOutlineCamera,
  HiOutlineLightBulb, HiLightBulb,
  HiOutlineFire, HiFire
} from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, userData, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const { favoritesCount } = useFavorites();
  const [activeTab, setActiveTab] = useState('/');
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setActiveTab(location.pathname);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const desktopNavItems = [
    { path: '/', icon: HiOutlineHome, activeIcon: HiHome, label: 'Home' },
    { path: '/explore', icon: HiOutlineFire, activeIcon: HiFire, label: 'Explore' },
    { path: '/try-on-3d', icon: HiOutlineCamera, activeIcon: HiOutlineCamera, label: 'Try On' },
    { path: '/ai-picks', icon: HiOutlineLightBulb, activeIcon: HiLightBulb, label: 'AI Picks' },
    { path: '/cart', icon: HiOutlineShoppingCart, activeIcon: HiShoppingCart, label: 'Cart', count: cartCount },
  ];

  const mobileNavItems = [
    { path: '/', icon: HiOutlineHome, activeIcon: HiHome, label: 'Home' },
    { path: '/explore', icon: HiOutlineFire, activeIcon: HiFire, label: 'Explore' },
    { path: '/try-on-3d', icon: HiOutlineCamera, activeIcon: HiOutlineCamera, label: 'Try On' },
    { path: '/cart', icon: HiOutlineShoppingCart, activeIcon: HiShoppingCart, label: 'Cart', count: cartCount },
    { path: '/profile', icon: HiOutlineUser, activeIcon: HiUser, label: 'Profile' },
  ];

  const handleLogout = async () => {
    await logout();
    setShowDropdown(false);
    navigate('/');
  };

  return (
    <>
      {/* Mobile Bottom Navbar */}
      <nav className="fixed bottom-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-2xl border-t border-white/50 flex justify-around items-center px-4 pt-3 pb-safe md:hidden rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(251,194,235,0.2)]">
        {mobileNavItems.map((item) => {
          const isActive = activeTab === item.path;
          const Icon = isActive ? item.activeIcon : item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`relative flex flex-col items-center py-2 px-4 transition-all duration-300 tap-highlight-transparent overflow-hidden rounded-2xl active:bg-pink-50/50`}
            >
              <div className={`relative transition-all duration-300 ${
                isActive ? 'text-[#FBC2EB] scale-110' : 'text-gray-400'
              }`}>
                <Icon size={24} />
                {item.count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#FBC2EB] text-white text-[8px] font-black h-4 w-4 rounded-full flex items-center justify-center border border-white">
                    {item.count}
                  </span>
                )}
              </div>
              {isActive && (
                <motion.div 
                  layoutId="mobileNavActiveIndicator"
                  className="absolute bottom-0 w-1 h-1 bg-[#FBC2EB] rounded-full"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Desktop/Tablet Top Navbar */}
      <nav className="hidden md:flex fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/10 items-center justify-between px-8 lg:px-16 py-4 shadow-lg shadow-brand-pink/5">
        <Link to="/" className="flex items-center gap-2 group">
          <img src="/logo.png" alt="Just by Jiya" className="h-10 w-auto group-hover:scale-110 transition-transform duration-300" />
        </Link>
        <div className="flex items-center space-x-1 lg:space-x-4">
          {desktopNavItems.map((item) => {
            const isActive = activeTab === item.path;
            const Icon = isActive ? item.activeIcon : item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2.5 rounded-2xl transition-all duration-300 flex items-center gap-2 group ${
                  isActive ? 'bg-[#FBC2EB]/10 text-[#FBC2EB]' : 'text-gray-500 hover:bg-gray-50/50'
                }`}
              >
                <Icon size={20} className={`transition-transform duration-300 group-hover:scale-110`} />
                <span className="text-sm font-bold tracking-wide">{item.label}</span>
                {item.count > 0 && (
                  <span className="bg-[#FBC2EB] text-white text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center border-2 border-white shadow-lg shadow-pink-100 animate-pulse">
                    {item.count}
                  </span>
                )}
              </Link>
            );
          })}

          {/* User Profile Hook */}
          <div className="relative ml-4" ref={dropdownRef}>
            {user ? (
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-3 p-1.5 pr-4 bg-white/50 backdrop-blur-md rounded-full hover:bg-white transition-all border border-white shadow-sm active:scale-95 group"
              >
                <div className="w-9 h-9 bg-gradient-to-br from-[#FBC2EB] to-[#A6C1EE] rounded-full flex items-center justify-center text-white font-black text-sm shadow-md group-hover:rotate-6 transition-transform">
                  {userData?.displayName?.charAt(0) || user.email.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-black text-[#1F0A24]">{userData?.displayName?.split(' ')[0] || 'User'}</span>
              </button>
            ) : (
              <Link to="/login" className="btn-pastel px-8 py-2.5 text-sm shadow-pink-100 hover:shadow-pink-200">
                Login
              </Link>
            )}

            {showDropdown && user && (
              <div className="absolute top-[calc(100%+12px)] right-0 w-64 bg-white/90 backdrop-blur-2xl rounded-[2rem] border border-white shadow-2xl py-4 overflow-hidden animate-in fade-in zoom-in duration-300 origin-top-right">
                <div className="px-6 py-3 border-b border-gray-50 mb-2">
                  <p className="text-[10px] font-black text-pink-300 uppercase tracking-[0.2em] mb-1">Your Account</p>
                  <p className="text-sm font-bold text-[#1F0A24] truncate">{user.email}</p>
                </div>
                
                <Link to="/profile" onClick={() => setShowDropdown(false)} className="flex items-center gap-4 px-6 py-3 text-gray-600 hover:bg-pink-50/50 hover:text-[#FBC2EB] transition-all">
                  <HiOutlineUser size={20} />
                  <span className="text-sm font-bold">My Profile</span>
                </Link>

                <Link to="/favorites" onClick={() => setShowDropdown(false)} className="flex items-center gap-4 px-6 py-3 text-gray-600 hover:bg-pink-50/50 hover:text-[#FBC2EB] transition-all">
                  <HiOutlineHeart size={20} />
                  <span className="text-sm font-bold">Favorites</span>
                </Link>

                {isAdmin && (
                  <Link to="/admin" onClick={() => setShowDropdown(false)} className="flex items-center gap-4 px-6 py-3 text-purple-600 bg-purple-50 font-black border-y border-purple-100/50">
                    <HiOutlineViewGrid size={20} />
                    <span className="text-sm">Admin Panel</span>
                  </Link>
                )}

                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-4 px-6 py-3 text-rose-500 hover:bg-rose-50 transition-all mt-2"
                >
                  <HiOutlineLogout size={20} />
                  <span className="text-sm font-bold">Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
      {/* Spacer for desktop to prevent content overlap */}
      <div className="hidden md:block h-24"></div>
    </>
  );
};

export default Navbar;
