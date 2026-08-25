"use client";

import { useState } from "react";
import { IconWhatsApp, IconClose } from "@/components/icons";

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(true);
  const whatsappUrl =
    "https://wa.me/2348137467192?text=Hello%20Nuvia%20Haven%2C%20I%20would%20like%20to%20speak%20with%20the%20founder.";

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 group">
      {/* Floating Badge / Tooltip */}
      {showTooltip && (
        <div className="relative flex items-center gap-3 rounded-2xl bg-paper/95 px-4 py-2.5 shadow-card border border-paper-line backdrop-blur-md transition-all duration-300 animate-bounce-subtle">
          <button
            type="button"
            onClick={() => setShowTooltip(false)}
            className="text-ink-soft hover:text-ink transition-colors p-0.5 rounded-full"
            aria-label="Dismiss WhatsApp badge"
          >
            <IconClose className="h-3.5 w-3.5" />
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-semibold text-ink"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Chat directly with Founder</span>
          </a>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat directly with founder on WhatsApp (+2348137467192)"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_-5px_rgba(37,211,102,0.5)] transition-all duration-300 hover:scale-110 hover:shadow-[0_15px_30px_-5px_rgba(37,211,102,0.7)] active:scale-95"
      >
        <span className="absolute -inset-1 -z-10 animate-ping rounded-full bg-[#25D366]/30 opacity-75 duration-1000" />
        <IconWhatsApp className="h-7 w-7" />
      </a>
    </div>
  );
}
