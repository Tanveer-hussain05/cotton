import Link from "next/link";
import { CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";

export default function CheckoutSuccess({ mockAddress }) {
  return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
        <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Order placed, thank you!</h1>
        <p className="text-gray-500 mb-6">Confirmation will be sent to your email.</p>
        <div className="bg-gray-50 rounded-lg p-4 text-sm text-left space-y-2 mb-6 border">
          <div><span className="text-gray-500">Order number:</span> <strong>114-1234567-8901234</strong></div>
          <div><span className="text-gray-500">Shipping to:</span> <strong>{mockAddress.fullName}, {mockAddress.city}</strong></div>
          <div><span className="text-gray-500">Estimated delivery:</span> <strong>Tomorrow, Apr 14</strong></div>
        </div>
        <Link href="/"><Button variant="outline">Continue shopping</Button></Link>
      </div>
    </div>
  );
}