import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function StepPayment({ currentStep, setCurrentStep }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="p-4 bg-gray-50/50">
        <h2 className={`font-bold ${currentStep === 3 ? "text-primary-500" : "text-gray-800"}`}>
          3. Payment Method
        </h2>
      </div>
      {currentStep === 3 && (
        <div className="p-4 border-t space-y-4">
          <div className="space-y-2">
            <Input placeholder="Card Number" />
            <div className="grid grid-cols-2 gap-2">
              <Input placeholder="MM/YY" />
              <Input placeholder="CVC" />
            </div>
          </div>
          <Button className="w-full" onClick={() => setCurrentStep(4)}>Review Order</Button>
        </div>
      )}
    </div>
  );
}
