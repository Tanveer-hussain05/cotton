import Link from "next/link";

export default function PromoSection({ strollers, swings }) {
  return (
    <section className="max-w-screen-2xl bg-white mx-auto py-6">
      <div className="grid gap-4 md:grid-cols-2 justify-items-center">
        
        {/* Card 1: Save on Car Seats */}
        <div className="rounded-lg border border-gray-100 flex flex-col md:flex-row overflow-hidden shadow-sm w-full min-h-[160px]">
          {/* Content Left */}
          <div className="p-6 flex flex-col justify-center flex-1">
            <h3 className="font-bold text-[19px] text-black mb-2 leading-tight">
              Save on Car Seats
            </h3>
            <p className="text-[13px] text-gray-500 leading-normal mb-4 max-w-[200px]">
              Top rated safety and comfort for your peace of mind.
            </p>
            <Link 
              href="/category/car-seats" 
              className="text-[#007185] hover:text-[#C7511F] text-sm font-medium hover:underline inline-block"
            >
              See more
            </Link>
          </div>
          
          {/* Image Right - Screenshot Style */}
          <div className="w-full md:w-1/2 shrink-0 p-4 flex items-center justify-center">
            {strollers.slice(0, 1).map((p) => (
              <img 
                key={p.id}
                src={p.image} 
                alt={p.name} 
                className="w-full h-full object-cover rounded-md border border-gray-100"
              />
            ))}
          </div>
        </div>

        {/* Card 2: Strollers & Prams */}
        <div className="bg-white rounded-lg border border-gray-100 flex flex-col md:flex-row overflow-hidden shadow-sm w-full min-h-[160px]">
          {/* Content Left */}
          <div className="p-6 flex flex-col justify-center flex-1">
            <h3 className="font-bold text-[19px] text-black mb-2 leading-tight">
              Strollers & Prams
            </h3>
            <p className="text-[13px] text-gray-500 leading-normal mb-4 max-w-[200px]">
              Premium quality and easy to use on the go.
            </p>
            <Link 
              href="/category/strollers" 
              className="text-[#007185] hover:text-[#C7511F] text-sm font-medium hover:underline inline-block"
            >
              Shop now
            </Link>
          </div>
          
          {/* Image Right - Screenshot Style */}
          <div className="w-full md:w-1/2 shrink-0 p-4 flex items-center justify-center">
            {swings.slice(0, 1).map((p) => (
              <img 
                key={p.id}
                src={p.image} 
                alt={p.name} 
                className="w-full h-full object-cover rounded-md border border-gray-100"
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}