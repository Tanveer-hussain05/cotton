import { formatPrice } from "@/lib/utils";

export default function CartSuggestedItem({ product }) {
  return (
    <div className="mt-4 bg-white rounded-xl border border-gray-200 p-4">
      <h3 className="font-semibold text-sm mb-3">Suggested for you</h3>
      <div className="flex gap-3 items-center">
        <img src={product.image} alt={product.name} width={60} height={60} className="rounded" />
        <div className="flex-1">
          <p className="text-xs text-gray-700 line-clamp-2">{product.name}</p>
          <p className="text-sm font-bold">{formatPrice(product.price)}</p>
          <button className="text-xs bg-primary-400 hover:bg-primary-500 text-white px-2 py-0.5 rounded mt-1">
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}