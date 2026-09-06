"use client";

import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxItem {
  src: string;
  alt: string;
}

interface LightboxProps {
  item: LightboxItem;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({
  item,
  index,
  total,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close lightbox"
        className="absolute right-4 top-4 inline-flex size-11 items-center justify-center text-ivory hover:text-gold"
        onClick={onClose}
      >
        <X className="size-6" />
      </button>

      <button
        type="button"
        aria-label="Previous image"
        className="absolute left-2 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center text-ivory hover:text-gold md:left-6"
        onClick={(event) => {
          event.stopPropagation();
          onPrev();
        }}
      >
        <ChevronLeft className="size-8" />
      </button>

      <div
        className="relative max-h-[85vh] w-full max-w-5xl"
        onClick={(event) => event.stopPropagation()}
      >
        <Image
          src={item.src}
          alt={item.alt}
          width={1600}
          height={1200}
          sizes="90vw"
          className="mx-auto max-h-[75vh] w-auto object-contain"
        />
        <p className="mt-4 text-center text-sm text-ivory/75">
          {item.alt}
          <span className="mt-1 block text-xs text-ivory/45">
            {index + 1} / {total}
          </span>
        </p>
      </div>

      <button
        type="button"
        aria-label="Next image"
        className="absolute right-2 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center text-ivory hover:text-gold md:right-6"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
      >
        <ChevronRight className="size-8" />
      </button>
    </div>
  );
}
