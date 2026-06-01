import { products } from "@/lib/data"; 

import ProductBreadcrumb from "./components/ProductBreadcrumb";
import ProductImages from "./components/ProductImages";
import ProductInfo from "./components/ProductInfo";
import ProductBuyBox from "./components/ProductBuyBox";
import ProductSpecifications from "./components/ProductSpecifications";
import RelatedProducts from "./components/RelatedProducts";
export default function ProductFeature({ slug }) {
  const product = products.find((p) => p.slug === slug) ?? products[0];
  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <ProductBreadcrumb product={product} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
        <ProductImages product={product} />
        <ProductInfo product={product} />
        <ProductBuyBox product={product} />
      </div>

      <ProductSpecifications specifications={product.specifications} />
      
      <RelatedProducts relatedProducts={relatedProducts} />
    </div>
  );
}