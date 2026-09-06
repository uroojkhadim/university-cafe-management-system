import { siteConfig } from "@/data/site";
import { calculateNights, formatPrice } from "@/lib/utils";
import type { Apartment } from "@/types/apartment";

interface PriceSummaryProps {
  apartment?: Apartment | null;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}

export function PriceSummary({
  apartment,
  checkIn,
  checkOut,
  guests,
}: PriceSummaryProps) {
  const nights = calculateNights(checkIn ?? "", checkOut ?? "");
  const hasPrice = apartment?.pricePerNight != null;
  const subtotal =
    hasPrice && nights > 0
      ? (apartment!.pricePerNight as number) * nights
      : null;

  return (
    <aside className="border border-border bg-cream p-6 md:p-8">
      <h2 className="font-[family-name:var(--font-serif)] text-2xl text-navy">
        Stay summary
      </h2>

      <dl className="mt-6 space-y-4 text-sm">
        <div className="flex justify-between gap-4 border-b border-border pb-3">
          <dt className="text-muted">Apartment</dt>
          <dd className="text-right text-charcoal">
            {apartment?.name ?? "Select an apartment"}
          </dd>
        </div>
        <div className="flex justify-between gap-4 border-b border-border pb-3">
          <dt className="text-muted">Check-in</dt>
          <dd className="text-charcoal">{checkIn || "—"}</dd>
        </div>
        <div className="flex justify-between gap-4 border-b border-border pb-3">
          <dt className="text-muted">Check-out</dt>
          <dd className="text-charcoal">{checkOut || "—"}</dd>
        </div>
        <div className="flex justify-between gap-4 border-b border-border pb-3">
          <dt className="text-muted">Nights</dt>
          <dd className="text-charcoal">{nights || "—"}</dd>
        </div>
        <div className="flex justify-between gap-4 border-b border-border pb-3">
          <dt className="text-muted">Guests</dt>
          <dd className="text-charcoal">{guests || "—"}</dd>
        </div>
      </dl>

      <div className="mt-6 border-t border-border pt-5">
        {hasPrice && subtotal != null ? (
          <>
            <div className="flex justify-between text-sm text-muted">
              <span>
                {formatPrice(
                  apartment!.pricePerNight!,
                  apartment?.currency ?? "PKR",
                )}{" "}
                × {nights} nights
              </span>
              <span>
                {formatPrice(subtotal, apartment?.currency ?? "PKR")}
              </span>
            </div>
            <div className="mt-3 flex justify-between font-[family-name:var(--font-serif)] text-2xl text-navy">
              <span>Total</span>
              <span>
                {formatPrice(subtotal, apartment?.currency ?? "PKR")}
              </span>
            </div>
          </>
        ) : (
          <p className="text-sm leading-relaxed text-muted">
            {siteConfig.booking.pricingNote}
          </p>
        )}
      </div>

      <p className="mt-5 text-xs leading-relaxed text-soft-gray">
        {siteConfig.booking.requestDisclaimer}
      </p>
    </aside>
  );
}
