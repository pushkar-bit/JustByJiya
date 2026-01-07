import React from 'react';
import ShimmerBase from './ShimmerBase';

const FavoritesShimmer = () => (
  <div className="p-6 lg:p-10 space-y-10">
    <ShimmerBase className="h-14 w-48 rounded-2xl" />
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array(4).fill(0).map((_, i) => (
        <div key={i} className="space-y-4">
          <ShimmerBase className="aspect-square rounded-[2rem]" />
          <ShimmerBase className="h-5 w-3/4" />
        </div>
      ))}
    </div>
  </div>
);

export default FavoritesShimmer;
