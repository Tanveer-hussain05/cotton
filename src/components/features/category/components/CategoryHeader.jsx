import { SlidersHorizontal } from "lucide-react";

export default function CategoryHeader({ resultsCount, categoryName }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <p className="text-sm text-gray-600">
        {resultsCount} results for <span className="font-semibold text-gray-900">"{categoryName ?? "Baby Swings"}"</span>
      </p>
      <div className="flex items-center gap-2">
        <button className="md:hidden flex items-center gap-1 text-sm border border-gray-300 rounded px-3 py-1.5">
          <SlidersHorizontal size={14} /> Filters
        </button>
        <select className="text-sm border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-primary-400">
          <option>Sort by: Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Avg. Customer Review</option>
          <option>Newest Arrivals</option>
        </select>
      </div>
    </div>
  );
}