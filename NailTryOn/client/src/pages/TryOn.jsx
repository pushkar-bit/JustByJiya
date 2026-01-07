import React, { useRef, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useHandTracking } from '../hooks/useHandTracking';
import { products } from '../data/products';
import { AiOutlineArrowLeft, AiOutlineCamera, AiOutlineReload } from 'react-icons/ai';
import Swal from 'sweetalert2';

const TryOn = () => {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get('id');
  const product = products.find((p) => p.id === productId);
  const navigate = useNavigate();
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [status, setStatus] = useState('Initializing Camera...');
  const [selectedDesign, setSelectedDesign] = useState(product?.nailAssets?.[0] || '');
  const [nailImage, setNailImage] = useState(null);
  
  const { 
    startTracking, 
    handDetected, 
    getAdvancedFingerData, 
    getRecommendation,
    error: cameraError
  } = useHandTracking(videoRef);

  // Suggested style from AI/Geometric Analysis
  const recommendedStyle = getRecommendation();

  // Handle camera errors
  useEffect(() => {
    if (cameraError) {
      Swal.fire({
        title: 'Camera Error ✨',
        text: 'Please ensure you have granted camera permissions and your device is connected.',
        icon: 'error',
        confirmButtonColor: '#f3a683',
      });
    }
  }, [cameraError]);

  // Load nail image
  useEffect(() => {
    if (selectedDesign) {
      const img = new Image();
      img.src = selectedDesign;
      img.onload = () => setNailImage(img);
    }
  }, [selectedDesign]);

  // Main interaction loop
  useEffect(() => {
    if (!handDetected || !nailImage) return;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const fingerData = getAdvancedFingerData();

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      fingerData.forEach((finger) => {
        const x = finger.x * canvas.width;
        const y = finger.y * canvas.height;
        
        // Dynamic scaling based on the distance calculated in hoot
        // Landmarks are 0-1, so distance is small. Scale it up.
        const nailWidth = finger.distance * canvas.width * 0.45;
        const nailHeight = nailWidth * 2.2;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(finger.angle);
        
        ctx.drawImage(
          nailImage, 
          -nailWidth / 2, 
          -nailHeight / 2, 
          nailWidth, 
          nailHeight
        );
        
        ctx.restore();
      });

      requestAnimationFrame(render);
    };

    const animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [handDetected, nailImage, getAdvancedFingerData]);

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col items-center p-4 md:p-8 overflow-hidden">
      {/* Header */}
      <div className="w-full max-w-6xl flex items-center justify-between mb-6 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-3 bg-white/5 backdrop-blur-md rounded-2xl shadow-sm hover:scale-105 transition-all text-white border border-white/10"
        >
          <AiOutlineArrowLeft size={24} />
        </button>
        <div className="flex-grow text-center px-4">
          <h1 className="text-xl md:text-2xl font-bold text-white italic truncate drop-shadow-md">
            {product?.name || 'Nail Try-On'}
          </h1>
          <p className="text-[10px] md:text-xs text-brand-pink uppercase tracking-widest font-bold">
            {handDetected ? 'Hand Detected ✨' : 'Waiting for Hand...'}
          </p>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="p-3 bg-white/5 backdrop-blur-md rounded-2xl shadow-sm hover:rotate-180 transition-all duration-500 text-white border border-white/10"
        >
          <AiOutlineReload size={24} />
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl items-start justify-center">
        {/* AR Viewport */}
        <div className="relative w-full lg:flex-grow aspect-[16/9] card-premium p-2 bg-black overflow-hidden shadow-2xl rounded-[3rem] border border-white/10">
          <video
            ref={videoRef}
            className="w-full h-full object-cover rounded-[2.5rem] scale-x-[-1]"
            playsInline
            autoPlay
            muted
            onCanPlay={() => videoRef.current && videoRef.current.play()}
          />
          <canvas
            ref={canvasRef}
            width={1280}
            height={720}
            className="absolute inset-2 w-[calc(100%-1rem)] h-[calc(100%-1rem)] pointer-events-none scale-x-[-1]"
          />
          
          {/* AI Recommendation Badge */}
          {handDetected && (
            <div className="absolute top-8 left-8 bg-brand-pink/90 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-black shadow-lg animate-pulse border border-white/20">
              AI SUGGESTS: {recommendedStyle.toUpperCase()}
            </div>
          )}

           {!handDetected && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-[2px] pointer-events-none transition-opacity">
              <div className="bg-white/10 px-8 py-4 rounded-3xl border border-brand-pink/50 shadow-2xl text-center space-y-2 backdrop-blur-md">
                  <div className="text-3xl animate-bounce">✋</div>
                  <p className="text-brand-pink font-bold uppercase tracking-wider text-sm">Please show your hand</p>
              </div>
            </div>
          )}
        </div>

        {/* Design Selector */}
        <div className="w-full lg:w-72 flex flex-col space-y-6">
          <div className="bg-white/5 backdrop-blur-md p-6 rounded-[32px] border border-white/10 shadow-lg">
            <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4">Switch Design</h3>
            
            <div className="flex lg:grid lg:grid-cols-2 gap-4 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide">
              {product?.nailAssets?.map((asset, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedDesign(asset)}
                  className={`relative flex-shrink-0 w-20 h-20 lg:w-full lg:h-32 rounded-2xl overflow-hidden border-4 transition-all hover:scale-105 active:scale-95 ${
                    selectedDesign === asset ? 'border-brand-pink shadow-[0_0_15px_rgba(234,56,142,0.4)] ring-0' : 'border-white/10'
                  }`}
                >
                  <img src={asset} alt={`Design ${idx + 1}`} className="w-full h-full object-contain p-2 bg-black/40" />
                  {selectedDesign === asset && (
                    <div className="absolute top-1 right-1 bg-brand-pink text-white rounded-full p-0.5">
                      <div className="w-2 h-2 rounded-full bg-white animate-ping" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 p-6 rounded-[32px] border border-white/10 shadow-lg space-y-4">
            <div className="flex justify-between items-center">
               <span className="text-xs font-bold text-gray-400 uppercase tracking-widest text-[10px]">Price Details</span>
               <span className="text-brand-pink font-black text-lg">₹{product?.price}</span>
            </div>
            <button className="w-full bg-brand-pink text-white py-4 rounded-xl text-sm font-black uppercase tracking-widest shadow-[0_4px_0_rgb(160,20,80)] active:scale-95 hover:brightness-110 transition-all">
              Add to Cart ✨
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TryOn;
