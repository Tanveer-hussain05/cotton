import Link from "next/link";
import { Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";

const formatPrice = (price) => `${price} JDs`;

export default function WishlistItemCard({ product, onRemove }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden group hover:shadow-md transition-shadow relative">
      {/* Remove Button */}
      <button
        onClick={() => onRemove(product.id)}
        className="absolute top-2 right-2 z-10 bg-white/80 p-1.5 rounded-full text-gray-400 hover:text-red-500 hover:bg-white shadow-sm transition-colors"
        title="Remove from wishlist"
      >
        <Trash2 size={16} />
      </button>

      {/* Product Image Link */}
      <Link href={`/product/${product.slug}`} className="block relative">
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.discount && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded">
              -{product.discount}%
            </span>
          )}
        </div>
      </Link>

      {/* Product Details */}
      <div className="p-3">
        <Link href={`/product/${product.slug}`}>
          <p className="text-sm text-gray-800 line-clamp-2 hover:text-primary-500 mb-1">
            {product.name}
          </p>
        </Link>
        <div className="flex items-center gap-2 mb-2">
          <span className="font-bold">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
        <p className={`text-xs mb-2 ${product.inStock ? "text-green-600" : "text-red-500"}`}>
          {product.inStock ? "In Stock" : "Out of Stock"}
        </p>
        <Button size="sm" className="w-full">
          Add to Cart
        </Button>
      </div>
    </div>
  );
}