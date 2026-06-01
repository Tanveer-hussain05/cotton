import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ProductBreadcrumb({ product }) {
  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 flex-wrap">
      <Link href="/" className="hover:text-primary-500">Home</Link>
      <ChevronRight size={14} />
      <Link href={`/category/${product.category}`} className="hover:text-primary-500 capitalize">
        {product.category}
      </Link>
      <ChevronRight size={14} />
      <span className="text-gray-900 line-clamp-1">{product.name}</span>
    </nav>
  );
}