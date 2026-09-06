import Link from "next/link";
import { siteConfig } from "@/data/site";
import { generateWhatsAppLink } from "@/lib/whatsapp";

const footerNav = [
  { href: "/apartments", label: "Apartments" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/location", label: "Location" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Blog" },
  { href: "/booking", label: "Check Availability" },
];

function displayOrPlaceholder(value: string, placeholder: string) {
  return value.trim() ? value : placeholder;
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy/10 bg-navy text-ivory">
      <div className="container-page section-space !pb-10 !pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-[family-name:var(--font-serif)] text-2xl">
              {siteConfig.name}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/70">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold-soft">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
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

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold-soft">
              Contact
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              <li>
                <span className="block text-ivory/45">Phone</span>
                {siteConfig.contact.phone.trim() ? (
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="hover:text-ivory"
                  >
                    {siteConfig.contact.phone}
                  </a>
                ) : (
                  <span>[Phone number to be confirmed]</span>
                )}
              </li>
              <li>
                <span className="block text-ivory/45">Email</span>
                {siteConfig.contact.email.trim() ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-ivory"
                  >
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
                  {displayOrPlaceholder(
                    siteConfig.contact.whatsappNumber,
                    "Message us on WhatsApp",
                  )}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold-soft">
              Location
            </p>
            <p className="mt-5 text-sm leading-relaxed text-ivory/75">
              {siteConfig.location.fullAddress}
            </p>
            {siteConfig.location.addressDetail ? (
              <p className="mt-2 text-sm text-ivory/60">
                {siteConfig.location.addressDetail}
              </p>
            ) : (
              <p className="mt-2 text-sm text-ivory/45">
                [Exact unit / tower details to be confirmed]
              </p>
            )}

            <p className="mt-8 text-xs uppercase tracking-[0.18em] text-gold-soft">
              Social
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ivory/75">
              <li>
                {siteConfig.social.facebook.trim() ? (
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ivory"
                  >
                    Facebook
                  </a>
                ) : (
                  <span>[Facebook URL]</span>
                )}
              </li>
              <li>
                {siteConfig.social.instagram.trim() ? (
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ivory"
                  >
                    Instagram
                  </a>
                ) : (
                  <span>[Instagram URL]</span>
                )}
              </li>
              <li>
                {siteConfig.social.tiktok.trim() ? (
                  <a
                    href={siteConfig.social.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ivory"
                  >
                    TikTok
                  </a>
                ) : (
                  <span>[TikTok URL]</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/10 pt-8 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>Furnished apartments at Centaurus Islamabad, Pakistan.</p>
        </div>
      </div>
    </footer>
  );
}
