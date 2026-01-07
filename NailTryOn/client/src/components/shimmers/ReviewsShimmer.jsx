import React from 'react';
import ShimmerBase from './ShimmerBase';

const ReviewsShimmer = () => (
  <div className="p-6 lg:p-10 space-y-12">
    <ShimmerBase className="h-16 w-64 rounded-2xl" />
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array(3).fill(0).map((_, i) => (
        <div key={i} className="p-10 border border-pink-50 rounded-[3rem] space-y-5">
          <div className="flex items-center gap-4">
            <ShimmerBase className="w-12 h-12 rounded-full flex-shrink-0" />
            <ShimmerBase className="h-5 w-32" />
          </div>
          <ShimmerBase className="h-4 w-full" />
          <ShimmerBase className="h-4 w-full" />
          <ShimmerBase className="h-4 w-3/4" />
        </div>
      ))}
    </div>
  </div>
);

export default ReviewsShimmer;
