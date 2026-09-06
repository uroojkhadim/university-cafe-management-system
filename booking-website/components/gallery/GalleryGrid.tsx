"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { propertyImages } from "@/data/images";
import { Lightbox } from "@/components/gallery/Lightbox";
import { cn } from "@/lib/utils";

export type GalleryCategory =
  | "all"
  | "apartments"
  | "bedrooms"
  | "living"
  | "bathrooms"
  | "views"
  | "building"
  | "facilities";

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "all">;
}

const galleryItems: GalleryItem[] = [
  {
    id: "living-1",
    src: propertyImages.livingDiningWide.src,
    alt: propertyImages.livingDiningWide.alt,
    category: "living",
  },
  {
    id: "living-2",
    src: propertyImages.livingEntertainment.src,
    alt: propertyImages.livingEntertainment.alt,
    category: "living",
  },
  {
    id: "living-3",
    src: propertyImages.livingDiningAngle.src,
    alt: propertyImages.livingDiningAngle.alt,
    category: "apartments",
  },
  {
    id: "living-4",
    src: propertyImages.livingDark.src,
    alt: propertyImages.livingDark.alt,
    category: "living",
  },
  {
    id: "bedroom-1",
    src: propertyImages.bedroomMaster.src,
    alt: propertyImages.bedroomMaster.alt,
    category: "bedrooms",
  },
  {
    id: "bedroom-2",
    src: propertyImages.bedroomGuest.src,
    alt: propertyImages.bedroomGuest.alt,
    category: "bedrooms",
  },
  {
    id: "bath-facilities",
    src: propertyImages.propertyOverview.src,
    alt: propertyImages.propertyOverview.alt,
    category: "bathrooms",
  },
  {
    id: "facilities-1",
    src: propertyImages.livingEntertainment.src,
    alt: "Living room entertainment setup with smart TV and furnished seating",
    category: "facilities",
  },
  {
    id: "view-1",
    src: propertyImages.viewSunset.src,
    alt: propertyImages.viewSunset.alt,
    category: "views",
  },
  {
    id: "view-2",
    src: propertyImages.viewNight.src,
    alt: propertyImages.viewNight.alt,
    category: "views",
  },
  {
    id: "view-3",
    src: propertyImages.viewAerial.src,
    alt: propertyImages.viewAerial.alt,
    category: "building",
  },
];

const categories: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "apartments", label: "Apartments" },
  { id: "living", label: "Living Rooms" },
  { id: "bedrooms", label: "Bedrooms" },
  { id: "bathrooms", label: "Bathrooms" },
  { id: "views", label: "Views" },
  { id: "building", label: "Building" },
  { id: "facilities", label: "Facilities" },
];

export function GalleryGrid() {
  const [category, setCategory] = useState<GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const availableCategories = useMemo(() => {
    const present = new Set(galleryItems.map((item) => item.category));
    return categories.filter(
      (item) => item.id === "all" || present.has(item.id as Exclude<GalleryCategory, "all">),
    );
  }, []);

  const filtered = useMemo(() => {
    if (category === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === category);
  }, [category]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((current) => {
      if (current == null) return current;
      return (current - 1 + filtered.length) % filtered.length;
    });
  }, [filtered.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((current) => {
      if (current == null) return current;
      return (current + 1) % filtered.length;
    });
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex == null) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <div>
      <div
        className="mb-8 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Gallery categories"
      >
        {availableCategories.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={category === item.id}
            onClick={() => setCategory(item.id)}
            className={cn(
              "px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors",
              category === item.id
                ? "bg-navy text-ivory"
                : "bg-cream text-muted hover:text-navy",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(index)}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={900}
              height={1100}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <span className="pointer-events-none absolute inset-0 bg-navy/0 transition-colors group-hover:bg-navy/20" />
          </button>
        ))}
      </div>

      {lightboxIndex != null && filtered[lightboxIndex] ? (
        <Lightbox
          item={filtered[lightboxIndex]}
          index={lightboxIndex}
          total={filtered.length}
          onClose={closeLightbox}
          onPrev={showPrev}
          onNext={showNext}
        />
      ) : null}
    </div>
  );
}
