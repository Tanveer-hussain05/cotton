import Link from "next/link";
// using native <img> for placeholders
import { Heart, Star } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function ProductCard({ product, className }) {
  return (
    <div className={cn("bg-white rounded-lg overflow-hidden group hover:shadow-md transition-shadow", className)}>
      <Link href={`/product/${product.slug}`} className="block relative">
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.discount && (
              <span className="bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                -{product.discount}%
              </span>
            )}
            {product.isNew && (
              <span className="bg-green-500 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                New
              </span>
            )}
            {product.isBestseller && (
              <span className="bg-primary-400 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                Best Seller
              </span>
            )}
          </div>
          {/* Wishlist */}
          <button className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow hover:bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity">
            <Heart size={14} className="text-gray-500" />
          </button>
        </div>
      </Link>

      <div className="p-3">
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm text-gray-800 line-clamp-2 hover:text-primary-500 leading-tight mb-1">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={10}
                className={star <= Math.round(product.rating) ? "fill-primary-400 text-primary-400" : "text-gray-300"}
              />
            ))}
          </div>
          <span className="text-xs text-gray-400">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-gray-900">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Add to cart */}
        <button className="mt-2 w-full bg-primary-400 hover:bg-primary-500 text-white text-xs font-semibold py-1.5 rounded transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
