import Link from "next/link";
import { Trash2, Share2 } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export default function CartItemRow({ item, updateQty, removeItem }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex gap-4">
        <Link href={`/product/${item.product.slug}`} className="flex-shrink-0">
          <img
            src={item.product.image}
            alt={item.product.name}
            width={100}
            height={100}
            className="rounded-lg object-cover"
          />
        </Link>
        <div className="flex-1">
          <div className="flex justify-between gap-2">
            <div>
              <Link
                href={`/product/${item.product.slug}`}
                className="font-medium text-blue-600 hover:underline line-clamp-2"
              >
                {item.product.name}
              </Link>
              {item.product.inStock && (
                <p className="text-xs text-green-600 mt-0.5">In stock</p>
              )}
              {item.style && (
                <p className="text-xs text-gray-500 mt-0.5">Style: {item.style}</p>
              )}
            </div>
            <div className="text-right flex-shrink-0">
              <span className="font-bold text-lg">
                {formatPrice(item.product.price * item.quantity)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-3 flex-wrap">
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">Qty:</label>
              <select
                value={item.quantity}
                onChange={(e) => updateQty(item.product.id, Number(e.target.value))}
                className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-primary-400"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <button
              onClick={() => removeItem(item.product.id)}
              className="text-sm text-blue-600 hover:text-red-500 flex items-center gap-1"
            >
              <Trash2 size={14} /> Delete
            </button>
            <button className="text-sm text-blue-600 hover:underline">Save for later</button>
            <button className="text-sm text-blue-600 hover:underline flex items-center gap-1">
              <Share2 size={14} /> Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}