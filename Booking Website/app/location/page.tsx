import type { Metadata } from "next";
import Image from "next/image";
import { propertyImages } from "@/data/images";
import { siteConfig } from "@/data/site";
import { MapPlaceholder } from "@/components/location/MapPlaceholder";
import { NearbyLandmarks } from "@/components/location/NearbyLandmarks";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";

export const metadata: Metadata = {
  title: "Location",
  description:
    "Find Centaurus Residences at The Centaurus, Islamabad — nearby landmarks, city access, and directions.",
};

export default function LocationPage() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    siteConfig.location.fullAddress,
  )}`;

  return (
    <div className="section-space">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Location" },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Centaurus Islamabad"
              title="A landmark address in the capital"
              description="Furnished apartments within The Centaurus complex — positioned for city access, skyline views, and proximity to Islamabad’s best-known landmarks."
            />
            <p className="mt-6 text-sm leading-relaxed text-muted">
              {siteConfig.location.fullAddress}
              {siteConfig.location.addressDetail
                ? ` · ${siteConfig.location.addressDetail}`
                : " · Exact unit / tower details to be confirmed"}
            </p>
            <div className="mt-8">
              <Button
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden lg:col-span-6">
            <Image
              src={propertyImages.viewAerial.src}
              alt={propertyImages.viewAerial.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-16">
          <MapPlaceholder />
        </div>

        <div className="mt-20">
          <SectionHeading
            eyebrow="Nearby"
            title="Landmarks & access"
            description="Points of interest associated with a Centaurus stay. Distances will be added once verified."
            className="mb-10"
          />
          <NearbyLandmarks />
        </div>

        <div className="mt-16 grid gap-8 border border-border bg-cream p-8 md:grid-cols-2">
          <div>
            <h2 className="font-[family-name:var(--font-serif)] text-2xl text-navy">
              Travel information
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Detailed transfer times from Islamabad Airport and major districts
              will be published once confirmed. For now, use Get Directions for
              live routing to The Centaurus.
            </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={propertyImages.viewSunset.src}
              alt={propertyImages.viewSunset.alt}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
