"use client";

import { useState, useEffect } from "react";
import WishlistEmpty from "./components/WishlistEmpty";
import WishlistItemCard from "./components/WishlistItemCard";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    let parsedWishlist = [];
    const savedWishlist = localStorage.getItem("wishlist");

    if (savedWishlist) {
      try {
        parsedWishlist = JSON.parse(savedWishlist);
      } catch (e) {
        console.error("Error parsing wishlist data", e);
      }
    }

    setWishlist(Array.isArray(parsedWishlist) ? parsedWishlist : []);
    setLoading(false);
  }, []);

  
  const removeFromWishlist = (productId) => {
    const updatedWishlist = wishlist.filter((item) => item.id !== productId);
    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center text-gray-500 text-sm">
        Loading your wishlist...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-2xl font-bold mb-6">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <WishlistEmpty />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {wishlist.map((product) => (
            <WishlistItemCard
              key={product.id}
              product={product}
              onRemove={removeFromWishlist}
            />
          ))}
        </div>
      )}
    </div>
  );
}