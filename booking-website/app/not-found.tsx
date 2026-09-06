import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/shared/Button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="section-space">
      <div className="container-page max-w-xl text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">404</p>
        <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl text-navy">
          Page not found
        </h1>
        <p className="mt-4 text-muted">
          The page you are looking for is unavailable. Return home or browse
          apartments.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/">Go home</Button>
          <Button href="/apartments" variant="outline">
            View apartments
          </Button>
        </div>
        <p className="mt-6 text-sm text-soft-gray">
          Or <Link href="/contact" className="underline">contact us</Link>.
        </p>
      </div>
    </div>
  );
}
