import React from 'react';

const ProductSkeleton = () => {
  return (
    <div className="w-full flex flex-col space-y-3">
      {/* 3:4 Aspect Ratio Image Skeleton */}
      <div className="w-full aspect-[3/4] skeleton-shimmer rounded-sm border border-[#E5E3DF] dark:border-neutral-800" />
      
      {/* Category Pill Skeleton */}
      <div className="h-3 w-16 skeleton-shimmer rounded-sm" />

      {/* Title Skeleton */}
      <div className="h-4 w-3/4 skeleton-shimmer rounded-sm" />

      {/* Price Skeleton */}
      <div className="h-4 w-1/3 skeleton-shimmer rounded-sm" />
    </div>
  );
};

export default ProductSkeleton;
