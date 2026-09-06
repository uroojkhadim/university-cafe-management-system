import Image from "next/image";
import Link from "next/link";
import { propertyImages } from "@/data/images";
import { siteConfig } from "@/data/site";
import { generateWhatsAppLink } from "@/lib/whatsapp";

const footerNav = [
  { href: "/apartments", label: "Apartments" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/location", label: "Location" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Blog" },
  { href: "/booking", label: "Check Availability" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden text-ivory">
      <div className="absolute inset-0">
        <Image
          src={propertyImages.centaurusFooter.src}
          alt={propertyImages.centaurusFooter.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-navy/82" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/55" />
      </div>

      <div className="relative container-page section-space !pb-10 !pt-16">
        <div className="glass-dark mb-14 rounded-3xl border border-white/15 p-8 md:p-12">
          <p className="text-[0.7rem] uppercase tracking-[0.24em] text-gold-soft">
            Centaurus Islamabad
          </p>
          <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-serif)] text-3xl text-ivory md:text-5xl">
            Luxury Apartments
            <span className="mt-1 block text-gold-soft">
              in Centaurus Islamabad
            </span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/75 md:text-base">
            {siteConfig.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-gold-soft"
            >
              Check Availability
            </Link>
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory backdrop-blur-md transition-colors hover:bg-white/15"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-[family-name:var(--font-serif)] text-2xl">
              {siteConfig.name}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/70">
              Furnished apartment stays at The Centaurus, Islamabad.
            </p>
          </div>

          <div className="glass-dark rounded-2xl border border-white/10 p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-gold-soft">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ivory/75 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-dark rounded-2xl border border-white/10 p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-gold-soft">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-ivory/75">
              <li>
                <span className="block text-ivory/45">Phone</span>
                {siteConfig.contact.phone.trim() ? (
                  <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-ivory">
                    {siteConfig.contact.phone}
                  </a>
                ) : (
                  <span>[Phone number to be confirmed]</span>
                )}
              </li>
              <li>
                <span className="block text-ivory/45">Email</span>
                {siteConfig.contact.email.trim() ? (
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-ivory">
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <span>[Email to be confirmed]</span>
                )}
              </li>
              <li>
                <span className="block text-ivory/45">WhatsApp</span>
                <a
                  href={generateWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ivory"
                >
                  {siteConfig.contact.whatsappNumber.trim() ||
                    "Message us on WhatsApp"}
                </a>
              </li>
            </ul>
          </div>

          <div className="glass-dark rounded-2xl border border-white/10 p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-gold-soft">
              Location
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ivory/75">
              {siteConfig.location.fullAddress}
            </p>
            <p className="mt-2 text-sm text-ivory/45">
              {siteConfig.location.addressDetail ??
                "[Exact unit / tower details to be confirmed]"}
            </p>

            <p className="mt-6 text-xs uppercase tracking-[0.18em] text-gold-soft">
              Social
            </p>
            <ul className="mt-3 space-y-2 text-sm text-ivory/75">
              <li>
                {siteConfig.social.facebook.trim()
                  ? "Facebook"
                  : "[Facebook URL]"}
              </li>
              <li>
                {siteConfig.social.instagram.trim()
                  ? "Instagram"
                  : "[Instagram URL]"}
              </li>
              <li>
                {siteConfig.social.tiktok.trim() ? "TikTok" : "[TikTok URL]"}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>Furnished apartments at Centaurus Islamabad, Pakistan.</p>
        </div>
      </div>
    </footer>
  );
}
