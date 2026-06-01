import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export default function StepReview({ currentStep, cartItems, subtotal, setOrderPlaced }) {
  if (currentStep !== 4) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="p-4 bg-gray-50/50">
        <h2 className="font-bold text-primary-500">
          4. Review & Place Order
        </h2>
      </div>
      <div className="p-4 border-t">
        {cartItems.map((item) => (
          <div key={item.product.id} className="flex gap-4 mb-4 border-b pb-4 last:border-0">
            <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded object-cover border" />
            <div>
              <p className="font-medium text-sm">{item.product.name}</p>
              <p className="text-primary-500 font-bold">{formatPrice(item.product.price)}</p>
              <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
            </div>
          </div>
        ))}
        <Button className="w-full h-12 text-lg" onClick={() => setOrderPlaced(true)}>
          Place Order - {formatPrice(subtotal)}
        </Button>
      </div>
    </div>
  );
}