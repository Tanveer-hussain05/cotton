import { Gift, Check } from "lucide-react";

export default function GiftCard({ gradient, value, isSelected }) {
  return (
    <div 
      className={`bg-gradient-to-br ${gradient} rounded-3xl p-6 text-white relative overflow-hidden aspect-[1.58/1] flex flex-col justify-between shadow-xl border border-white/10 transition-all duration-300 select-none ${
        isSelected 
          ? "scale-[1.04] translate-x-3 shadow-2xl ring-2 ring-white/30" 
          : "hover:translate-y-[-4px] hover:scale-[1.02]"
      }`}
    >

      <div className="absolute inset-0 bg-inherit z-0" />

      {/* Background circles */}
      <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/10 pointer-events-none z-10" />
      <div className="absolute right-10 -bottom-10 w-36 h-36 rounded-full bg-white/10 pointer-events-none z-10" />

      {/* Header Info */}
      <div className="flex items-center justify-between relative z-20">
        <div className="flex items-center gap-1">
          <span className="font-bold text-lg tracking-wide">CottonBox</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center backdrop-blur-md border border-white/10">
          {isSelected ? (
            <Check size={16} className="text-white stroke-[3]" />
          ) : (
            <Gift size={16} className="opacity-90" />
          )}
        </div>
      </div>

      {/* Price Value text */}
      <div className="relative z-20 mt-auto">
        <p className="text-[11px] text-white/75 font-semibold mb-0.5 uppercase tracking-wider">Gift Card Value</p>
        <p className="text-3xl font-black tracking-tight">{value} JDs</p>
      </div>
    </div>
  );
}