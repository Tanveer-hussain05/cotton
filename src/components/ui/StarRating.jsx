import { Star } from "lucide-react";

export default function StarRating({ rating, reviewCount, size = 14 }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            className={
              star <= Math.floor(rating)
                ? "fill-primary-400 text-primary-400"
                : star - 0.5 <= rating
                ? "fill-primary-200 text-primary-400"
                : "text-gray-300"
            }
          />
        ))}
      </div>
      {reviewCount !== undefined && (
        <span className="text-sm text-blue-600 hover:underline cursor-pointer">
          {reviewCount}
        </span>
      )}
    </div>
  );
}
