import { formatPrice } from "@/lib/utils";

export default function OrderHeader({ order }) {
  return (
    <div className="bg-gray-50 px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-gray-500 border-b border-gray-200">
      <div>
        <div className="uppercase font-semibold mb-0.5">Order Placed</div>
        <div className="text-gray-800">{order.date}</div>
      </div>
      <div>
        <div className="uppercase font-semibold mb-0.5">Total</div>
        <div className="text-gray-800">{formatPrice(order.total)}</div>
      </div>
      <div>
        <div className="uppercase font-semibold mb-0.5">Ship To</div>
        <div className="text-gray-800">{order.shippingAddress.fullName}</div>
      </div>
      <div className="text-right">
        <div className="font-semibold text-gray-700">Order #{order.orderNumber}</div>
        <div className="flex gap-2 justify-end mt-0.5">
          <button className="text-blue-600 hover:underline">View order details</button>
          <span>|</span>
          <button className="text-blue-600 hover:underline">Invoice</button>
        </div>
      </div>
    </div>
  );
}