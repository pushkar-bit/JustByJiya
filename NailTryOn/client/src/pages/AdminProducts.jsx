import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { HiOutlinePencilAlt, HiOutlineTrash, HiOutlinePlus, HiOutlineArrowNarrowLeft } from 'react-icons/hi';
import Swal from 'sweetalert2';
import axios from 'axios';

const AdminProducts = () => {
  const { products, refreshProducts } = useProducts();

  const handleDelete = async (id, name) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete "${name}". This cannot be undone!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ff7675',
      cancelButtonColor: '#dfe6e9',
      confirmButtonText: 'Yes, delete it! 🗑️'
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`/api/products/${id}`);
        Swal.fire('Deleted!', 'Product has been removed.', 'success');
        refreshProducts();
      } catch (err) {
        Swal.fire('Error', 'Failed to delete product', 'error');
      }
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen bg-brand-dark">
      <div className="flex justify-between items-center mb-10">
        <div>
          <Link to="/admin" className="text-gray-400 font-bold flex items-center gap-2 mb-2 hover:text-brand-pink transition-colors uppercase tracking-[0.2em] text-[10px]">
            <HiOutlineArrowNarrowLeft size={14} /> Back to Dashboard
          </Link>
          <h1 className="text-4xl font-black text-white drop-shadow-md">Manage Inventory 📦</h1>
        </div>
        <Link 
          to="/admin/add" 
          className="flex items-center gap-2 bg-brand-pink text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-[0_0_20px_rgba(234,56,142,0.4)]"
        >
          <HiOutlinePlus size={20} /> Add New Set
        </Link>
      </div>

      <div className="bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10">
              <th className="p-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Product</th>
              <th className="p-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Category</th>
              <th className="p-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Price</th>
              <th className="p-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id} className="group hover:bg-white/5 transition-all border-b border-white/10 last:border-0">
                <td className="p-8">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white/10 shadow-inner">
                      <img src={product.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-black text-white text-lg">{product.name}</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">In Stock</p>
                    </div>
                  </div>
                </td>
                <td className="p-8">
                  <span className="bg-brand-pink/10 text-brand-pink px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest border border-brand-pink/20">
                    {product.category}
                  </span>
                </td>
                <td className="p-8 font-black text-white text-lg ml-6">
                  ₹{product.price}
                </td>
                <td className="p-8 whitespace-nowrap">
                  <div className="flex items-center justify-center gap-4">
                    <button className="p-4 bg-black/40 rounded-2xl shadow-sm border border-white/5 text-blue-400 hover:scale-110 active:scale-95 transition-all">
                      <HiOutlinePencilAlt size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(product._id, product.name)}
                      className="p-4 bg-black/40 rounded-2xl shadow-sm border border-white/5 text-red-400 hover:scale-110 active:scale-95 transition-all"
                    >
                      <HiOutlineTrash size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;
