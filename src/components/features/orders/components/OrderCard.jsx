import Link from "next/link";
import { Truck, RotateCcw } from "lucide-react";
import Button from "@/components/ui/Button";
import OrderHeader from "./OrderHeader";

export default function OrderCard({ order }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm mb-5">
    
      <OrderHeader order={order} />

      <div className="p-4">
        {/* Status */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-green-500 rounded-full" />
          <p className="font-semibold text-green-700">Delivered Apr 5, 2024</p>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Your package was left at the front door or porch. Return window closed on May 5, 2024.
        </p>

        {/* Ordered Items List */}
        {order.items.map((item) => (
          <div key={item.product.id} className="flex gap-4 mb-4 items-start">
            <Link href={`/product/${item.product.slug}`}>
              <img 
                src={item.product.image} 
                alt={item.product.name} 
                width={80} 
                height={80} 
                className="rounded-lg object-cover border border-gray-200 min-w-[80px]" 
              />
            </Link>
            <div className="flex-1">
              <Link
                href={`/product/${item.product.slug}`}
                className="text-sm text-blue-600 hover:underline font-medium block leading-snug"
              >
                {item.product.name}
              </Link>
              <div className="flex gap-2 mt-3">
                <Button size="sm" variant="outline">Buy it again</Button>
                <Button size="sm" variant="ghost">View your item</Button>
              </div>
            </div>
          </div>
        ))}

        {/* Operational Flow Actions Wrapper */}
        <div className="border-t pt-4 flex flex-wrap gap-2 mt-2">
          <Button size="sm" variant="outline" className="flex items-center gap-1">
            <Truck size={14} /> Track package
          </Button>
          <Button size="sm" variant="outline" className="flex items-center gap-1">
            <RotateCcw size={14} /> Return or replace items
          </Button>
          <Button size="sm" variant="outline">Share gift receipt</Button>
          <Button size="sm" variant="outline">Write a product review</Button>
        </div>
      </div>
    </div>
  );
}