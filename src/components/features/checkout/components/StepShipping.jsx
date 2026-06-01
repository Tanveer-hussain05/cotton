import Button from "@/components/ui/Button";

export default function StepShipping({ currentStep, setCurrentStep, mockAddress }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="flex items-center justify-between p-4 bg-gray-50/50">
        <h2 className={`font-bold ${currentStep === 1 ? "text-primary-500" : "text-gray-800"}`}>
          1. Shipping Address
        </h2>
        {currentStep > 1 && (
          <button onClick={() => setCurrentStep(1)} className="text-sm text-blue-600 font-medium">Change</button>
        )}
      </div>
      {currentStep === 1 ? (
        <div className="p-4 border-t">
          <div className="border-2 border-primary-400 bg-primary-50 rounded-xl p-4 mb-4">
            <p className="font-bold">{mockAddress.fullName}</p>
            <p className="text-sm text-gray-600">{mockAddress.street}, {mockAddress.city}</p>
            <p className="text-sm text-gray-600">{mockAddress.phone}</p>
            <Button size="sm" className="mt-4" onClick={() => setCurrentStep(2)}>Deliver to this address</Button>
          </div>
        </div>
      ) : (
        <div className="px-4 pb-4 text-sm text-gray-500">
          {mockAddress.fullName}, {mockAddress.street}
        </div>
      )}
    </div>
  );
}