import StarRating from "@/components/ui/StarRating";
import { formatPrice } from "@/lib/utils";

export default function ProductInfo({ product }) {
  return (
    <div className="lg:col-span-1">
      {product.isPremium && (
        <span className="text-xs text-blue-600 font-semibold uppercase tracking-wide">Premium</span>
      )}
      <h1 className="text-xl font-bold text-gray-900 mt-1 mb-3 leading-snug">{product.name}</h1>

      <StarRating rating={product.rating} reviewCount={product.reviewCount} />

      <div className="border-t border-b border-gray-100 py-4 my-4">
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-black text-gray-900">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">List: {formatPrice(product.originalPrice)}</span>
          )}
        </div>
        {product.discount && (
          <p className="text-green-600 text-sm font-medium mt-1">
            You save {formatPrice((product.originalPrice ?? 0) - product.price)} ({product.discount}%)
          </p>
        )}
      </div>

      <div className="flex items-center gap-2 text-sm mb-4">
        <span className={product.inStock ? "text-green-600 font-semibold" : "text-red-500 font-semibold"}>
          {product.inStock ? "✓ In Stock" : "Out of Stock"}
        </span>
      </div>

      {product.description && (
        <p className="text-sm text-gray-600 mb-4 leading-relaxed">{product.description}</p>
      )}

      {product.features && (
        <ul className="space-y-1 mb-4">
          {product.features.map((f) => (
            <li key={f} className="text-sm text-gray-600 flex items-start gap-2">
              <span className="text-primary-400 font-bold mt-0.5">•</span> {f}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}