import React from 'react';
import ShimmerBase from './ShimmerBase';

const ProfileShimmer = () => (
  <div className="p-6 py-20 flex flex-col items-center space-y-12">
    <ShimmerBase className="w-40 h-40 rounded-full" />
    <ShimmerBase className="h-10 w-48 rounded-2xl" />
    <div className="w-full max-w-md space-y-5">
      <ShimmerBase className="h-16 w-full rounded-[1.5rem]" />
      <ShimmerBase className="h-16 w-full rounded-[1.5rem]" />
      <ShimmerBase className="h-16 w-full rounded-[1.5rem]" />
    </div>
  </div>
);

export default ProfileShimmer;
