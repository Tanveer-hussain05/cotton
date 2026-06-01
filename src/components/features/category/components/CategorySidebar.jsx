import Link from "next/link";

export default function CategorySidebar({ categories, currentSlug, searchParams }) {
  return (
    <aside className="hidden md:block w-52 flex-shrink-0">
      <div className="bg-white rounded-lg border border-gray-200 p-4 sticky top-24">
        {/* Department */}
        <h3 className="font-bold text-sm mb-3">Department</h3>
        <ul className="space-y-1.5 mb-5">
          {categories.slice(0, -1).map((cat) => (
            <li key={cat.id}>
              <Link
                href={`/category/${cat.slug}`}
                className={`text-sm hover:text-primary-500 block ${
                  cat.slug === currentSlug ? "text-primary-500 font-semibold" : "text-gray-700"
                }`}
              >
                {cat.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Price */}
        <h3 className="font-bold text-sm mb-3">Price</h3>
        <ul className="space-y-1.5 mb-5 text-sm text-gray-700">
          {["Under 50", "50 to 100", "100 to 200", "Above 200"].map((r) => (
            <li key={r}>
              <label className="flex items-center gap-2 cursor-pointer hover:text-primary-500">
                <input type="checkbox" className="accent-primary-400" />
                {r} JDs
              </label>
            </li>
          ))}
        </ul>

        {/* Brand */}
        <h3 className="font-bold text-sm mb-3">Brand</h3>
        <ul className="space-y-1.5 mb-5 text-sm text-gray-700">
          {["Graco", "Chicco", "Evenflo", "Pampers", "Mast-Pool"].map((b) => (
            <li key={b}>
              <label className="flex items-center gap-2 cursor-pointer hover:text-primary-500">
                <input type="checkbox" className="accent-primary-400" defaultChecked={searchParams?.brand === b} />
                {b}
              </label>
            </li>
          ))}
        </ul>

        {/* Availability */}
        <h3 className="font-bold text-sm mb-3">Availability</h3>
        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
          <input type="checkbox" className="accent-primary-400" defaultChecked />
          In Stock Only
        </label>
      </div>
    </aside>
  );
}