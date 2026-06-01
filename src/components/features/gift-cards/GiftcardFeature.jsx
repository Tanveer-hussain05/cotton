"use client";

import { useState, useEffect, useRef } from "react";
import { giftCardDesigns } from "@/lib/data";
import GiftCardStack from "./components/GiftCardStack";
import GiftCardForm from "./components/GiftCardForm";


export default function GiftCardsPage() {
  const [selectedDesign, setSelectedDesign] = useState(-1);
  const [amount, setAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const stackRef = useRef(null);
  const displayAmount = amount === "custom" ? Number(customAmount) || 0 : amount;

  
  useEffect(() => {
    function handleClickOutside(event) {
      if (stackRef.current && !stackRef.current.contains(event.target)) {
        setSelectedDesign(-1); 
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        
      
        <div className="md:sticky md:top-24" ref={stackRef}>
          <GiftCardStack 
            giftCardDesigns={giftCardDesigns}
            selectedDesign={selectedDesign}
            setSelectedDesign={setSelectedDesign}
            displayAmount={displayAmount}
          />
          
          <div className="text-center space-y-1.5 mt-6">
            <p className="text-sm font-semibold text-gray-700">Give the perfect gift to a new parent.</p>
            <p className="text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
              Digital gift cards are sent immediately via email and can be redeemed on any purchase at CottonBox Jordan.
            </p>
          </div>
        </div>

        <GiftCardForm 
          amount={amount}
          setAmount={setAmount}
          customAmount={customAmount}
          setCustomAmount={setCustomAmount}
          recipientName={recipientName}
          setRecipientName={setRecipientName}
          recipientEmail={recipientEmail}
          setRecipientEmail={setRecipientEmail}
          senderName={senderName}
          setSenderName={setSenderName}
          senderEmail={senderEmail}
          setSenderEmail={setSenderEmail}
          message={message}
          setMessage={setMessage}
          displayAmount={displayAmount}
        />

      </div>
    </div>
  );
}