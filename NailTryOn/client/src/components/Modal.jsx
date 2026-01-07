import React from 'react';

const Modal = ({ message, onClose, onConfirm }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="w-full max-w-sm bg-white rounded-3xl p-8 shadow-2xl border border-pink-50 text-center transform animate-in zoom-in-95 duration-300">
        <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl">💅</span>
        </div>
        <h2 className="text-xl font-extrabold text-gray-800 mb-2">Wait a moment!</h2>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          {message || "Please login to favorite these beautiful sets and sync them across your devices."}
        </p>
        <div className="space-y-3">
          <button 
            onClick={onConfirm}
            className="w-full py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-2xl font-bold shadow-lg shadow-pink-100 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Log In / Sign Up
          </button>
          <button 
            onClick={onClose}
            className="w-full py-3 bg-gray-50 text-gray-400 rounded-2xl font-semibold text-xs uppercase tracking-widest hover:bg-gray-100 transition-all"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
