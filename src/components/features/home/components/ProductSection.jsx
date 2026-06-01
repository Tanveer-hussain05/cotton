import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";

export default function ProductSection({ title, products }) {
  return (
    <section className="w-full bg-[#E3E6E6]">
      <div className="max-w-screen-2xl mx-auto bg-white">
      <div className="px-4 sm:px-6 py-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg md:text-xl font-bold text-gray-900 tracking-tight">
            {title}
          </h2>

          <Link
            href="/category/strollers"
            className="text-sm font-medium text-cyan-700 hover:text-orange-600 hover:underline flex items-center gap-0.5 transition-colors"
          >
            Shop all best sellers <ChevronRight size={16} strokeWidth={2.5} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
