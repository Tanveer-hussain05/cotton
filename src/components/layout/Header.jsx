"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  MapPin,
  Package,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";


const categories = [
  { id: 1, name: "Strollers", slug: "strollers" },
  { id: 2, name: "Swings", slug: "swings" },
  { id: 3, name: "Walkers", slug: "walkers" },
  { id: 4, name: "Car Seats", slug: "car-seats" },
  { id: 5, name: "Electric Toys", slug: "electric-toys" },
  { id: 6, name: "Feeding", slug: "feeding" },
  { id: 7, name: "Bags", slug: "bags" },
  { id: 8, name: "Gift Cards", slug: "gift-cards" },
];

const trendingCollections = [
  "Best Sellers in Baby",
  "New Arrivals 2026",
  "Top Rated Travel Gear",
  "Organic Feeding Essentials",
];

export default function Header() {
  const [searchValue, setSearchValue] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (isDropdownOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isDropdownOpen]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 w-full">
      <div className="w-[1440px] mx-auto">
        {/* --- TOP BAR (Desktop Layout) --- */}
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-3 hidden md:block">
          <div className="grid grid-cols-[auto,auto,1fr,auto,auto,auto,auto] items-center gap-x-6 gap-y-3">
            {/* Logo Section */}
            <Link href="/" className="flex-shrink-0 col-start-1">
              <div className="flex flex-col leading-[0.8]">
                <span className="text-[11px] font-bold tracking-[0.2em] text-gray-800">
                  COTTON
                </span>
                <div className="flex items-end">
                  <span className="font-black text-4xl text-[#EAB308]">
                    BOX
                  </span>
                  <span className="text-[7px] ml-1 mb-1.5 text-gray-500 uppercase leading-none font-bold">
                    All you
                    <br />
                    need
                  </span>
                </div>
              </div>
            </Link>

            {/* Deliver to */}
            <div className="flex items-center gap-2 col-start-2">
              <MapPin size={22} className="text-[#F97316]" />
              <div className="leading-tight">
                <div className="text-gray-400 text-[10px] uppercase font-bold tracking-tight">
                  Deliver to
                </div>
                <div className="font-bold text-gray-900 text-sm">Amman</div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="max-w-xl col-start-3 justify-self-center w-full">
              <div className="relative">
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Search"
                  className="w-full bg-[#F3F4F6] rounded-full py-3 pl-14 pr-6 text-sm outline-none border border-transparent focus:bg-white focus:border-gray-200 transition-all"
                />
                <Search
                  className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
              </div>
            </div>

            {/* Icons */}
            <Link
              href="/account"
              className="flex items-center gap-3 col-start-4 group ml-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                <User size={22} className="text-gray-600" />
              </div>
              <div className="leading-none">
                <div className="text-gray-400 text-[11px] font-medium mb-1.5">
                  Hello, Sign in
                </div>
                <div className="font-bold text-gray-900 text-sm">Account</div>
              </div>
            </Link>

            <Link
              href="/wishlist"
              className="flex items-center gap-3 col-start-5 group"
            >
              <div className="w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                <Heart size={22} className="text-gray-600" />
              </div>
              <div className="leading-none">
                <div className="text-gray-400 text-[11px] font-medium mb-1.5">
                  Saved
                </div>
                <div className="font-bold text-gray-900 text-sm">Wishlist</div>
              </div>
            </Link>

            <Link
              href="/orders"
              className="flex items-center gap-3 col-start-6 group"
            >
              <div className="w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                <Package size={22} className="text-gray-600" />
              </div>
              <div className="leading-none">
                <div className="text-gray-400 text-[11px] font-medium mb-1.5">
                  Returns
                </div>
                <div className="font-bold text-gray-900 text-sm">& Orders</div>
              </div>
            </Link>

            <Link
              href="/cart"
              className="flex items-center gap-3 col-start-7 group"
            >
              <div className="relative w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                <ShoppingCart size={22} className="text-gray-600" />
                <span className="absolute -top-1.5 -right-1.5 bg-[#F97316] text-white text-[11px] font-black rounded-full w-6 h-6 flex items-center justify-center border-2 border-white">
                  3
                </span>
              </div>
              <span className="font-bold text-gray-900 text-sm">Cart</span>
            </Link>
          </div>
        </div>

        {/* --- MOBILE LAYOUT --- */}
        <div className="md:hidden flex items-center justify-between p-3 gap-3">
          <Link href="/" className="flex-shrink-0">
            <div className="flex flex-col leading-[0.8]">
              <span className="text-[9px] font-bold tracking-[0.2em] text-gray-800">
                COTTON
              </span>
              <div className="flex items-end">
                <span className="font-black text-3xl text-[#EAB308]">BOX</span>
              </div>
            </div>
          </Link>
          <Link
            href="/cart"
            className="relative w-10 h-10 rounded-full bg-[#F3F4F6] flex items-center justify-center"
          >
            <ShoppingCart size={20} className="text-gray-600" />
            <span className="absolute -top-1 -right-1 bg-[#F97316] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
              3
            </span>
          </Link>
        </div>

        {/* --- CATEGORIES NAV +  DROPDOWN --- */}
        <nav className="border-t border-gray-100 hidden md:block relative">
          <div className="max-w-[1440px] mx-auto px-10">
            <div className="flex items-center gap-9 h-11">
              <div className="relative h-full" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2.5 font-bold text-gray-900 whitespace-nowrap text-sm h-full hover:text-[#EAB308] transition-colors"
                >
                  <Menu size={18} />
                  All Categories
                </button>

                {isDropdownOpen && (
                  <>
                    <div className="fixed inset-0 top-[135px] bg-black/10 z-40" />
                    <div
                      className="absolute top-full left-0 mt-0 z-50 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-b-xl border border-gray-100 flex animate-in fade-in slide-in-from-top-2 duration-200 overflow-hidden"
                      style={{ width: "850px", height: "459.5px" }}
                    >
                      {/* Shop By Category Column */}
                      <div className="w-[35%] bg-[#F8F9FA] p-6 border-r border-gray-100">
                        <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-5">
                          Shop By Category
                        </h3>
                        <ul className="space-y-1">
                          {/* "All Products" option added at the top */}
                          <li>
                            <Link
                              href="/category/all"
                              onClick={() => setIsDropdownOpen(false)}
                              className="flex items-center justify-between py-2.5 px-3 rounded-lg text-[14px] font-bold text-slate-600 hover:bg-white hover:text-slate-900 transition-all group"
                            >
                              All Products
                              <ChevronRight
                                size={14}
                                className="text-slate-300 group-hover:text-slate-500"
                              />
                            </Link>
                          </li>
                          {/* Mapping from our real slugs data for seamless filtering */}
                          {categories.map((cat) => {
                            const finalHref = cat.slug === "gift-cards" ? "/gift-cards" : `/category/${cat.slug}`;
                            return (
                              <li key={cat.id}>
                                <Link
                                  href={finalHref}
                                  onClick={() => setIsDropdownOpen(false)}
                                  className="flex items-center justify-between py-2.5 px-3 rounded-lg text-[14px] font-bold text-slate-600 hover:bg-white hover:text-slate-900 transition-all group"
                                >
                                  {cat.name}
                                  <ChevronRight
                                    size={14}
                                    className="text-slate-300 group-hover:text-slate-500"
                                  />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      {/* Trending Collections Column */}
                      <div className="w-[30%] p-8">
                        <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-8">
                          Trending Collections
                        </h3>
                        <ul className="space-y-6">
                          {trendingCollections.map((item, idx) => (
                            <li
                              key={idx}
                              onClick={() => setIsDropdownOpen(false)}
                              className="flex items-center gap-3 group cursor-pointer"
                            >
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  idx === 0
                                    ? "bg-[#EAB308]"
                                    : "bg-slate-200 group-hover:bg-[#EAB308]"
                                }`}
                              />
                              <span className="text-[15px] font-bold text-slate-600 group-hover:text-slate-900 transition-colors">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Promo Banner Column */}
                      <div className="w-[35%] p-6">
                        <div className="bg-[#F8F9FA] rounded-2xl p-6 h-full flex flex-col">
                          <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-5 bg-gray-200">
                            <img
                              src="images/img-6.png"
                              alt="Promo"
                              className="object-cover w-full h-full"
                            />
                          </div>
                          <h4 className="text-[17px] font-black text-slate-900 leading-tight mb-2">
                            Up to 40% off Premium Baby Essentials
                          </h4>
                          <p className="text-[12px] text-slate-400 font-medium mb-auto">
                            Limited time offer on top brands.
                          </p>
                          <Link
                            href="/category/all"
                            onClick={() => setIsDropdownOpen(false)}
                            className="flex items-center gap-2 text-[#EAB308] font-black text-[12px] tracking-wider mt-4 group uppercase"
                          >
                            SHOP NOW{" "}
                            <ChevronRight
                              size={14}
                              className="group-hover:translate-x-1 transition-transform"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Horizontal Navbar Categories Link */}
              <div className="flex items-center gap-8 overflow-x-auto scrollbar-none h-full">
                {categories.map((cat) => {
                  const finalHref = cat.slug === "gift-cards" ? "/gift-cards" : `/category/${cat.slug}`;

                  return (
                    <Link
                      key={cat.id}
                      href={finalHref}
                      className="text-sm font-bold text-slate-500 hover:text-[#EAB308] transition-colors whitespace-nowrap"
                    >
                      {cat.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}