import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Package, ArrowRight, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

const OrderSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFC0CB', '#FFB6C1', '#FF69B4', '#DA70D6', '#E6E6FA']
    });
  }, []);

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center p-6 pt-24">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1, type: 'spring' }}
        className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mb-8 relative border border-white/10"
      >
        <CheckCircle2 size={64} className="text-brand-pink" />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute -top-2 -right-2 text-3xl"
        >
          ✨
        </motion.div>
      </motion.div>

      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-4xl md:text-5xl font-black text-white mb-4 text-center"
      >
        Order <span className="text-brand-pink italic drop-shadow-[0_0_10px_rgba(234,56,142,0.8)]">Confirmed!</span>
      </motion.h1>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-400 text-center max-w-md text-lg mb-12"
      >
        Your premium JUST haul is being prepared with love. Redirecting you to your profile to track your orders...
      </motion.p>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <Link
          to="/profile"
          className="flex items-center justify-center gap-2 bg-brand-pink text-white px-8 py-4 rounded-2xl font-bold shadow-[0_4px_0_rgb(160,20,80)] hover:brightness-110 transition-all active:scale-95"
        >
          <Package size={20} />
          View My Orders
        </Link>
        <Link
          to="/"
          className="flex items-center justify-center gap-2 bg-white/5 text-white border border-white/10 px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all active:scale-95"
        >
          Keep Shopping
          <ArrowRight size={20} />
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16 flex items-center gap-2 text-brand-pink font-bold italic"
      >
        <Heart size={16} fill="currentColor" />
        Thanks for choosing JUST
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
