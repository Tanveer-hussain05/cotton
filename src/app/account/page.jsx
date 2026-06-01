import Link from "next/link";
import { ShoppingBag, Shield, MapPin, CreditCard, Phone, Gift } from "lucide-react";

const accountOptions = [
  {
    icon: ShoppingBag,
    title: "Your Orders",
    description: "Track, return, or buy items again",
    href: "/orders",
  },
  {
    icon: Shield,
    title: "Login & security",
    description: "Edit login, name, and mobile number",
    href: "#",
  },
  {
    icon: MapPin,
    title: "Your Addresses",
    description: "Edit addresses for orders and gifts",
    href: "#",
  },
  {
    icon: CreditCard,
    title: "Payment options",
    description: "Edit or add payment methods",
    href: "#",
  },
  {
    icon: Gift,
    title: "Your Wishlist",
    description: "View and manage your saved items",
    href: "/wishlist",
  },
  {
    icon: Phone,
    title: "Contact Us",
    description: "Contact our customer service team",
    href: "#",
  },
];

export default function AccountPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">Your Account</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {accountOptions.map((option) => (
          <Link
            key={option.title}
            href={option.href}
            className="bg-white rounded-xl border border-gray-200 p-5 hover:border-primary-400 hover:shadow-sm transition-all group flex items-start gap-4"
          >
            <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-primary-50">
              <option.icon size={24} className="text-gray-600 group-hover:text-primary-500" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900 group-hover:text-primary-500">{option.title}</h2>
              <p className="text-sm text-gray-500 mt-0.5">{option.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
