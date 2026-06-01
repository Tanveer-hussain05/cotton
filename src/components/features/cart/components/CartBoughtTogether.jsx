import ProductCard from "@/components/ui/ProductCard";

export default function CartBoughtTogether({ products }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold mb-4">Customers who bought this also bought</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}