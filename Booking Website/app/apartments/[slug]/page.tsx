import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bath, BedDouble, MapPin, Users } from "lucide-react";
import {
  apartments,
  getApartmentBySlug,
} from "@/data/apartments";
import { siteConfig } from "@/data/site";
import { ApartmentGallery } from "@/components/apartments/ApartmentGallery";
import { AmenityList } from "@/components/apartments/AmenityList";
import { SimilarApartments } from "@/components/apartments/SimilarApartments";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Button } from "@/components/shared/Button";
import { formatPrice } from "@/lib/utils";
import { generateWhatsAppLink } from "@/lib/whatsapp";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return apartments.map((apartment) => ({ slug: apartment.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const apartment = getApartmentBySlug(slug);
  if (!apartment) {
    return { title: "Apartment not found" };
  }
  return {
    title: apartment.name,
    description: apartment.shortDescription,
    openGraph: {
      title: apartment.name,
      description: apartment.shortDescription,
      images: [{ url: apartment.coverImage }],
    },
  };
}

export default async function ApartmentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const apartment = getApartmentBySlug(slug);
  if (!apartment) notFound();

  return (
    <>
      <div className="section-space !pb-0">
        <div className="container-page">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Apartments", href: "/apartments" },
              { label: apartment.name },
            ]}
          />
          <ApartmentGallery images={apartment.images} title={apartment.name} />
        </div>
      </div>

      <div className="section-space">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 xl:col-span-8">
            <p className="text-xs uppercase tracking-[0.18em] text-gold">
              {apartment.type}
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl text-navy md:text-5xl">
              {apartment.name}
            </h1>

            <div className="mt-6 flex flex-wrap gap-5 text-sm text-charcoal">
              {apartment.guests ? (
                <span className="inline-flex items-center gap-2">
                  <Users className="size-4 text-gold" aria-hidden />
                  {apartment.guests} guests
                </span>
              ) : null}
              {apartment.bedrooms ? (
                <span className="inline-flex items-center gap-2">
                  <BedDouble className="size-4 text-gold" aria-hidden />
                  {apartment.bedrooms} bedrooms
                </span>
              ) : null}
              {apartment.bathrooms ? (
                <span className="inline-flex items-center gap-2">
                  <Bath className="size-4 text-gold" aria-hidden />
                  {apartment.bathrooms} bathroom
                  {apartment.bathrooms > 1 ? "s" : ""}
                </span>
              ) : null}
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4 text-gold" aria-hidden />
                {siteConfig.location.fullAddress}
              </span>
            </div>

            <div className="prose-editorial mt-10">
              <h2 className="mb-4 font-[family-name:var(--font-serif)] text-2xl text-navy">
                About this apartment
              </h2>
              <p>{apartment.description}</p>
            </div>

            <div className="mt-12">
              <h2 className="mb-6 font-[family-name:var(--font-serif)] text-2xl text-navy">
                Amenities
              </h2>
              <AmenityList amenityIds={apartment.amenities} />
            </div>

            <div className="mt-12 grid gap-8 border-t border-border pt-10 md:grid-cols-2">
              <div>
                <h2 className="font-[family-name:var(--font-serif)] text-2xl text-navy">
                  House rules
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  House rules will be shared when your stay is confirmed.
                </p>
              </div>
              <div>
                <h2 className="font-[family-name:var(--font-serif)] text-2xl text-navy">
                  Check-in / Check-out
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Exact check-in and check-out times will be confirmed by the
                  property with your booking.
                </p>
              </div>
            </div>

            <div className="mt-12 border-t border-border pt-10">
              <h2 className="font-[family-name:var(--font-serif)] text-2xl text-navy">
                Location
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Located at {siteConfig.location.fullAddress}. Explore nearby
                landmarks on our{" "}
                <a href="/location" className="text-navy underline-offset-2 hover:underline">
                  location page
                </a>
                .
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="sticky top-28 border border-border bg-ivory p-6 md:p-8">
              {apartment.pricePerNight != null ? (
                <p className="font-[family-name:var(--font-serif)] text-3xl text-navy">
                  {formatPrice(
                    apartment.pricePerNight,
                    apartment.currency ?? "PKR",
                  )}
                  <span className="text-base text-muted"> / night</span>
                </p>
              ) : (
                <p className="text-sm leading-relaxed text-muted">
                  {siteConfig.booking.pricingNote}
                </p>
              )}

              <p className="mt-4 text-xs text-soft-gray">
                {siteConfig.booking.requestDisclaimer}
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <Button href={`/booking?apartment=${apartment.slug}`}>
                  Check Availability
                </Button>
                <Button
                  href={generateWhatsAppLink({
                    apartmentName: apartment.name,
                  })}
                  variant="outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book on WhatsApp
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <SimilarApartments currentSlug={apartment.slug} />
    </>
  );
}
