import { Lock } from "lucide-react";

export default function CheckoutHeader({ itemCount }) {
  return (
    <div className="flex items-center justify-between mb-8 border-b pb-4">
      <div className="flex items-center gap-2">
        <div className="bg-primary-400 text-white font-black text-xs px-1.5 py-0.5 rounded">COTTON</div>
        <span className="font-black text-xl tracking-tight">BOX</span>
      </div>
      <h1 className="text-lg font-semibold text-gray-700">Checkout ({itemCount} items)</h1>
      <Lock size={20} className="text-gray-400" />
    </div>
  );
}