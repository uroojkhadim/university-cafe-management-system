import Image from "next/image";
import { Button } from "@/components/shared/Button";
import { propertyImages } from "@/data/images";
import { generateWhatsAppLink } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <Image
        src={propertyImages.viewSunset.src}
        alt={propertyImages.viewSunset.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/55 via-navy/45 to-navy/75" />

      <div className="relative container-page flex min-h-[100svh] flex-col justify-end pb-16 pt-28 md:pb-24 md:pt-32">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs uppercase tracking-[0.28em] text-gold-soft">
            Centaurus · Islamabad
          </p>
          <h1 className="font-[family-name:var(--font-serif)] text-4xl font-medium leading-[1.1] text-ivory text-balance sm:text-5xl md:text-6xl lg:text-7xl">
            Luxury Apartments in Centaurus Islamabad
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg">
            Furnished apartment stays in The Centaurus — private living spaces,
            elevated city views, and a central Islamabad address.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/booking" variant="gold" size="lg">
              Check Availability
            </Button>
            <Button
              href={generateWhatsAppLink()}
              variant="secondary"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
