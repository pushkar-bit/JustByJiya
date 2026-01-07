import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useTryOn } from '../context/TryOnContext';
import { useNavigate } from 'react-router-dom';

const AIResultCard = ({ nail }) => {
  const { setNailAndGo } = useTryOn();
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white/5 backdrop-blur-md rounded-3xl overflow-hidden shadow-xl border border-white/10 group"
    >
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={nail.imageUrl} 
          alt={nail.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <div className="bg-gradient-to-r from-brand-pink to-brand-pink-light text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
            <Sparkles size={12} />
            AI PICK
          </div>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-2">{nail.name}</h3>
        <p className="text-sm text-gray-400 mb-4 line-clamp-2 italic">
          "{nail.reason}"
        </p>
        
        <button
          onClick={() => setNailAndGo(nail, navigate)}
          className="w-full py-3 bg-brand-pink text-white rounded-xl font-bold shadow-[0_4px_0_rgb(160,20,80)] flex items-center justify-center gap-2 hover:brightness-110 transition-all active:scale-95"
        >
          TRY ON NOW
          <ArrowRight size={18} />
        </button>
      </div>
    </motion.div>
  );
};

export default AIResultCard;
