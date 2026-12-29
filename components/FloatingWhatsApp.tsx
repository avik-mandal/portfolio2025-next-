"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp: Hi Avik, I need a website"
      onClick={() =>
        trackEvent("whatsapp_click", { source: "floating_button" })
      }
      className="fixed bottom-5 right-5 z-[950] inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/30 hover:scale-105 transition-all"
    >
      <MessageCircle className="w-5 h-5 fill-slate-950/15" />
      <span className="hidden sm:inline">WhatsApp Me</span>
    </a>
  );
}
