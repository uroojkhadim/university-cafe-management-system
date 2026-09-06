"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/apartments", label: "Apartments" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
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
    const onScroll = () => setScrolled(window.scrollY > 40);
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
  const elevated = scrolled || open || !isHome;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
        <div
          className={cn(
            "pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border px-4 py-3 transition-all duration-500 md:px-6 md:py-3.5",
            elevated
              ? "border-white/50 bg-white/80 shadow-[0_12px_40px_-18px_rgba(26,35,50,0.45)] backdrop-blur-xl"
              : "border-white/25 bg-white/15 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.45)] backdrop-blur-md",
          )}
        >
          <Link
            href="/"
            className="group flex min-w-0 flex-col leading-none"
            aria-label={`${siteConfig.name} home`}
          >
            <span
              className={cn(
                "font-[family-name:var(--font-serif)] text-lg tracking-wide transition-colors md:text-xl",
                elevated ? "text-navy" : "text-ivory",
              )}
            >
              {siteConfig.name}
            </span>
            <span
              className={cn(
                "mt-1 text-[0.6rem] uppercase tracking-[0.22em] transition-colors",
                elevated ? "text-gold" : "text-gold-soft",
              )}
            >
              Centaurus Islamabad
            </span>
          </Link>

          <nav
            className="hidden items-center gap-1 xl:flex"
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
                    "rounded-full px-3 py-2 text-[0.68rem] uppercase tracking-[0.14em] transition-colors",
                    elevated
                      ? active
                        ? "bg-navy/5 text-navy"
                        : "text-muted hover:text-navy"
                      : active
                        ? "bg-white/15 text-ivory"
                        : "text-ivory/75 hover:text-ivory",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "rounded-full px-3 py-2 text-[0.68rem] uppercase tracking-[0.12em] transition-colors",
                elevated
                  ? "text-muted hover:text-navy"
                  : "text-ivory/80 hover:text-ivory",
              )}
            >
              WhatsApp
            </a>
            <Link
              href="/booking"
              className="rounded-full bg-navy px-5 py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-navy-soft"
            >
              Check Availability
            </Link>
          </div>

          <button
            type="button"
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full border transition-colors lg:hidden",
              elevated
                ? "border-navy/10 text-navy"
                : "border-white/30 text-ivory",
            )}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-navy/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      />

      <div
        className={cn(
          "fixed inset-x-3 top-[4.75rem] z-40 max-h-[calc(100svh-5.5rem)] overflow-y-auto rounded-3xl border border-white/40 bg-white/85 p-6 shadow-[0_30px_80px_-30px_rgba(26,35,50,0.55)] backdrop-blur-2xl transition-all duration-300 lg:hidden",
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0",
        )}
        aria-hidden={!open}
      >
        <nav className="flex flex-col gap-1" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-2xl px-3 py-3.5 font-[family-name:var(--font-serif)] text-2xl text-navy transition-colors hover:bg-cream"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
          <Link
            href="/booking"
            className="inline-flex items-center justify-center rounded-full bg-navy px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory"
          >
            Check Availability
          </Link>
          <a
            href={generateWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#128C7E]"
          >
            Book on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
