import React from 'react';
import { AiOutlineClockCircle, AiOutlineCheckCircle, AiOutlineDownload } from 'react-icons/ai';

const OrderHistoryCard = ({ order }) => {
  const { _id, orderDate, items, totalAmount, status } = order;

  // Format date: "December 30, 2025"
  const formattedDate = new Date(orderDate).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const getStatusIcon = () => {
    switch (status) {
      case 'Delivered':
        return <AiOutlineCheckCircle className="text-green-500" />;
      case 'Processing':
        return <AiOutlineClockCircle className="text-pink-400 animate-pulse" />;
      default:
        return <AiOutlineClockCircle className="text-gray-400" />;
    }
  };

  const statusStyles = {
    Delivered: 'bg-green-50 text-green-600',
    Processing: 'bg-pink-50 text-pink-600',
    Shipped: 'bg-blue-50 text-blue-600',
    Cancelled: 'bg-red-50 text-red-600',
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-[32px] border border-white/10 shadow-lg hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 group">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-1">Order ID: #{_id.slice(-8).toUpperCase()}</p>
          <p className="text-lg font-black text-white italic">{formattedDate}</p>
        </div>
        <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${statusStyles[status] || 'bg-gray-800 text-gray-400'}`}>
          {getStatusIcon()}
          <span>{status}</span>
        </div>
      </div>

      {/* Item Images Grid */}
      <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {items.map((item, idx) => (
          <div key={idx} className="w-16 h-16 rounded-xl overflow-hidden bg-black/40 flex-shrink-0 border border-white/10 ring-2 ring-transparent group-hover:ring-brand-pink/50 transition-all">
            <img src={item.image || 'https://via.placeholder.com/100'} alt={item.name} className="w-full h-full object-cover" />
          </div>
        ))}
        {items.length > 3 && (
          <div className="w-16 h-16 rounded-xl bg-brand-pink/10 flex items-center justify-center text-[10px] font-black text-brand-pink uppercase tracking-widest border border-brand-pink/20">
            +{items.length - 3}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-white/10">
        <div>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Grand Total</p>
          <p className="text-2xl font-black text-white">₹{totalAmount}</p>
        </div>
        <button className="flex items-center gap-2 bg-white/5 text-gray-400 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-brand-pink hover:bg-white/10 transition-all shadow-sm active:scale-95 border border-white/5">
          <AiOutlineDownload size={14} />
          <span>Invoice</span>
        </button>
      </div>
    </div>
  );
};

export default OrderHistoryCard;
