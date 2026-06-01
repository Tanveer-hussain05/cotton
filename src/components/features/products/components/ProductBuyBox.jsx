import { Truck, Shield, RotateCcw } from "lucide-react";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export default function ProductBuyBox({ product }) {
  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-24">
        <div className="text-2xl font-black mb-1">{formatPrice(product.price)}</div>
        {product.originalPrice && (
          <p className="text-sm text-gray-400 line-through mb-3">List: {formatPrice(product.originalPrice)}</p>
        )}

        <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
          <Truck size={14} className="text-green-600" />
          <span>FREE delivery on eligible orders</span>
        </div>

        <div className={`text-sm font-semibold mb-4 ${product.inStock ? "text-green-600" : "text-red-500"}`}>
          {product.inStock ? "In Stock" : "Out of Stock"}
        </div>

        <div className="flex items-center gap-2 mb-4">
          <label className="text-sm text-gray-600">Qty:</label>
          <select className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-primary-400">
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </div>

        <Button className="w-full mb-2" size="lg">Add to Cart</Button>
        <Button variant="secondary" className="w-full" size="lg">Buy Now</Button>

        <div className="mt-4 space-y-2 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <Shield size={12} /> Secure transaction
          </div>
          <div className="flex items-center gap-2">
            <RotateCcw size={12} /> Easy returns
          </div>
        </div>
      </div>
    </div>
  );
}
