import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AiOutlineArrowLeft, 
  AiOutlineSwap, 
  AiOutlineAppstore, 
  AiOutlinePlus, 
  AiOutlineMinus,
  AiOutlineFormatPainter,
  AiOutlineClose
} from 'react-icons/ai';
import useHandTracking from '../hooks/useHandTracking';
import useNailOverlay from '../hooks/useNailOverlay';
import { useTryOn } from '../context/TryOnContext';
import '../styles/tryon.css';
import Swal from 'sweetalert2';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { Hand } from 'lucide-react';

const TryOn3D = () => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    const { 
        isReady, 
        error, 
        handDetected, 
        getFingerCoordinates, 
        switchCamera, 
        landmarks 
    } = useHandTracking(videoRef);

    const { 
        selectedNail, 
        size, 
        tint, 
        shape, 
        nailStyles, 
        updateSize, 
        updateTint, 
        updateShape, 
        selectNail 
    } = useTryOn();

    const { getOverlayTransform } = useNailOverlay();

    // Image Cache
    const nailImages = useRef({});

    useEffect(() => {
        nailStyles.forEach(style => {
            const img = new Image();
            img.src = style.url;
            nailImages.current[style.id] = img;
        });
    }, [nailStyles]);

    const renderLoop = useCallback(() => {
        if (!canvasRef.current || !videoRef.current || !isReady) return;
        const ctx = canvasRef.current.getContext('2d');
        
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

        if (!selectedNail) return;

        // Fingertip to Knuckle pairs for scaling
        // Thumb: 4-3, Index: 8-5, Middle: 12-9, Ring: 16-13, Pinky: 20-17
        const pairs = [
            { tip: 8, base: 5, id: 'index' },
            { tip: 12, base: 9, id: 'middle' },
            { tip: 16, base: 13, id: 'ring' },
            { tip: 20, base: 17, id: 'pinky' }
        ];

        if (landmarks) {
            pairs.forEach(pair => {
                const transform = getOverlayTransform(
                    landmarks[pair.tip], 
                    landmarks[pair.base], 
                    size, 
                    pair.id
                );

                if (transform) {
                    const x = transform.x * canvasRef.current.width;
                    const y = transform.y * canvasRef.current.height;
                    const nailWidth = 40 * transform.scale;
                    const nailHeight = 60 * transform.scale;

                    ctx.save();
                    ctx.translate(x, y);
                    ctx.rotate(transform.rotation);
                    
                    // Apply Tint & Shape (via clipping/masking or filters)
                    ctx.filter = `hue-rotate(${tint}deg)`;
                    
                    const img = nailImages.current[selectedNail.id];
                    if (img && img.complete && img.naturalHeight !== 0) {
                        ctx.drawImage(img, -nailWidth/2, -nailHeight/2, nailWidth, nailHeight);
                    } else {
                        // Fallback to stylized shapes if image fails
                        ctx.fillStyle = selectedNail.color;
                        ctx.beginPath();
                        drawShape(ctx, -nailWidth/2, -nailHeight/2, nailWidth, nailHeight, shape);
                        ctx.fill();
                        ctx.strokeStyle = 'white';
                        ctx.lineWidth = 2;
                        ctx.stroke();
                    }
                    ctx.restore();
                }
            });
        }
        requestAnimationFrame(renderLoop);
    }, [isReady, selectedNail, landmarks, size, tint, shape, getOverlayTransform]);

    useEffect(() => {
        const frame = requestAnimationFrame(renderLoop);
        return () => cancelAnimationFrame(frame);
    }, [renderLoop]);

    // Helper for canvas shape drawing
    const drawShape = (ctx, x, y, w, h, s) => {
        if (s === 'round' || s === 'almond') {
            ctx.ellipse(x + w/2, y + h/2, w/2, h/2, 0, 0, Math.PI * 2);
        } else if (s === 'square') {
            ctx.rect(x, y, w, h);
        } else { // stiletto
            ctx.moveTo(x + w/2, y);
            ctx.lineTo(x + w, y + h);
            ctx.lineTo(x, y + h);
            ctx.closePath();
        }
    };

    const handleApply = () => {
        if (!selectedNail) {
            Swal.fire({ icon: 'warning', title: 'Pick a nail first! 💅', toast: true, position: 'top-end', showConfirmButton: false, timer: 2000 });
            return;
        }
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FFB6C1', '#8EC5FC', '#FFFFFF']
        });
    };

    return (
        <div className="tryon-container h-[100dvh] w-screen flex flex-col relative overflow-hidden bg-black select-none scrollbar-hide">
            {/* Top Navigation */}
            <div className="absolute top-0 left-0 right-0 z-50 p-6 flex items-center justify-between pt-safe">
                <button 
                    onClick={() => navigate(-1)}
                    className="w-12 h-12 bg-white/20 backdrop-blur-2xl rounded-full border border-white/20 flex items-center justify-center hover:bg-white/40 transition-all shadow-2xl"
                >
                    <AiOutlineArrowLeft size={24} className="text-white" />
                </button>
                
                <div className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/10 shadow-lg">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/80 italic">Studio</span>
                </div>

                <button 
                    onClick={switchCamera} 
                    className="w-12 h-12 bg-white/20 backdrop-blur-2xl rounded-full border border-white/20 flex items-center justify-center hover:bg-white/40 transition-all shadow-2xl"
                >
                    <AiOutlineSwap size={24} className="text-white" />
                </button>
            </div>

            {/* FULLSCREEN Camera Viewport */}
            <div className="absolute inset-0 z-0">
                {!isReady && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-brand-dark z-40">
                        <motion.div 
                            animate={{ scale: [1, 1.1, 1] }} 
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="w-16 h-16 border-4 border-brand-pink/30 border-t-brand-pink rounded-full animate-spin mb-6"
                        />
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-pink">Initializing AR Engine...</p>
                    </div>
                )}
                <video ref={videoRef} className="w-full h-full object-cover mirrored" playsInline />
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full mirrored pointer-events-none z-10" />
                
                {/* Hand Hint */}
                {isReady && !handDetected && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white/10 backdrop-blur-3xl p-12 rounded-full border border-white/20 flex flex-col items-center gap-4"
                        >
                            <Hand size={80} className="text-white/40 animate-pulse" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Place Hand in View</span>
                        </motion.div>
                    </div>
                )}
            </div>

            {/* Bottom Controls (Always Visible Minimally) */}
            <div className="absolute bottom-0 left-0 right-0 z-50 p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pointer-events-none">
                <div className="max-w-xl mx-auto flex items-end justify-between pointer-events-auto">
                    
                    {/* Size Controls */}
                    <div className="flex flex-col gap-2">
                        <button onClick={() => updateSize(0.05)} className="w-12 h-12 bg-white/20 backdrop-blur-2xl rounded-2xl border border-white/20 flex items-center justify-center text-white"><AiOutlinePlus size={20}/></button>
                        <button onClick={() => updateSize(-0.05)} className="w-12 h-12 bg-white/20 backdrop-blur-2xl rounded-2xl border border-white/20 flex items-center justify-center text-white"><AiOutlineMinus size={20}/></button>
                    </div>

                    {/* Main Menu Trigger */}
                    <button 
                        onClick={() => setIsMenuOpen(true)}
                        className="w-20 h-20 bg-brand-pink rounded-full border-4 border-white shadow-[0_0_30px_rgba(234,56,142,0.6)] flex items-center justify-center text-white transform active:scale-90 transition-all hover:scale-110"
                    >
                        <AiOutlineAppstore size={36} />
                    </button>

                    {/* Tint Control (Quick Access) */}
                    <div className="relative h-24 w-1 flex flex-col items-center py-2 bg-white/20 rounded-full overflow-hidden">
                        <div 
                            className="absolute top-0 w-full bg-white/60 transition-all duration-300"
                            style={{ height: `${(tint / 360) * 100}%` }}
                        />
                         <input 
                            type="range" 
                            min="0" 
                            max="360" 
                            value={tint} 
                            onChange={(e) => updateTint(e.target.value)}
                            className="absolute inset-0 opacity-0 cursor-pointer -rotate-180"
                            style={{ writingMode: 'bt-lr' }}
                        />
                    </div>
                </div>
            </div>

            {/* Selection Bottom Sheet */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMenuOpen(false)}
                            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div 
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed bottom-0 left-0 right-0 z-[101] bg-blur-sheet max-h-[80vh] overflow-y-auto scrollbar-hide rounded-t-[3rem] p-8 pb-[calc(2rem+env(safe-area-inset-bottom))]"
                        >
                            <div className="w-12 h-1.5 bg-white/30 rounded-full mx-auto mb-8" />
                            
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-3xl font-black italic text-white tracking-tight">Vibe Selection ✨</h2>
                                <button onClick={handleApply} className="bg-white/20 px-6 py-2 rounded-full text-[10px] font-black text-white hover:bg-white/40 transition-all">Capture 📸</button>
                            </div>

                            {/* Style Grid */}
                            <div className="grid grid-cols-3 gap-4 mb-10">
                                {nailStyles.map(style => (
                                    <button 
                                        key={style.id}
                                        onClick={() => selectNail(style)}
                                        className={`relative aspect-square rounded-[2rem] border-2 transition-all flex flex-col items-center justify-center gap-3 ${selectedNail?.id === style.id ? 'border-white bg-white/20 scale-105' : 'border-white/10 bg-white/5 hover:border-white/30'}`}
                                    >
                                        <div className="w-10 h-10 rounded-full shadow-lg" style={{ backgroundColor: style.color, filter: `hue-rotate(${tint}deg)` }}></div>
                                        <span className="text-[8px] font-black uppercase tracking-widest text-white/60">{style.name}</span>
                                        {selectedNail?.id === style.id && (
                                            <motion.div layoutId="activeNail" className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
                                                <div className="w-2 h-2 bg-pink-400 rounded-full" />
                                            </motion.div>
                                        )}
                                    </button>
                                ))}
                            </div>

                            {/* Shape Selector */}
                            <div className="space-y-6">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 text-center">Sculpt Shape</p>
                                <div className="grid grid-cols-4 gap-3">
                                    {['round', 'square', 'almond', 'stiletto'].map(s => (
                                        <button 
                                            key={s}
                                            onClick={() => updateShape(s)}
                                            className={`py-3 rounded-2xl text-[8px] font-black uppercase tracking-widest border transition-all ${shape === s ? 'bg-white text-[#1F0A24] border-white' : 'bg-white/10 text-white/60 border-white/10 hover:border-white/30'}`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default TryOn3D;
