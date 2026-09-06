import Link from "next/link";
import Image from "next/image";
import { Bath, BedDouble, Users } from "lucide-react";
import type { Apartment } from "@/types/apartment";
import { amenityMap } from "@/data/amenities";
import { Button } from "@/components/shared/Button";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/data/site";

interface ApartmentCardProps {
  apartment: Apartment;
  priority?: boolean;
}

export function ApartmentCard({ apartment, priority = false }: ApartmentCardProps) {
  const keyAmenities = apartment.amenities
    .slice(0, 3)
    .map((id) => amenityMap[id]?.name)
    .filter(Boolean);

  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/apartments/${apartment.slug}`}
        className="relative mb-5 block aspect-[4/3] overflow-hidden bg-cream"
      >
        <Image
          src={apartment.coverImage}
          alt={apartment.images[0]?.alt ?? apartment.name}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col">
        <p className="text-xs uppercase tracking-[0.16em] text-gold">
          {apartment.type}
        </p>
        <h3 className="mt-2 font-[family-name:var(--font-serif)] text-2xl text-navy">
          <Link
            href={`/apartments/${apartment.slug}`}
            className="transition-colors hover:text-navy-soft"
          >
            {apartment.name}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {apartment.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-4 text-sm text-charcoal">
          {apartment.guests ? (
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-4 text-gold" aria-hidden />
              {apartment.guests} guests
            </span>
          ) : null}
          {apartment.bedrooms ? (
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="size-4 text-gold" aria-hidden />
              {apartment.bedrooms} bedrooms
            </span>
          ) : null}
          {apartment.bathrooms ? (
            <span className="inline-flex items-center gap-1.5">
              <Bath className="size-4 text-gold" aria-hidden />
              {apartment.bathrooms} bathroom
              {apartment.bathrooms > 1 ? "s" : ""}
            </span>
          ) : null}
        </div>

        {keyAmenities.length > 0 ? (
          <p className="mt-4 text-xs uppercase tracking-[0.08em] text-soft-gray">
            {keyAmenities.join(" · ")}
          </p>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {apartment.pricePerNight != null ? (
              <p className="text-sm text-navy">
                <span className="font-[family-name:var(--font-serif)] text-2xl">
                  {formatPrice(
                    apartment.pricePerNight,
                    apartment.currency ?? "PKR",
                  )}
                </span>
                <span className="text-muted"> / night</span>
              </p>
            ) : (
              <p className="max-w-[14rem] text-sm text-muted">
                {siteConfig.booking.pricingNote}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              href={`/apartments/${apartment.slug}`}
              variant="outline"
              size="sm"
            >
              View Details
            </Button>
            <Button
              href={`/booking?apartment=${apartment.slug}`}
              variant="primary"
              size="sm"
            >
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
