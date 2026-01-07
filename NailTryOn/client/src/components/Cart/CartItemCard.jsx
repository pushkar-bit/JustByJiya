import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const CartItemCard = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      className="bg-white/5 backdrop-blur-3xl rounded-[2.5rem] p-5 flex items-center gap-6 border border-white/10 shadow-xl"
    >
      <div className="w-24 h-24 rounded-[1.5rem] overflow-hidden bg-white/5 flex-shrink-0 shadow-inner">
        <img 
          src={item.imageURL || 'https://via.placeholder.com/150?text=Nails'} 
          alt={item.title}
          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="flex-1 flex flex-col justify-between h-24 py-1 gap-2">
        <div className="flex justify-between items-start">
          <div className="min-w-0">
            <h3 className="font-black text-white line-clamp-1 text-base leading-tight">{item.title}</h3>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Premium Set</p>
          </div>
          <button
            onClick={() => removeFromCart(item.productId)}
            className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-900/20 rounded-xl transition-all"
          >
            <Trash2 size={18} />
          </button>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <p className="text-xl font-black text-brand-pink">₹{item.price}</p>
          
          <div className="flex items-center gap-4 bg-black/40 px-4 py-2 rounded-2xl border border-white/10 shadow-sm scale-90 md:scale-100 origin-right">
            <button
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              className="p-1 hover:text-brand-pink transition-colors text-gray-400"
              disabled={item.quantity <= 1}
            >
              <Minus size={14} strokeWidth={3} />
            </button>
            <span className="font-black text-white text-sm w-4 text-center">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              className="p-1 hover:text-brand-pink transition-colors text-gray-400"
            >
              <Plus size={14} strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CartItemCard;
