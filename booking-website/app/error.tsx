"use client";

import { useEffect } from "react";
import { Button } from "@/components/shared/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="section-space">
      <div className="container-page max-w-xl text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Error</p>
        <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl text-navy">
          Something went wrong
        </h1>
        <p className="mt-4 text-muted">
          Please try again. If the problem continues, contact us or browse
          apartments from the home page.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button type="button" onClick={reset}>
            Try again
          </Button>
          <Button href="/" variant="outline">
            Go home
          </Button>
        </div>
      </div>
    </div>
  );
}
