"use client";

import { MessageCircle } from "lucide-react";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  className?: string;
  label?: string;
  floating?: boolean;
  message?: string;
}

export function WhatsAppButton({
  className,
  label = "Book on WhatsApp",
  floating = true,
  message,
}: WhatsAppButtonProps) {
  const href = generateWhatsAppLink(message);

  if (floating) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp"
        className={cn(
          "fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 bg-[#25D366] px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white shadow-lg transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:bottom-8 md:right-8",
          className,
        )}
      >
        <MessageCircle className="size-4" aria-hidden />
        <span className="hidden sm:inline">{label}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 border border-[#25D366] bg-[#25D366] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        className,
      )}
    >
      <MessageCircle className="size-4" aria-hidden />
      {label}
    </a>
  );
}
