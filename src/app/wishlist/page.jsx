"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";

const formatPrice = (price) => `${price} JDs`;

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
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <Heart size={48} className="text-gray-300 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-gray-600 mb-2">
            Your wishlist is empty
          </h2>
          <p className="text-gray-500 mb-6">
            Save items you love to your wishlist.
          </p>
          <Link href="/category/all">
            <Button>Start Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden group hover:shadow-md transition-shadow relative"
            >
             
              <button
                onClick={() => removeFromWishlist(product.id)}
                className="absolute top-2 right-2 z-10 bg-white/80 p-1.5 rounded-full text-gray-400 hover:text-red-500 hover:bg-white shadow-sm transition-colors"
                title="Remove from wishlist"
              >
                <Trash2 size={16} />
              </button>

              <Link href={`/product/${product.slug}`} className="block relative">
                <div className="relative aspect-square overflow-hidden bg-gray-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.discount && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                      -{product.discount}%
                    </span>
                  )}
                </div>
              </Link>
              <div className="p-3">
                <Link href={`/product/${product.slug}`}>
                  <p className="text-sm text-gray-800 line-clamp-2 hover:text-primary-500 mb-1">
                    {product.name}
                  </p>
                </Link>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-bold">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-xs text-gray-400 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
                <p
                  className={`text-xs mb-2 ${
                    product.inStock ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </p>
                <Button size="sm" className="w-full">
                  Add to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}