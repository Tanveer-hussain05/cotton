"use client";

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";

const parseWishlist = () => {
  const raw = localStorage.getItem("wishlist");
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Invalid wishlist JSON in localStorage", error);
    return [];
  }
};

export default function ProductImages({ product }) {

  const allImages = product.images && product.images.length > 0 ? product.images : [product.image];
  const [activeImage, setActiveImage] = useState(allImages[0]);
  
  
  const [isFavourite, setIsFavourite] = useState(false);
 
 
  useEffect(() => {
    const currentWishlist = parseWishlist();
    const found = currentWishlist.some((item) => item.id === product.id);
    setIsFavourite(found);
  }, [product.id]);

 
  const toggleWishlist = () => {
    const currentWishlist = parseWishlist();
    if (isAlreadyInWishlist) {
      
      updatedWishlist = currentWishlist.filter((item) => item.id !== product.id);
      setIsFavourite(false);
    } else {
     
      updatedWishlist = [...currentWishlist, product];
      setIsFavourite(true);
    }

   
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  return (
    <div className="lg:col-span-1">
      
      <div className="bg-white rounded-xl overflow-hidden border border-gray-200 mb-3 relative">
        <div className="relative aspect-square">
          <img 
            src={activeImage} 
            alt={product.name} 
            className="w-full h-full object-cover transition-all duration-300" 
          />
          
          {product.discount && (
            <span className="absolute top-3 left-3 bg-red-500 text-white text-sm font-bold px-2 py-1 rounded z-10">
              -{product.discount}%
            </span>
          )}

         
          <button
            onClick={toggleWishlist}
            className="absolute top-3 right-3 bg-white p-2.5 rounded-full shadow-md hover:scale-110 active:scale-95 transition-all z-10 group"
            title={isFavourite ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <Heart
              size={22}
              className={`transition-colors duration-300 ${
                isFavourite 
                  ? "fill-red-500 text-red-500" 
                  : "text-gray-400 group-hover:text-red-500"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Thumbnails Gallery Strip */}
      <div className="flex gap-2">
        {allImages.map((img, i) => (
          <div 
            key={i} 
            onClick={() => setActiveImage(img)} 
            className={`w-16 h-16 rounded border-2 cursor-pointer overflow-hidden transition-all ${
              activeImage === img ? "border-amber-500 scale-95" : "border-gray-200 hover:border-amber-400"
            }`}
          >
            <img src={img} alt="" width={64} height={64} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}