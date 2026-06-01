import Link from "next/link";

export default function BrandSection({ brands }) {
  return (
    <section className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-10 bg-white">
    
        {/* Header with View All Link */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold text-gray-900">Shop by Brand</h2>
          <Link
            href="/brands"
            className="text-[#007185] hover:text-[#C7511F] text-sm font-medium hover:underline"
          >
            View all brands
          </Link>
        </div>

        {/* Circular Brands Grid */}
        <div className="flex flex-wrap md:flex-nowrap justify-between gap-6 overflow-x-auto scrollbar-none">
          {brands.map((brand) => (
            <Link
              key={brand}
              href={`/category/strollers?brand=${brand}`}
              className="flex flex-col items-center group min-w-[120px]"
            >
              {/* Circle Container */}
              <div className="w-24 h-24 sm:w-32 sm:h-32 bg-[#F7F8F8] rounded-full flex items-center justify-center border border-gray-100 group-hover:shadow-md transition-all duration-300 mb-3">
                <span className="font-bold text-gray-900 text-center px-2">
                  {brand}
                </span>
              </div>

              {/* Brand Name Text Below */}
              <span className="text-sm text-gray-800 font-medium group-hover:text-[#007185]">
                {brand}
              </span>
            </Link>
          ))}
        </div>
  
    </section>
  );
}
