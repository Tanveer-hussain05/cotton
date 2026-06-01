import Button from "@/components/ui/Button";

export default function StepDelivery({ currentStep, setCurrentStep, selectedDelivery, setSelectedDelivery }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="flex items-center justify-between p-4 bg-gray-50/50">
        <h2 className={`font-bold ${currentStep === 2 ? "text-primary-500" : "text-gray-800"}`}>
          2. Delivery Options
        </h2>
      </div>
      {currentStep === 2 && (
        <div className="p-4 border-t space-y-3">
          <label className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition-all ${selectedDelivery === 'standard' ? 'border-primary-400 bg-primary-50' : ''}`}>
            <input type="radio" checked={selectedDelivery === "standard"} onChange={() => setSelectedDelivery("standard")} className="mt-1" />
            <div>
              <p className="font-bold text-sm">Standard Delivery - FREE</p>
              <p className="text-xs text-gray-500">3-5 Business Days</p>
            </div>
          </label>
          <Button className="w-full" onClick={() => setCurrentStep(3)}>Continue to Payment</Button>
        </div>
      )}
    </div>
  );
}