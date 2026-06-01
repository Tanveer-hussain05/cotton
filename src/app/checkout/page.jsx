"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, CheckCircle } from "lucide-react";
import { products, mockAddress } from "@/lib/data"; // Import theek karlein
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

// Cart logic (Usually ye context se aati hai, par testing ke liye theek hai)
const cartItems = [
  { product: products[0], quantity: 1 },
  { product: products[1], quantity: 2 },
];

const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDelivery, setSelectedDelivery] = useState("standard");
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Order Success Screen
  if (orderPlaced) {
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

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      {/* Checkout Header */}
      <div className="flex items-center justify-between mb-8 border-b pb-4">
        <div className="flex items-center gap-2">
          <div className="bg-primary-400 text-white font-black text-xs px-1.5 py-0.5 rounded">COTTON</div>
          <span className="font-black text-xl tracking-tight">BOX</span>
        </div>
        <h1 className="text-lg font-semibold text-gray-700">Checkout ({cartItems.length} items)</h1>
        <Lock size={20} className="text-gray-400" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          
          {/* Step 1: Shipping */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="flex items-center justify-between p-4 bg-gray-50/50">
              <h2 className={`font-bold ${currentStep === 1 ? "text-primary-500" : "text-gray-800"}`}>
                1. Shipping Address
              </h2>
              {currentStep > 1 && (
                <button onClick={() => setCurrentStep(1)} className="text-sm text-blue-600 font-medium">Change</button>
              )}
            </div>
            {currentStep === 1 ? (
              <div className="p-4 border-t">
                <div className="border-2 border-primary-400 bg-primary-50 rounded-xl p-4 mb-4">
                  <p className="font-bold">{mockAddress.fullName}</p>
                  <p className="text-sm text-gray-600">{mockAddress.street}, {mockAddress.city}</p>
                  <p className="text-sm text-gray-600">{mockAddress.phone}</p>
                  <Button size="sm" className="mt-4" onClick={() => setCurrentStep(2)}>Deliver to this address</Button>
                </div>
              </div>
            ) : (
              <div className="px-4 pb-4 text-sm text-gray-500">
                {mockAddress.fullName}, {mockAddress.street}
              </div>
            )}
          </div>

          {/* Step 2: Delivery */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="flex items-center justify-between p-4 bg-gray-50/50">
              <h2 className={`font-bold ${currentStep === 2 ? "text-primary-500" : "text-gray-800"}`}>
                2. Delivery Options
              </h2>
            </div>
            {currentStep === 2 && (
              <div className="p-4 border-t space-y-3">
                <label className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition-all ${selectedDelivery === 'standard' ? 'border-primary-400 bg-primary-50' : ''}`}>
                  <input type="radio" checked={selectedDelivery === "standard"} onChange={() => setSelectedDelivery("standard")} className="mt-1" />
                  <div>
                    <p className="font-bold text-sm">Standard Delivery - FREE</p>
                    <p className="text-xs text-gray-500">3-5 Business Days</p>
                  </div>
                </label>
                <Button className="w-full" onClick={() => setCurrentStep(3)}>Continue to Payment</Button>
              </div>
            )}
          </div>

          {/* Step 3: Payment (Fixing syntax here) */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="p-4 bg-gray-50/50">
               <h2 className={`font-bold ${currentStep === 3 ? "text-primary-500" : "text-gray-800"}`}>
                3. Payment Method
              </h2>
            </div>
            {currentStep === 3 && (
              <div className="p-4 border-t space-y-4">
                <div className="space-y-2">
                  <Input placeholder="Card Number" />
                  <div className="grid grid-cols-2 gap-2">
                    <Input placeholder="MM/YY" />
                    <Input placeholder="CVC" />
                  </div>
                </div>
                <Button className="w-full" onClick={() => setCurrentStep(4)}>Review Order</Button>
              </div>
            )}
          </div>

          {/* Step 4: Final Review */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="p-4 bg-gray-50/50">
              <h2 className={`font-bold ${currentStep === 4 ? "text-primary-500" : "text-gray-800"}`}>
                4. Review & Place Order
              </h2>
            </div>
            {currentStep === 4 && (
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
            )}
          </div>
        </div>

        {/* Right Sidebar: Sticky Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24 shadow-sm">
             <h3 className="font-bold text-lg mb-4">Order Summary</h3>
             <div className="space-y-3 text-sm border-b pb-4 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Items:</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Shipping:</span>
                  <span>FREE</span>
                </div>
             </div>
             <div className="flex justify-between font-black text-xl text-red-600">
                <span>Total:</span>
                <span>{formatPrice(subtotal)}</span>
             </div>
             <p className="text-[10px] text-gray-400 mt-4 leading-tight">
               By clicking Place Order, you agree to our Terms & Conditions.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}