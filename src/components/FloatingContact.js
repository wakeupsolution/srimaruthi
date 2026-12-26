"use client";

import { Phone, MessageCircle } from "lucide-react";

export default function FloatingContact() {
  const phoneNumber = "+919791323127"; // Replace with your number

  const whatsappMessage = encodeURIComponent(
    "Hello Sri Maruthi Traders, I would like to enquire about your industrial safety products."
  );

  return (
    <div className="fixed right-4 bottom-24 z-[9999] flex flex-col items-center gap-4 sm:right-6">

      {/* Call Button */}
      <a
        href={`tel:+${phoneNumber}`}
        aria-label="Call Sri Maruthi Traders"
        className="floating-call group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#8B1E2D] text-white shadow-xl shadow-[#8B1E2D]/30 transition-all duration-300 hover:scale-110 hover:bg-[#651321]"
      >
        <span className="absolute inset-0 rounded-full border-2 border-[#8B1E2D] animate-ping opacity-40" />

        <Phone
          size={24}
          className="relative z-10 transition-transform duration-300 group-hover:rotate-12"
        />

        <span className="floating-tooltip">
          Call Us
        </span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="floating-whatsapp group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-500/30 transition-all duration-300 hover:scale-110 hover:bg-[#1DA851]"
      >
        <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-40" />

        <MessageCircle
          size={26}
          className="relative z-10 transition-transform duration-300 group-hover:rotate-12"
        />

        <span className="floating-tooltip">
          WhatsApp Us
        </span>
      </a>

    </div>
  );
}