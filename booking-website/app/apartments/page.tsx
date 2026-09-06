import type { Metadata } from "next";
import { apartments } from "@/data/apartments";
import { ApartmentFilters } from "@/components/apartments/ApartmentFilters";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "Apartments",
  description:
    "Browse furnished apartments at The Centaurus in Islamabad. View interiors, amenities, and request availability.",
};

export default function ApartmentsPage() {
  return (
    <div className="section-space">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Apartments" },
          ]}
        />
        <SectionHeading
          eyebrow="Stay with us"
          title="Furnished apartments"
          description="Residences photographed at The Centaurus. Pricing and exact guest capacity are confirmed when you enquire."
          className="mb-12"
        />
        <ApartmentFilters apartments={apartments} />
      </div>
    </div>
  );
}
