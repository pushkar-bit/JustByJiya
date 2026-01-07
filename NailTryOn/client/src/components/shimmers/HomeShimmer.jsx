import React from 'react';
import ShimmerBase from './ShimmerBase';

const HomeShimmer = () => (
  <div className="p-6 space-y-8 lg:p-10">
    <ShimmerBase className="h-48 w-full rounded-[2.5rem]" />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {Array(8).fill(0).map((_, i) => (
        <div key={i} className="space-y-4">
          <ShimmerBase className="aspect-square rounded-[2rem]" />
          <ShimmerBase className="h-6 w-3/4" />
          <ShimmerBase className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  </div>
);

export default HomeShimmer;
