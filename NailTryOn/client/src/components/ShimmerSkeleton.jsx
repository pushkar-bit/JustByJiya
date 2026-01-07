import React from 'react';

const ShimmerSkeleton = ({ width = "w-full", height = "h-40", rounded = "rounded-2xl" }) => {
  return (
    <div className={`${width} ${height} ${rounded} bg-gray-100 relative overflow-hidden`}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
    </div>
  );
};

export default ShimmerSkeleton;
