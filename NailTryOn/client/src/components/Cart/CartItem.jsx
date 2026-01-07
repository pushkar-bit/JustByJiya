import React from 'react';
import { AiOutlineDelete, AiOutlinePlus, AiOutlineMinus } from 'react-icons/ai';

const CartItem = ({ item, onUpdate, onRemove }) => {
  const product = item.productId;
  
  return (
    <div className="bg-white/70 backdrop-blur-xl p-5 rounded-[32px] border border-white shadow-soft hover:shadow-lg transition-all flex items-center gap-6 group">
      {/* Product Image */}
      <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden bg-gray-50 flex-shrink-0 relative">
        <img 
          src={product?.image || 'https://via.placeholder.com/150'} 
          alt={product?.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>

      {/* Details */}
      <div className="flex-grow flex flex-col justify-between h-full py-1">
        <div>
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-black text-gray-800 line-clamp-1 italic">{product?.name}</h3>
            <button 
              onClick={() => onRemove(item._id)}
              className="text-gray-300 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-all"
            >
              <AiOutlineDelete size={20} />
            </button>
          </div>
          <p className="text-[10px] uppercase font-black tracking-[0.2em] text-pink-500 mt-1">
            {product?.category || 'Premium Collection'}
          </p>
        </div>

        <div className="flex justify-between items-end mt-4">
          <div className="flex flex-col space-y-2">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Qty</span>
            <div className="flex items-center bg-gray-100/50 rounded-xl p-1 border border-gray-200/30">
              <button 
                onClick={() => onUpdate(item._id, item.quantity - 1)}
                className="p-1.5 hover:bg-white rounded-lg transition-all text-gray-500 active:scale-95"
              >
                <AiOutlineMinus size={14} />
              </button>
              <span className="w-8 text-center font-black text-sm text-gray-700">{item.quantity}</span>
              <button 
                onClick={() => onUpdate(item._id, item.quantity + 1)}
                className="p-1.5 hover:bg-white rounded-lg transition-all text-gray-500 active:scale-95"
              >
                <AiOutlinePlus size={14} />
              </button>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400 font-bold mb-1">Total</p>
            <p className="font-black text-gray-800 text-lg">
              ₹{(product?.price || item.priceAtPurchaseTime) * item.quantity}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
