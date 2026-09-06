import Image from "next/image";
import { propertyImages } from "@/data/images";
import { Button } from "@/components/shared/Button";
import { generateWhatsAppLink } from "@/lib/whatsapp";

export function CTASection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={propertyImages.viewNight.src}
          alt={propertyImages.viewNight.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-navy/75" />
      </div>

      <div className="relative container-page section-space text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-gold-soft">
          Reserve your stay
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl font-[family-name:var(--font-serif)] text-3xl text-ivory text-balance md:text-5xl">
          Ready to stay in the heart of Islamabad?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-ivory/75">
          Share your dates and preferred apartment. The property will confirm
          availability and pricing directly with you.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
            WhatsApp booking
          </Button>
        </div>
      </div>
    </section>
  );
}
