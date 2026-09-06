import type { Metadata } from "next";
import Image from "next/image";
import { propertyImages } from "@/data/images";
import { amenities } from "@/data/amenities";
import { siteConfig } from "@/data/site";
import { getAmenityIcon } from "@/lib/icons";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";
import { CTASection } from "@/components/home/CTASection";
import { generateWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Centaurus Residences — furnished apartment stays at The Centaurus in Islamabad.",
};

export default function AboutPage() {
  return (
    <>
      <div className="section-space">
        <div className="container-page">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About Us" },
            ]}
          />

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our story"
                title="Furnished living at Centaurus"
                description={siteConfig.description}
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden lg:col-span-6">
              <Image
                src={propertyImages.livingDiningWide.src}
                alt={propertyImages.livingDiningWide.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-20 grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-[family-name:var(--font-serif)] text-3xl text-navy">
                Property overview
              </h2>
              <div className="prose-editorial mt-5">
                <p>
                  Centaurus Residences presents furnished apartments within The
                  Centaurus, Islamabad. Interiors feature open living and dining
                  areas, thoughtfully lit bedrooms, and high-rise windows that
                  look out across the capital.
                </p>
                <p>
                  Guests looking for a private alternative to a standard hotel
                  room will find space to settle in — whether visiting for
                  family time, work travel, or a longer city stay.
                </p>
              </div>
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-serif)] text-3xl text-navy">
                Location advantages
              </h2>
              <div className="prose-editorial mt-5">
                <p>
                  Being based at The Centaurus places you inside one of
                  Islamabad’s landmark complexes, with Centaurus Mall and major
                  city routes close at hand.
                </p>
                <p>
                  From elevated floors, the surrounding landscape reveals metro
                  corridors, green residential fabric, Margalla Hills, and —
                  depending on orientation — views toward Faisal Mosque.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <SectionHeading
              eyebrow="Why choose us"
              title="Designed for a calmer stay"
              description="A residential pace, furnished comfort, and a landmark Islamabad address."
              className="mb-10"
            />
            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  title: "Private apartments",
                  text: "Living spaces meant for real days and evenings — not just overnight lodging.",
                },
                {
                  title: "Elevated views",
                  text: "High-rise windows frame Islamabad’s hills, skyline, and night lights.",
                },
                {
                  title: "Central address",
                  text: "Stay within The Centaurus for convenient access to shopping and the city.",
                },
              ].map((item) => (
                <div key={item.title} className="border-t border-border pt-6">
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20">
            <h2 className="font-[family-name:var(--font-serif)] text-3xl text-navy">
              Amenities
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {amenities.map((amenity) => {
                const Icon = getAmenityIcon(amenity.icon);
                return (
                  <div key={amenity.id} className="flex items-start gap-3">
                    <Icon className="mt-1 size-4 text-gold" aria-hidden />
                    <p className="text-sm text-charcoal">{amenity.name}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-3 sm:flex-row">
            <Button href="/booking" size="lg">
              Check Availability
            </Button>
            <Button
              href={generateWhatsAppLink()}
              variant="outline"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book on WhatsApp
            </Button>
          </div>
        </div>
      </div>
      <CTASection />
    </>
  );
}
