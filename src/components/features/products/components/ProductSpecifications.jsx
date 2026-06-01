export default function ProductSpecifications({ specifications }) {
  if (!specifications) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
      <h2 className="text-lg font-bold mb-4">Product Details</h2>
      <div className="grid sm:grid-cols-2 gap-3">
        {Object.entries(specifications).map(([key, val]) => (
          <div key={key} className="flex gap-3 text-sm">
            <span className="text-gray-500 w-32 flex-shrink-0">{key}</span>
            <span className="text-gray-900">{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}