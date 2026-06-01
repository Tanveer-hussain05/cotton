import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full mx-auto bg-gray-900">
      <div className="text-gray-300">
      

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-3">Get to Know Us</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white">About CottonBox</Link></li>
              <li><Link href="#" className="hover:text-white">Careers</Link></li>
              <li><Link href="#" className="hover:text-white">Press Releases</Link></li>
              <li><Link href="#" className="hover:text-white">CottonBox Science</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Make Money with Us</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white">Sell on CottonBox</Link></li>
              <li><Link href="#" className="hover:text-white">Protect and build your brand</Link></li>
              <li><Link href="#" className="hover:text-white">Supply to CottonBox</Link></li>
              <li><Link href="#" className="hover:text-white">Become an Affiliate</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">CottonBox Payment</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white">Visa & Mastercard</Link></li>
              <li><Link href="#" className="hover:text-white">Shop with Points</Link></li>
              <li><Link href="#" className="hover:text-white">Reload Your Balance</Link></li>
              <li><Link href="#" className="hover:text-white">Currency Converter</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Let Us Help You</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/account" className="hover:text-white">Your Account</Link></li>
              <li><Link href="/orders" className="hover:text-white">Your Orders</Link></li>
              <li><Link href="/gift-cards" className="hover:text-white">Gift Cards</Link></li>
              <li><Link href="#" className="hover:text-white">Shipping Rates</Link></li>
              <li><Link href="#" className="hover:text-white">Returns & Replacements</Link></li>
              <li><Link href="#" className="hover:text-white">Help</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white">Conditions of Use</Link>
            <Link href="#" className="hover:text-white">Privacy Notice</Link>
            <Link href="#" className="hover:text-white">Consumer Health Data Privacy Disclosure</Link>
          </div>
          <p>© 2024, CottonBox.com, Inc. or its affiliates</p>
        </div>
      </div>
      </div>
    </footer>
  );
}
