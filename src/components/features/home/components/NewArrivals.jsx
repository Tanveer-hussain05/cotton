import ProductCard from "@/components/ui/ProductCard";

export default function NewArrivals({ products }) {
  return (
    <section className="max-w-screen-2xl mx-auto bg-white">
      <div className=" px-4 sm:px-6 py-8">
      <h2 className="text-xl font-bold text-gray-900 mb-6">
        New Arrivals
      </h2>

    
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {products.map((product) => (
          <ProductCard
            key={product.slug}
            product={product}
          />
        ))}
      </div>
      </div>
    </section>
  );
}