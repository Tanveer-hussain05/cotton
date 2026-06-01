import Link from "next/link";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export default function CartOrderSummary({ 
  subtotal, 
  totalItems, 
  promoCode, 
  setPromoCode 
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-24">
      <div className="mb-4">
        <p className="text-sm font-medium mb-2">Gift Cards &amp; Promotional Codes</p>
        <div className="flex gap-2">
          <input
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            placeholder="Enter code"
            className="flex-1 border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-primary-400"
          />
          <Button size="sm" variant="outline">Apply</Button>
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm mb-4 cursor-pointer">
        <input type="checkbox" className="accent-primary-400" />
        Accept Terms &amp; Conditions
      </label>

      <Link href="/checkout">
        <Button className="w-full" size="lg">Proceed to checkout</Button>
      </Link>

      <div className="border-t mt-4 pt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal ({totalItems} items):</span>
          <span className="font-bold">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Shipping &amp; handling:</span>
          <span className="text-green-600 font-semibold">$0.00</span>
        </div>
        <div className="flex justify-between border-t pt-2">
          <span className="font-bold">Subtotal:</span>
          <span className="font-bold">{formatPrice(subtotal)}</span>
        </div>
      </div>
    </div>
  );
}