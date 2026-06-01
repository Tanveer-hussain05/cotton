"use client";
import { useState } from "react";
import { products } from "@/lib/data";

import CartItemRow from "./components/CartItemRow";
import CartOrderSummary from "./components/CartOrderSummary";
import CartEmptyState from "./components/CartEmptyState";
import CartBoughtTogether from "./components/CartBoughtTogether";
import CartSuggestedItem from "./components/CartSuggestedItem";

const initialCartItems = [
  { product: products[0], quantity: 3, style: "Premium" },
  { product: products[1], quantity: 3, style: "Premium" },
];

export default function CartFeature() {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [promoCode, setPromoCode] = useState("");

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalItems = cartItems.reduce((s, i) => s + i.quantity, 0);

  const updateQty = (id, qty) => {
    setCartItems((prev) => prev.map((item) => (item.product.id === id ? { ...item, quantity: qty } : item)));
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-6">
      
        <div className="lg:col-span-2 space-y-4">
          {cartItems.length === 0 ? (
            <CartEmptyState />
          ) : (
            cartItems.map((item) => (
              <CartItemRow
                key={item.product.id}
                item={item}
                updateQty={updateQty}
                removeItem={removeItem}
              />
            ))
          )}
        </div>

       
        <div>
          <CartOrderSummary
            subtotal={subtotal}
            totalItems={totalItems}
            promoCode={promoCode}
            setPromoCode={setPromoCode}
          />
          <CartSuggestedItem product={products[2]} />
        </div>
      </div>

      {/* Bottom Section */}
      <CartBoughtTogether products={products.slice(2, 6)} />
    </div>
  );
}