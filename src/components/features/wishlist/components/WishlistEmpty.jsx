import Link from "next/link";
import { Heart } from "lucide-react";
import Button from "@/components/ui/Button";

export default function WishlistEmpty() {
  return (
    <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
      <Heart size={48} className="text-gray-300 mx-auto mb-4" />
      <h2 className="text-lg font-semibold text-gray-600 mb-2">
        Your wishlist is empty
      </h2>
      <p className="text-gray-500 mb-6">
        Save items you love to your wishlist.
      </p>
      <Link href="/category/all">
        <Button>Start Shopping</Button>
      </Link>
    </div>
  );
}