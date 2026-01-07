import React from 'react';

const ShimmerCard = () => {
  return (
    <div className="card-premium h-[300px] w-full flex flex-col p-4 bg-white animate-shimmer">
      <div className="w-full h-40 bg-gray-200 rounded-2xl mb-4"></div>
      <div className="h-6 bg-gray-200 rounded-md w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded-md w-1/2 mt-auto"></div>
    </div>
  );
};

export default ShimmerCard;
