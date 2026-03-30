"use client";
const SkeletonCard = () => {
  return (
    <div className="p-3 border border-gray-200 rounded space-y-3">
      <div className="h-20 bg-gray-300 animate-pulse rounded"></div>
      <div className="h-4 w-1/4 bg-gray-300 animate-pulse rounded"></div>
      <div className="h-4 w-1/2 bg-gray-300 animate-pulse rounded"></div>
      <div className="h-4 bg-gray-300 animate-pulse rounded"></div>
    </div>
  );
};

export default SkeletonCard;
