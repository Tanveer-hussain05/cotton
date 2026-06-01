import Link from "next/link";
import Button from "@/components/ui/Button";

export default function CartEmptyState() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
      <p className="text-gray-500 mb-4">Your cart is empty</p>
      <Link href="/">
        <Button>Continue Shopping</Button>
      </Link>
    </div>
  );
}