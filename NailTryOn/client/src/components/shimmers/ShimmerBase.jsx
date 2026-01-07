import React from 'react';

const ShimmerBase = ({ className }) => (
  <div className={`animate-pulse bg-gradient-to-r from-pink-100 via-purple-50 to-blue-50 rounded-2xl ${className}`}></div>
);

export default ShimmerBase;
