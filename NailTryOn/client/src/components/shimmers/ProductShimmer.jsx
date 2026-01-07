import React from 'react';
import ShimmerBase from './ShimmerBase';

const ProductShimmer = () => (
  <div className="p-6 md:p-12 md:flex gap-12">
    <ShimmerBase className="md:w-1/2 aspect-square rounded-[3.5rem]" />
    <div className="md:w-1/2 space-y-8 mt-10 md:mt-0 py-4">
      <ShimmerBase className="h-16 w-3/4 rounded-[2rem]" />
      <div className="space-y-4">
        <ShimmerBase className="h-5 w-full" />
        <ShimmerBase className="h-5 w-full" />
        <ShimmerBase className="h-5 w-2/3" />
      </div>
      <ShimmerBase className="h-16 w-full rounded-[2rem] mt-12" />
    </div>
  </div>
);

export default ProductShimmer;
