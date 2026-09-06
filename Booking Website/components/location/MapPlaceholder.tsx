import { MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface MapPlaceholderProps {
  className?: string;
  label?: string;
}

/** Replace later with Google Maps / Mapbox embed. */
export function MapPlaceholder({
  className,
  label = "Interactive map coming soon",
}: MapPlaceholderProps) {
  return (
    <div
      className={cn(
        "relative flex aspect-[16/10] flex-col items-center justify-center overflow-hidden border border-border bg-cream",
        className,
      )}
      role="img"
      aria-label={`Map placeholder for ${siteConfig.location.fullAddress}`}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <MapPin className="relative mb-3 size-8 text-gold" aria-hidden />
      <p className="relative font-[family-name:var(--font-serif)] text-2xl text-navy">
        {siteConfig.location.building}
      </p>
      <p className="relative mt-2 text-sm text-muted">
        {siteConfig.location.city}, {siteConfig.location.country}
      </p>
      <p className="relative mt-4 text-xs uppercase tracking-[0.16em] text-soft-gray">
        {label}
      </p>
    </div>
  );
}
