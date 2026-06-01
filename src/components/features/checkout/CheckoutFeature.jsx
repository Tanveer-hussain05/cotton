"use client";

import { useState } from "react";
import { products, mockAddress } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

import CheckoutHeader from "./components/CheckoutHeader";
import StepShipping from "./components/StepShipping";
import StepDelivery from "./components/StepDelivery";
import StepPayment from "./components/StepPayment";
import StepReview from "./components/StepReview";
import CheckoutSuccess from "./components/CheckoutSuccess";

const cartItems = [
  { product: products[0], quantity: 1 },
  { product: products[1], quantity: 2 },
];

const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);

export default function CheckoutFeature() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDelivery, setSelectedDelivery] = useState("standard");
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (orderPlaced) {
    return <CheckoutSuccess mockAddress={mockAddress} />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <CheckoutHeader itemCount={cartItems.length} />

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Form: Steps */}
        <div className="lg:col-span-2 space-y-6">
          <StepShipping 
            currentStep={currentStep} 
            setCurrentStep={setCurrentStep} 
            mockAddress={mockAddress} 
          />
          
          <StepDelivery 
            currentStep={currentStep} 
            setCurrentStep={setCurrentStep} 
            selectedDelivery={selectedDelivery} 
            setSelectedDelivery={setSelectedDelivery} 
          />

          <StepPayment 
            currentStep={currentStep} 
            setCurrentStep={setCurrentStep} 
          />

          <StepReview 
            currentStep={currentStep} 
            cartItems={cartItems} 
            subtotal={subtotal} 
            setOrderPlaced={setOrderPlaced} 
          />
        </div>

        {/* Right Sidebar: Sticky Order Summary */}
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