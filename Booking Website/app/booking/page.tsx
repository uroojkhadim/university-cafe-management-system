import type { Metadata } from "next";
import { BookingForm } from "@/components/booking/BookingForm";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Check Availability",
  description:
    "Request a furnished apartment stay at Centaurus Islamabad. Frontend booking request only — not a confirmed reservation.",
};

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function first(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function BookingPage({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <div className="section-space">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Booking" },
          ]}
        />
        <SectionHeading
          eyebrow="Enquire"
          title="Check availability"
          description={`${siteConfig.booking.requestDisclaimer} Pricing is confirmed by the property.`}
          className="mb-12"
        />
        <BookingForm
          initialApartment={first(params.apartment)}
          initialCheckIn={first(params.checkIn)}
          initialCheckOut={first(params.checkOut)}
          initialGuests={first(params.guests) || "2"}
          initialType={first(params.type)}
        />
      </div>
    </div>
  );
}
