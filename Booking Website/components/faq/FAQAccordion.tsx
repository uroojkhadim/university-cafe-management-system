"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/data/faq";
import { cn } from "@/lib/utils";

interface FAQAccordionProps {
  items: FAQItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-navy"
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span className="font-[family-name:var(--font-serif)] text-xl text-navy md:text-2xl">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    "size-5 shrink-0 text-gold transition-transform duration-200",
                    isOpen && "rotate-180",
                  )}
                  aria-hidden
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6"
            >
              {item.answer ? (
                <p className="max-w-3xl text-base leading-relaxed text-muted">
                  {item.answer}
                </p>
              ) : (
                <p className="max-w-3xl text-base leading-relaxed text-soft-gray italic">
                  Details to be confirmed by the property. Please enquire when
                  requesting your stay.
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
