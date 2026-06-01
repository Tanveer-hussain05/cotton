import GiftCard from "./GiftCard";

export default function GiftCardStack({ 
  giftCardDesigns, 
  selectedDesign, 
  setSelectedDesign, 
  displayAmount 
}) {
  return (
    <div className="flex flex-col space-y-[-28%] sm:space-y-[-32%] mb-8 relative isolation-auto py-4">
      {giftCardDesigns.map((design, i) => {
        const isSelected = selectedDesign === i;
        
        return (
          <div
            key={design.id}
            onClick={(e) => {
              e.stopPropagation(); 
              setSelectedDesign(i);
            }}
            className="cursor-pointer transition-all duration-300 relative"
            style={{ 
              zIndex: isSelected ? 50 : i + 10,
            }}
          >
            <GiftCard 
              gradient={design.gradient} 
              value={displayAmount} 
              isSelected={isSelected}
            />
          </div>
        );
      })}
    </div>
  );
}
