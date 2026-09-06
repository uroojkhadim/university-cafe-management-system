"use client";

import { useState } from "react";
import Image from "next/image";
import type { ApartmentImage } from "@/types/apartment";
import { cn } from "@/lib/utils";

interface ApartmentGalleryProps {
  images: ApartmentImage[];
  title: string;
}

export function ApartmentGallery({ images, title }: ApartmentGalleryProps) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  if (!current) return null;

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden bg-cream md:aspect-[21/10]">
        <Image
          src={current.src}
          alt={current.alt || title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {images.length > 1 ? (
        <div
          className="mt-3 flex gap-2 overflow-x-auto pb-2"
          role="listbox"
          aria-label="Apartment photos"
        >
          {images.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              role="option"
              aria-selected={index === active}
              aria-label={`Show image ${index + 1}`}
              onClick={() => setActive(index)}
              className={cn(
                "relative h-20 w-28 shrink-0 overflow-hidden border-2 transition-colors",
                index === active
                  ? "border-gold"
                  : "border-transparent opacity-80 hover:opacity-100",
              )}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="112px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
