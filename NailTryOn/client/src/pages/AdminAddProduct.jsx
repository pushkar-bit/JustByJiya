import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiOutlineArrowNarrowLeft, HiOutlineUpload, HiOutlineCheckCircle } from 'react-icons/hi';
import { useProducts } from '../context/ProductContext';
import Swal from 'sweetalert2';
import axios from 'axios';

const AdminAddProduct = () => {
  const navigate = useNavigate();
  const { categories, refreshProducts } = useProducts();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Gel',
    description: '',
    image: '',
    stockStatus: 'In Stock'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // For now, we use the local API endpoint (to be replaced by direct Firestore if requested, 
      // but keeping consistency with existing backend architecture is safer)
      await axios.post('/api/products', formData);
      
      Swal.fire({
        icon: 'success',
        title: 'Glow Up Complete! ✨',
        text: 'Product added successfully',
        confirmButtonColor: '#FBC2EB'
      });
      
      refreshProducts();
      navigate('/admin/products');
    } catch (err) {
      Swal.fire('Error', 'Failed to add product. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-4xl mx-auto min-h-screen bg-brand-dark">
      <Link to="/admin/products" className="text-gray-400 font-bold flex items-center gap-2 mb-6 hover:text-brand-pink transition-colors uppercase tracking-[0.2em] text-[10px]">
        <HiOutlineArrowNarrowLeft size={14} /> Back to Products
      </Link>

      <div className="bg-white/5 backdrop-blur-3xl rounded-[4rem] border border-white/10 shadow-2xl p-12">
        <h1 className="text-4xl font-black text-white mb-10 drop-shadow-md">Add New Magic ✨</h1>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Product Name</label>
              <input 
                type="text" 
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Velvet Dream Set"
                className="w-full px-8 py-5 bg-black/40 rounded-[2rem] border border-white/10 focus:border-brand-pink focus:outline-none transition-all font-bold text-white placeholder-gray-600"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Price (₹)</label>
              <input 
                type="number" 
                name="price"
                required
                value={formData.price}
                onChange={handleChange}
                placeholder="999"
                className="w-full px-8 py-5 bg-black/40 rounded-[2rem] border border-white/10 focus:border-brand-pink focus:outline-none transition-all font-bold text-white placeholder-gray-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Category</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-8 py-5 bg-black/40 rounded-[2rem] border border-white/10 focus:border-brand-pink focus:outline-none transition-all font-bold text-white appearance-none cursor-pointer"
              >
                {categories.filter(c => c !== 'All').map(cat => (
                  <option key={cat} value={cat} className="bg-gray-900 text-white">{cat}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Stock Status</label>
              <select 
                name="stockStatus"
                value={formData.stockStatus}
                onChange={handleChange}
                className="w-full px-8 py-5 bg-black/40 rounded-[2rem] border border-white/10 focus:border-brand-pink focus:outline-none transition-all font-bold text-white appearance-none cursor-pointer"
              >
                <option value="In Stock" className="bg-gray-900 text-white">In Stock 💅</option>
                <option value="Pre-order" className="bg-gray-900 text-white">Pre-order 📦</option>
                <option value="Sold Out" className="bg-gray-900 text-white">Sold Out 💔</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Image URL</label>
            <div className="relative">
              <input 
                type="text" 
                name="image"
                required
                value={formData.image}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-8 py-5 bg-black/40 rounded-[2rem] border border-white/10 focus:border-brand-pink focus:outline-none transition-all font-bold text-white placeholder-gray-600"
              />
              <HiOutlineUpload className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Description</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Tell us about the magic..."
              className="w-full px-8 py-5 bg-black/40 rounded-[2.5rem] border border-white/10 focus:border-brand-pink focus:outline-none transition-all font-bold text-white placeholder-gray-600 min-h-[150px] resize-none"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className={`w-full py-6 rounded-[2.5rem] font-black uppercase tracking-widest shadow-2xl transition-all flex items-center justify-center gap-3 ${
              loading 
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                : 'bg-brand-pink text-white hover:brightness-110 shadow-[0_5px_15px_rgba(234,56,142,0.4)]'
            }`}
          >
            {loading ? 'Processing...' : (
              <>
                Confirm Glow Up <HiOutlineCheckCircle size={24} />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminAddProduct;
