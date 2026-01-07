import React from 'react';
import ShimmerBase from './ShimmerBase';

const CartShimmer = () => (
  <div className="p-6 lg:p-12 space-y-8">
    <ShimmerBase className="h-14 w-2/5 mb-10 rounded-2xl" />
    <div className="space-y-6">
      {Array(3).fill(0).map((_, i) => (
        <div key={i} className="flex gap-6 p-6 border border-gray-100 rounded-[2.5rem]">
          <ShimmerBase className="w-24 h-24 rounded-2xl flex-shrink-0" />
          <div className="flex-1 space-y-4 py-2">
            <ShimmerBase className="h-7 w-1/2" />
            <ShimmerBase className="h-5 w-1/4" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default CartShimmer;
