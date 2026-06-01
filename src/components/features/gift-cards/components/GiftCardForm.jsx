import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

const PRESET_AMOUNTS = [50, 100, 150];

export default function GiftCardForm({
  amount,
  setAmount,
  customAmount,
  setCustomAmount,
  recipientName,
  setRecipientName,
  recipientEmail,
  setRecipientEmail,
  senderName,
  setSenderName,
  senderEmail,
  setSenderEmail,
  message,
  setMessage,
  displayAmount
}) {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-gray-900 tracking-tight">Send a Digital Gift Card</h1>

      {/* Pricing Section Selection buttons */}
      <div className="mb-6">
        <label className="block text-xs font-bold text-gray-500 tracking-wide uppercase mb-2">Select Amount (JDs)</label>
        <div className="flex gap-2 flex-wrap">
          {PRESET_AMOUNTS.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAmount(a)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium border transition-all ${
                amount === a
                  ? "border-primary-400 bg-primary-50 text-primary-600 font-bold shadow-sm"
                  : "border-gray-300 hover:border-gray-400 text-gray-700 bg-white"
              }`}
            >
              {a} JDs
            </button>
          ))}
          <button
            type="button"
            onClick={() => setAmount("custom")}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium border transition-all ${
              amount === "custom"
                ? "border-primary-400 bg-primary-50 text-primary-600 font-bold shadow-sm"
                : "border-gray-300 hover:border-gray-400 text-gray-700 bg-white"
            }`}
          >
            Custom
          </button>
        </div>
        
        {amount === "custom" && (
          <div className="mt-3 flex items-center gap-2 max-w-xs animate-in fade-in slide-in-from-top-1 duration-200">
            <span className="text-sm font-bold text-gray-400">JDs</span>
            <Input type="number" placeholder="Enter custom amount" value={customAmount} onChange={(e) => setCustomAmount(e.target.value)} />
          </div>
        )}
      </div>

      {/* Core User Input Fields */}
      <div className="space-y-4">
        <Input label="Recipient's Full Name *" value={recipientName} onChange={(e) => setRecipientName(e.target.value)} id="recipient-name" />
        <Input label="Recipient's Email *" type="email" value={recipientEmail} onChange={(e) => setRecipientEmail(e.target.value)} id="recipient-email" />
        <Input label="Your Full Name *" value={senderName} onChange={(e) => setSenderName(e.target.value)} id="sender-name" />
        <Input label="Your Email *" type="email" value={senderEmail} onChange={(e) => setSenderEmail(e.target.value)} id="sender-email" />
        <div>
          <label className="block text-xs font-bold text-gray-500 tracking-wide uppercase mb-1">Gift Message (Optional)</label>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Add a personalized note..." rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/20 focus:border-primary-400 resize-none transition-all" />
        </div>
      </div>

      {/* Info Alert Section */}
      <div className="flex items-start gap-2.5 mt-5 p-3.5 bg-blue-50/60 border border-blue-100 rounded-xl">
        <input type="checkbox" className="accent-primary-400 mt-0.5 scale-105" defaultChecked readOnly />
        <p className="text-xs text-gray-600 leading-relaxed">This gift card will be sent directly to the recipient&apos;s email upon purchase completion.</p>
      </div>

      <Button className="w-full mt-6 py-3.5 font-bold text-sm tracking-wide shadow-md" size="lg">
        Purchase Gift Card - {displayAmount} JDs
      </Button>
    </div>
  );
}