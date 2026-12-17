"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Photo Fun Studios on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] text-[#0E0D0C] pl-3.5 pr-4 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.28)] hover:bg-[#22c55e] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A46B]"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0E0D0C]/20 opacity-75" />
        <MessageCircle className="relative h-5 w-5 fill-[#0E0D0C] text-[#0E0D0C]" />
      </span>
      <span className="hidden sm:inline text-xs font-semibold tracking-[0.14em] uppercase">
        WhatsApp Us
      </span>
    </a>
  );
}
