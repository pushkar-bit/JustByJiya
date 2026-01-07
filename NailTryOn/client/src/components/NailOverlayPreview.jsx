import React from 'react';
import { useTryOn } from '../context/TryOnContext';

const NailOverlayPreview = () => {
  const { selectedNail, shape, tint } = useTryOn();

  if (!selectedNail) {
    return (
      <div className="w-full aspect-square bg-white/40 backdrop-blur-xl rounded-[40px] border border-white/50 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl">💅</span>
        </div>
        <h3 className="text-sm font-black text-gray-800 uppercase tracking-widest italic">Pick Your Vibe</h3>
        <p className="text-[10px] text-gray-400 mt-2 font-medium">Select a premium design from the menu to start your AR journey!</p>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-square bg-white/40 backdrop-blur-xl rounded-[40px] border border-white/50 overflow-hidden group">
      {/* Static Hand Background Placeholder */}
      <img 
        src="https://images.unsplash.com/photo-1629191060934-2e2e9c18512f?auto=format&fit=crop&q=80&w=800" 
        alt="Hand Preview"
        className="w-full h-full object-cover opacity-60 grayscale-[0.5] group-hover:scale-110 transition-transform duration-700"
      />
      
      {/* Overlay Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="w-32 h-48 bg-white/20 backdrop-blur-md rounded-2xl shadow-2xl flex items-center justify-center border border-white/30"
          style={{
            clipPath: getShapeClipPath(shape),
          }}
        >
          <img 
            src={selectedNail.url} 
            alt={selectedNail.name}
            className="w-full h-full object-cover"
            style={{ 
              filter: `hue-rotate(${tint}deg)`,
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
            onError={(e) => {
              // Fallback to solid color if PNG not found
              e.target.style.display = 'none';
              e.target.parentElement.style.backgroundColor = selectedNail.color;
            }}
          />
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/80 backdrop-blur-xl rounded-full text-[8px] font-black text-white uppercase tracking-[0.2em]">
        Previewing: {selectedNail.name}
      </div>
    </div>
  );
};

// Helper for CSS Shape Profiles
const getShapeClipPath = (shape) => {
  switch (shape) {
    case 'round': return 'ellipse(50% 50% at 50% 50%)';
    case 'square': return 'inset(0% 0% 0% 0% round 5px)';
    case 'almond': return 'ellipse(40% 50% at 50% 50%)';
    case 'stiletto': return 'polygon(50% 0%, 100% 100%, 0% 100%)'; // Simplified stiletto
    default: return 'none';
  }
};

export default NailOverlayPreview;
