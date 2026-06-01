export default function CategoryPagination() {
  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      {[1, 2, 3, 4, 5].map((page) => (
        <button
          key={page}
          className={`w-8 h-8 text-sm rounded ${
            page === 1 ? "bg-primary-400 text-white font-bold" : "border border-gray-300 hover:bg-gray-50"
          }`}
        >
          {page}
        </button>
      ))}
    </div>
  );
}