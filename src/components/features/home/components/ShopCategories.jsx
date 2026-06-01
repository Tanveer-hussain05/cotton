"use client";

import React from 'react';
import Link from 'next/link';
import { products } from "@/lib/data";

const CategoryCard = ({ name, slug }) => {

  const categoryProduct = products.find((p) => p.category === slug);
  

  const fallbackProduct = products[Math.floor(Math.random() * products.length)];
  
  const imagePath = categoryProduct 
    ? categoryProduct.image 
    : (fallbackProduct ? fallbackProduct.image : "/images/placeholder.png");

  return (
  
    <div className="flex flex-col items-center bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 min-w-[140px] flex-1 group">
      <h3 className="text-gray-900 font-bold text-center mb-4 h-10 flex items-center text-xs md:text-sm">
        {name}
      </h3>
      
      
      <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-lg bg-gray-50 flex items-center justify-center p-2">
        <img 
          src={imagePath} 
          alt={name} 
          className="object-contain w-full h-full group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/150?text=Baby+Product";
          }}
        />
      </div>

      <Link 
        href={`/category/${slug}`}
        className="text-teal-600 text-[10px] md:text-xs font-bold hover:text-teal-700 uppercase tracking-wider"
      >
        Shop now
      </Link>
    </div>
  );
};

export default function CategorySection({ categories }) {
  if (!categories || categories.length === 0) return null;

  return (
    <section className="py-10 px-4 mx-auto max-w-screen-2xl">
      <div className="max-w-7xl mx-auto">
        <div className="flex overflow-x-auto gap-4 pb-6 no-scrollbar lg:grid lg:grid-cols-8 lg:overflow-visible">
          {categories.map((category) => (
            <CategoryCard 
              key={category.id} 
              name={category.name} 
              slug={category.slug} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}