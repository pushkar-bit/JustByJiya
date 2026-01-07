import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { 
  HiOutlineViewGrid, 
  HiOutlineCube, 
  HiOutlinePlusCircle, 
  HiOutlineTrendingUp, 
  HiOutlineUsers, 
  HiOutlineShoppingBag 
} from 'react-icons/hi';

const AdminDashboard = () => {
  const { products } = useProducts();

  const stats = [
    { label: 'Total Products', value: products.length, icon: HiOutlineCube, color: 'text-blue-500' },
    { label: 'Total Sales', value: '₹45,230', icon: HiOutlineTrendingUp, color: 'text-green-500' },
    { label: 'Pending Orders', value: '12', icon: HiOutlineShoppingBag, color: 'text-orange-500' },
    { label: 'Active Users', value: '850', icon: HiOutlineUsers, color: 'text-purple-500' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen bg-brand-dark">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black text-white flex items-center gap-3 drop-shadow-md">
            Admin Dashboard <HiOutlineViewGrid className="text-brand-pink" size={32} />
          </h1>
          <p className="text-gray-400 font-bold mt-2 uppercase tracking-widest text-xs">Managing JUST's Glow ✨</p>
        </div>
        <Link 
          to="/admin/add" 
          className="flex items-center gap-2 bg-brand-pink text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-brand-pink-light transition-all shadow-[0_0_20px_rgba(234,56,142,0.4)]"
        >
          <HiOutlinePlusCircle size={20} /> Add Product
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white/5 backdrop-blur-xl p-8 rounded-[3rem] border border-white/10 shadow-2xl flex items-center gap-6 group hover:border-brand-pink/30 transition-all">
            <div className={`p-4 rounded-2xl bg-black/40 shadow-inner ${stat.color}`}>
              <stat.icon size={28} />
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <h2 className="text-2xl font-black text-white">{stat.value}</h2>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/5 backdrop-blur-xl p-10 rounded-[4rem] border border-white/10 shadow-2xl">
          <h2 className="text-2xl font-black mb-6 flex items-center gap-3 text-white">Recent Activity ✨</h2>
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center gap-4 p-4 hover:bg-white/5 rounded-3xl transition-all border border-transparent hover:border-white/5">
                <div className="w-12 h-12 rounded-2xl bg-brand-pink/10 flex items-center justify-center text-brand-pink">
                  <HiOutlineCube size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-200">New product added: Velvet Dream Set</p>
                  <p className="text-xs text-gray-500 font-bold">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl p-10 rounded-[4rem] border border-white/10 shadow-2xl">
          <h2 className="text-2xl font-black mb-6 flex items-center gap-3 text-white">Quick Actions ⚡️</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/admin/products" className="p-6 bg-black/40 rounded-[2rem] shadow-sm hover:shadow-lg hover:bg-black/60 transition-all text-center border border-white/5">
              <HiOutlineCube className="mx-auto mb-2 text-brand-pink" size={32} />
              <p className="font-black text-xs uppercase text-white">Manage Inventory</p>
            </Link>
            <div className="p-6 bg-black/40 rounded-[2rem] shadow-sm transition-all text-center cursor-not-allowed opacity-50 border border-white/5">
              <HiOutlineUsers className="mx-auto mb-2 text-gray-500" size={32} />
              <p className="font-black text-xs uppercase text-gray-500">User Database</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
