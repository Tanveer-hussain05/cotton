import Link from "next/link";
import { ChevronRight, Truck, DollarSign, RotateCcw } from "lucide-react";

export default function Hero() {
  const serviceFeatures = [
    { icon: Truck, text: "Fast Delivery" },
    { icon: DollarSign, text: "Cash on Delivery" },
    { icon: RotateCcw, text: "Easy Returns" },
  ];

  return (
    <section className="w-full bg-white text-gray-900 py-12 md:py-20 border-b border-gray-100">
      <div className="max-w-screen-2xl mx-auto">
        <div className="px-4 md:px-16 flex flex-col md:flex-row items-center gap-10 md:gap-16">
          {/* Left Text Content Section */}
          <div className="flex-1 flex flex-col items-start text-left max-w-2xl">
            {/* Subtle Label/Tag */}
            <span className="inline-block bg-[#FFFBEB] text-[#EAB308] text-[10px] md:text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded mb-5">
              Cottonbox Essentials
            </span>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.05] tracking-[-0.03em] mb-6">
              Everything for
              <br />
              Your Little One
            </h1>

            {/* Descriptive Subtext */}
            <p className="text-slate-500 mb-9 text-lg md:text-xl font-medium max-w-xl">
              Discover premium, safe, and comfortable baby products
            </p>

            {/* Primary Action Button */}
            <Link
              href="/category/strollers"
              className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-800 text-white font-extrabold px-8 py-3.5 rounded-full text-base transition-all duration-300 transform hover:scale-105 shadow-lg mb-12"
            >
              Shop Now <ChevronRight size={20} className="text-white" />
            </Link>

            {/* Service Features List */}
            <div className="flex items-center gap-6 md:gap-8 border-t border-gray-100 pt-6 w-full max-w-lg">
              {serviceFeatures.map((feature, index) => (
                <div key={index} className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center text-slate-600">
                    <feature.icon size={19} strokeWidth={2.5} />
                  </div>
                  <span className="text-slate-600 text-sm md:text-base font-semibold">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 flex justify-center md:justify-end w-full">
            <div className="w-full max-w-[660px] ">
              <div className="w-full h-full">
                <img
                  src="/images/Image (Modern baby nursery).png"
                  alt="Mother helping baby stand in crib"
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
