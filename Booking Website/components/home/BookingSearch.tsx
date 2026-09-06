"use client";

import { FormEvent, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { apartmentTypes } from "@/data/apartments";
import { ErrorState } from "@/components/shared/ErrorState";
import { LoadingState } from "@/components/shared/LoadingState";
import { cn } from "@/lib/utils";

export function BookingSearch({ className }: { className?: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);
    setError(null);

    const form = new FormData(event.currentTarget);
    const checkIn = String(form.get("checkIn") || "");
    const checkOut = String(form.get("checkOut") || "");
    const guests = String(form.get("guests") || "");
    const apartmentType = String(form.get("apartmentType") || "");

    if (!checkIn || !checkOut) {
      setError("Please select both check-in and check-out dates.");
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      setError("Check-out must be after check-in.");
      return;
    }

    if (!guests || Number(guests) < 1) {
      setError("Please enter at least one guest.");
      return;
    }

    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests,
      ...(apartmentType ? { type: apartmentType } : {}),
    });

    startTransition(() => {
      router.push(`/booking?${params.toString()}`);
    });
  }

  return (
    <section className={cn("relative z-10 -mt-10 md:-mt-14", className)}>
      <div className="container-page">
        <div className="border border-border bg-ivory p-5 shadow-[0_20px_60px_-30px_rgba(26,35,50,0.45)] md:p-8">
          <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold">
                Availability
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-2xl text-navy md:text-3xl">
                Plan your stay
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted">
              Search is frontend-only for now. Availability will be confirmed by
              the property after your request.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              <div>
                <label htmlFor="checkIn" className="label-field">
                  Check-in
                </label>
                <input
                  id="checkIn"
                  name="checkIn"
                  type="date"
                  required
                  className="input-field"
                  aria-invalid={touched && !!error}
                />
              </div>
              <div>
                <label htmlFor="checkOut" className="label-field">
                  Check-out
                </label>
                <input
                  id="checkOut"
                  name="checkOut"
                  type="date"
                  required
                  className="input-field"
                  aria-invalid={touched && !!error}
                />
              </div>
              <div>
                <label htmlFor="guests" className="label-field">
                  Guests
                </label>
                <input
                  id="guests"
                  name="guests"
                  type="number"
                  min={1}
                  max={12}
                  defaultValue={2}
                  required
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="apartmentType" className="label-field">
                  Apartment Type
                </label>
                <select
                  id="apartmentType"
                  name="apartmentType"
                  className="input-field"
                  defaultValue=""
                >
                  <option value="">Any type</option>
                  {apartmentTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex w-full items-center justify-center gap-2 bg-navy px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-navy-soft disabled:opacity-60"
                >
                  <Search className="size-4" aria-hidden />
                  Search Availability
                </button>
              </div>
            </div>

            {error ? <ErrorState message={error} title="Check your dates" /> : null}
            {isPending ? <LoadingState label="Preparing your search…" /> : null}
          </form>
        </div>
      </div>
    </section>
  );
}
