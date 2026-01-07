import React from 'react';

const Shimmer = ({ className }) => (
  <div className={`animate-pulse bg-gradient-to-r from-pink-200 via-purple-100 to-pink-100 rounded-xl ${className}`}></div>
);

export const ShimmerCard = () => (
  <div className="space-y-4">
    <Shimmer className="aspect-[3/4] rounded-2xl" />
    <div className="space-y-2">
      <Shimmer className="h-4 w-3/4" />
      <Shimmer className="h-4 w-1/2" />
    </div>
  </div>
);

export const ShimmerLine = ({ width = "w-full" }) => (
  <Shimmer className={`h-4 ${width}`} />
);

export const ShimmerCircle = ({ size = "w-12 h-12" }) => (
  <Shimmer className={`${size} rounded-full`} />
);

export const ShimmerGrid = ({ cols = 2, count = 4 }) => (
  <div className={`grid grid-cols-${cols} md:grid-cols-3 lg:grid-cols-4 gap-6`}>
    {Array(count).fill(0).map((_, i) => (
      <ShimmerCard key={i} />
    ))}
  </div>
);

export default Shimmer;
