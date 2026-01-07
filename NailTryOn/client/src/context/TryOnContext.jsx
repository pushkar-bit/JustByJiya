import React, { createContext, useContext, useState } from 'react';

const TryOnContext = createContext();

export const TryOnProvider = ({ children }) => {
  const [selectedNail, setSelectedNail] = useState(null);
  const [size, setSize] = useState(1);
  const [tint, setTint] = useState(0); // degrees for hue-rotate
  const [shape, setShape] = useState('round'); // 'round', 'square', 'almond', 'stiletto'

  const nailStyles = [
    { id: 'pink-gloss', name: 'Pink Gloss', url: '/nails/pink-gloss.png', color: '#FFB6C1' },
    { id: 'nude-peach', name: 'Nude Peach', url: '/nails/nude-peach.png', color: '#FFDAB9' },
    { id: 'french-white', name: 'French White', url: '/nails/french-white.png', color: '#FFFFFF' },
    { id: 'black-matte', name: 'Black Matte', url: '/nails/black-matte.png', color: '#2F2F2F' },
  ];

  const updateSize = (delta) => setSize(prev => Math.max(0.5, Math.min(2, prev + delta)));
  const updateTint = (val) => setTint(val);
  const updateShape = (s) => setShape(s);
  const setNailAndGo = (nail, navigate) => {
    setSelectedNail(nail);
    navigate("/try-on-3d");
  };

  return (
    <TryOnContext.Provider value={{ 
      selectedNail, 
      size, 
      tint, 
      shape, 
      nailStyles,
      updateSize, 
      updateTint, 
      updateShape, 
      setSelectedNail,
      setNailAndGo
    }}>
      {children}
    </TryOnContext.Provider>
  );
};

export const useTryOn = () => useContext(TryOnContext);
