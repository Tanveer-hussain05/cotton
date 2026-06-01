import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function CategoryBreadcrumb({ categoryName }) {
  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
      <Link href="/" className="hover:text-primary-500">Home</Link>
      <ChevronRight size={14} />
      <span className="text-gray-900 font-medium">{categoryName ?? "Category"}</span>
    </nav>
  );
}