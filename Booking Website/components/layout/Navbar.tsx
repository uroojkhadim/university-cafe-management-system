"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/apartments", label: "Apartments" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/location", label: "Location" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isHome = pathname === "/";
  const solid = scrolled || !isHome || open;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-colors duration-300",
        solid
          ? "border-b border-border bg-ivory/95 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
        <Link
          href="/"
          className={cn(
            "font-[family-name:var(--font-serif)] text-xl tracking-wide transition-colors md:text-2xl",
            solid ? "text-navy" : "text-ivory",
          )}
        >
          {siteConfig.name}
        </Link>

        <nav
          className="hidden items-center gap-6 lg:flex xl:gap-7"
          aria-label="Primary"
        >
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[0.7rem] uppercase tracking-[0.16em] transition-colors",
                  solid
                    ? active
                      ? "text-navy"
                      : "text-muted hover:text-navy"
                    : active
                      ? "text-ivory"
                      : "text-ivory/70 hover:text-ivory",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={generateWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "text-[0.7rem] uppercase tracking-[0.14em] transition-colors",
              solid ? "text-muted hover:text-navy" : "text-ivory/80 hover:text-ivory",
            )}
          >
            Book on WhatsApp
          </a>
          <Button
            href="/booking"
            size="sm"
            variant={solid ? "primary" : "secondary"}
          >
            Check Availability
          </Button>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex size-11 items-center justify-center lg:hidden",
            solid ? "text-navy" : "text-ivory",
          )}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 z-40 bg-navy transition-transform duration-300 ease-out lg:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
        aria-hidden={!open}
      >
        <nav
          className="container-page flex h-full flex-col gap-1 overflow-y-auto py-8"
          aria-label="Mobile"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-b border-ivory/10 py-4 font-[family-name:var(--font-serif)] text-2xl text-ivory"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-8 flex flex-col gap-3">
            <Button href="/booking" variant="gold">
              Check Availability
            </Button>
            <Button
              href={generateWhatsAppLink()}
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book on WhatsApp
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
