import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Sparkles, Wand2, RefreshCcw, Hand, Palette, Info } from 'lucide-react';
import { useAI } from '../context/AIContext';
import AIResultCard from '../components/AIResultCard';
import Swal from 'sweetalert2';

const AISuggestions = () => {
  const { fetchRecommendations, recommendations, skinTone, overallAdvice, loading, clearRecommendations } = useAI();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [preferences, setPreferences] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      Swal.fire({ icon: 'warning', title: 'Photo Required', text: 'Please upload a photo of your hand for skin tone analysis.' });
      return;
    }

    try {
      await fetchRecommendations(file, preferences);
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Oops!', text: err.response?.data?.message || 'Something went wrong.' });
    }
  };

  const handleReset = () => {
    setFile(null);
    setPreview(null);
    setPreferences('');
    clearRecommendations();
  };

  return (
    <div className="min-h-screen bg-brand-dark pb-20 pt-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-brand-pink/10 text-brand-pink px-4 py-2 rounded-full text-sm font-bold mb-4 border border-brand-pink/20"
          >
            <Sparkles size={16} />
            AI PERSONAL STYLIST
          </motion.div>
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-black text-white mb-4 drop-shadow-md"
          >
            Find Your Perfect <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-pink to-brand-pink-light drop-shadow-[0_0_10px_rgba(234,56,142,0.8)]">Nail Look</span>
          </motion.h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed mix-blend-screen">
            Upload a photo of your hand. Our AI will analyze your skin tone and recommend personalized designs from JUST.
          </p>
        </div>

        {!recommendations ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid md:grid-cols-2 gap-8 items-start"
          >
            {/* Upload Section */}
            <div className="bg-white/5 backdrop-blur-xl rounded-[2rem] p-8 shadow-2xl border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Camera className="text-brand-pink" />
                1. Upload Hand Photo
              </h2>
              
              <div 
                onClick={() => fileInputRef.current.click()}
                className={`relative aspect-[4/3] rounded-3xl border-4 border-dashed transition-all cursor-pointer overflow-hidden flex flex-col items-center justify-center gap-4 ${
                  preview ? 'border-brand-pink' : 'border-white/10 hover:border-brand-pink/50 bg-black/20'
                }`}
              >
                {preview ? (
                  <>
                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <p className="text-white font-bold flex items-center gap-2">
                        <RefreshCcw size={20} />
                        Change Photo
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-20 h-20 bg-brand-pink/10 rounded-full flex items-center justify-center text-brand-pink">
                      <Hand size={40} />
                    </div>
                    <div className="text-center">
                      <p className="text-white font-bold">Click to upload</p>
                      <p className="text-gray-500 text-sm">Best in natural lighting</p>
                    </div>
                  </>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept="image/*"
                />
              </div>
            </div>

            {/* Preferences Section */}
            <div className="space-y-6">
              <div className="bg-white/5 rounded-[2rem] p-8 shadow-2xl border border-white/10">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Palette className="text-brand-pink" />
                  2. Style Preferences
                </h2>
                <textarea
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                  placeholder="e.g. I love minimalist designs, pastel colors, or something glamorous for a wedding..."
                  className="w-full h-32 bg-black/40 border border-white/10 rounded-2xl p-4 text-white placeholder-gray-600 focus:border-brand-pink outline-none transition-all resize-none"
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={loading || !file}
                className={`w-full py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all shadow-xl ${
                  loading || !file 
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                    : 'bg-brand-pink text-white hover:brightness-110 shadow-[0_4px_0_rgb(160,20,80)] active:scale-95'
                }`}
              >
                {loading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    >
                      <RefreshCcw size={24} />
                    </motion.div>
                    ANALYZING...
                  </>
                ) : (
                  <>
                    <Wand2 size={24} />
                    GENERATE PICKS
                  </>
                )}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12"
          >
            {/* Results Header */}
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-white/5 p-8 rounded-[2.5rem] shadow-xl border border-white/10">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white/10 shadow-inner">
                    <img src={preview} alt="Result" className="w-full h-full object-cover" />
                  </div>
                  <div 
                    className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full border-2 border-white shadow-lg"
                    style={{ backgroundColor: skinTone?.hex }}
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Detected Skin Tone</h3>
                  <p className="text-brand-pink font-bold uppercase tracking-widest">{skinTone?.category}</p>
                </div>
              </div>

              <div className="flex-1 max-w-md md:px-8 border-l border-white/10 hidden md:block">
                <div className="flex items-start gap-3">
                  <Info className="text-brand-pink mt-1 shrink-0" size={20} />
                  <p className="text-gray-400 text-sm italic">{overallAdvice}</p>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="px-6 py-3 bg-white/10 text-white rounded-full font-bold flex items-center gap-2 hover:bg-white/20 transition-all border border-white/5"
              >
                <RefreshCcw size={18} />
                START OVER
              </button>
            </div>

            {/* Recommendations Grid */}
            <div className="mt-16">
              <h2 className="text-3xl font-black text-white mb-8 flex items-center gap-3 drop-shadow-md">
                <Sparkles className="text-brand-pink" />
                Hand-Picked For You
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {recommendations.map((nail, index) => (
                  <AIResultCard key={nail._id} nail={nail} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AISuggestions;
