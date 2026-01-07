import React from 'react';

const Shimmer = ({ className }) => (
  <div className={`animate-shimmer overflow-hidden relative ${className}`}>
    <div className="absolute inset-0 bg-shimmer-effect" />
  </div>
);

export const HeroShimmer = () => (
  <div className="w-full h-[60vh] rounded-[3rem] bg-pink-50/50 p-12 overflow-hidden relative">
    <Shimmer className="w-64 h-12 rounded-2xl mb-6" />
    <Shimmer className="w-96 h-20 rounded-2xl mb-8" />
    <Shimmer className="w-48 h-14 rounded-full" />
  </div>
);

export const ProductCardShimmer = () => (
  <div className="bg-white/40 backdrop-blur-xl rounded-[2.5rem] p-4 border border-white shadow-xl">
    <Shimmer className="aspect-[4/5] w-full rounded-[1.5rem] mb-4" />
    <Shimmer className="w-3/4 h-6 rounded-lg mb-2" />
    <Shimmer className="w-1/2 h-4 rounded-lg mb-4" />
    <div className="flex justify-between items-center">
      <Shimmer className="w-20 h-8 rounded-full" />
      <Shimmer className="w-24 h-10 rounded-full" />
    </div>
  </div>
);

export const CategoryShimmer = () => (
  <div className="flex flex-col items-center gap-4">
    <Shimmer className="w-24 h-24 rounded-full shadow-lg" />
    <Shimmer className="w-16 h-4 rounded-full" />
  </div>
);

export default Shimmer;
