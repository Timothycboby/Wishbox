const LoadingSkeleton = () => {
  return (
    <div className="animate-pulse">
      <div className="bg-soft-beige rounded-lg h-64 mb-4"></div>
      <div className="h-4 bg-soft-beige rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-soft-beige rounded w-1/2"></div>
    </div>
  );
};

export const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
      <div className="bg-soft-beige h-48 w-full"></div>
      <div className="p-4">
        <div className="h-4 bg-soft-beige rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-soft-beige rounded w-1/2 mb-4"></div>
        <div className="h-8 bg-soft-beige rounded w-full"></div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;

