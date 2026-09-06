import Image from "next/image";
import { Button } from "@/components/shared/Button";
import { propertyImages } from "@/data/images";
import { generateWhatsAppLink } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative -mt-[4.75rem] min-h-[100svh] overflow-hidden md:-mt-[5.5rem]">
      <Image
        src={propertyImages.centaurusHero.src}
        alt={propertyImages.centaurusHero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/55 to-navy/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/30" />

      <div className="relative container-page flex min-h-[100svh] flex-col justify-end pb-28 pt-32 md:pb-36 md:pt-40">
        <div className="max-w-2xl animate-fade-up">
          <p className="mb-5 text-[0.7rem] uppercase tracking-[0.28em] text-gold-soft">
            Luxury Serviced Apartments
          </p>
          <h1 className="font-[family-name:var(--font-serif)] text-4xl font-medium leading-[1.08] text-ivory text-balance sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            Luxury Apartments
            <span className="mt-1 block text-gold-soft">
              in Centaurus Islamabad
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ivory/80 md:text-lg">
            Furnished private residences inside The Centaurus — elevated city
            views, refined interiors, and a landmark Islamabad address.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/booking" variant="gold" size="lg" className="rounded-full">
              Check Availability
            </Button>
            <Button
              href={generateWhatsAppLink()}
              variant="secondary"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-white/40"
            >
              Book on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
