import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function OrdersBreadcrumb() {
  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
      <Link href="/account" className="hover:text-primary-500">Your Account</Link>
      <ChevronRight size={14} />
      <span className="text-gray-900 font-medium">Your Orders</span>
    </nav>
  );
}