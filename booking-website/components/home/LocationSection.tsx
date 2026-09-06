import Image from "next/image";
import { propertyImages } from "@/data/images";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";

export function LocationSection() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    siteConfig.location.fullAddress,
  )}`;

  return (
    <section className="section-space bg-navy text-ivory">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Location"
              title="In the heart of Centaurus Islamabad"
              description="Stay within The Centaurus — Islamabad’s landmark mixed-use complex — with elevated perspectives across the capital’s skyline, hills, and city lights."
              light
            />
            <p className="mt-6 text-sm leading-relaxed text-ivory/70">
              From high-rise windows, guests experience the drama of Islamabad’s
              landscape: metro corridors and arterial roads below, Margalla Hills
              on the horizon, and the glow of Faisal Mosque after dark.
            </p>
            <div className="mt-8">
              <Button
                href={mapsUrl}
                variant="gold"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={propertyImages.viewAerial.src}
              alt={propertyImages.viewAerial.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
