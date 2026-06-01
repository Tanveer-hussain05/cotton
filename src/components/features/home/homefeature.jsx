

import React from 'react';
import Hero from "./components/Hero";
import ProductSection from "./components/ProductSection";
import PromoSection from "./components/PromoSection";
import BrandSection from "./components/BrandSection";
import RecommendedSection from "./components/RecommendedSection";
import NewArrivals from "./components/NewArrivals";
import CategorySection from "./components/ShopCategories"; 
import { products, brands, categories } from "@/lib/data";

export default function Home() {
  
  const bestsellers = products.filter((p) => p.isBestseller);
  const strollers = products.filter((p) => p.category === "strollers");
  const swings = products.filter((p) => p.category === "swings");

  const newArrivalsData = products.slice(0, 10);

  return (
    <div className="space-y-10 pb-10">
      
      <Hero />

      {/* 1. Shop by Category */}
      <CategorySection categories={categories} />

      {/* 2. Best Sellers */}
      <ProductSection
        title="Best Sellers in Baby"
        products={[...bestsellers, ...products.slice(2, 5)]}
      />

      {/* 3. Promo Banners */}
      <PromoSection strollers={strollers} swings={swings} />

      {/* 4. New Arrivals */}
      <NewArrivals products={newArrivalsData} />

      {/* 5. Brands */}
      <BrandSection brands={brands} />

      {/* 6. Recommended for You */}
      <RecommendedSection products={products.slice(0, 10)} />
    </div>
  );
}


