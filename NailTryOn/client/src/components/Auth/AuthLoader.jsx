import React from 'react';

const AuthLoader = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-pastel-mesh">
      <div className="relative">
        {/* Outer Ring */}
        <div className="w-20 h-20 border-4 border-pink-100 border-t-pink-400 rounded-full animate-spin"></div>
        
        {/* Inner Pulsing Dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 bg-purple-400 rounded-full animate-pulse shadow-[0_0_15px_rgba(192,132,252,0.8)]"></div>
        </div>
      </div>
      
      <div className="mt-8 text-center space-y-2">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent italic">
          21DEV Nails
        </h2>
        <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.2em] animate-pulse">
          Authenticating...
        </p>
      </div>
      
      {/* Decorative Shimmers */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-pink-200/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-purple-200/20 blur-3xl rounded-full"></div>
    </div>
  );
};

export default AuthLoader;
