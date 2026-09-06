"use client";

import { FormEvent, useMemo, useState } from "react";
import Image from "next/image";
import { apartments, getApartmentBySlug } from "@/data/apartments";
import { siteConfig } from "@/data/site";
import { PriceSummary } from "@/components/booking/PriceSummary";
import { BookingConfirmation } from "@/components/booking/BookingConfirmation";
import { ErrorState } from "@/components/shared/ErrorState";
import { LoadingState } from "@/components/shared/LoadingState";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import type { BookingFormStatus } from "@/types/booking";

interface BookingFormProps {
  initialApartment?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: string;
  initialType?: string;
}

interface FormErrors {
  apartment?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  fullName?: string;
  phone?: string;
  email?: string;
}

export function BookingForm({
  initialApartment = "",
  initialCheckIn = "",
  initialCheckOut = "",
  initialGuests = "2",
}: BookingFormProps) {
  const [status, setStatus] = useState<BookingFormStatus>("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [apartmentSlug, setApartmentSlug] = useState(initialApartment);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [submitted, setSubmitted] = useState<{
    apartmentName?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: number;
    fullName?: string;
  } | null>(null);

  const apartment = useMemo(
    () => (apartmentSlug ? getApartmentBySlug(apartmentSlug) : null),
    [apartmentSlug],
  );

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!apartmentSlug) next.apartment = "Please select an apartment.";
    if (!checkIn) next.checkIn = "Check-in is required.";
    if (!checkOut) next.checkOut = "Check-out is required.";
    if (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn)) {
      next.checkOut = "Check-out must be after check-in.";
    }
    if (!guests || Number(guests) < 1) next.guests = "Enter at least 1 guest.";
    if (!fullName.trim()) next.fullName = "Full name is required.";
    if (!phone.trim()) next.phone = "Phone number is required.";
    if (!email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Enter a valid email address.";
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("validating");
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    // Frontend-only: simulate request latency for UX states
    await new Promise((resolve) => setTimeout(resolve, 900));

    setSubmitted({
      apartmentName: apartment?.name,
      checkIn,
      checkOut,
      guests: Number(guests),
      fullName,
    });
    setStatus("success");
  }

  if (status === "success" && submitted) {
    return <BookingConfirmation {...submitted} />;
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6 lg:col-span-7"
      >
        <div className="rounded-none border border-border bg-ivory p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-serif)] text-2xl text-navy">
            Booking request
          </h2>
          <p className="mt-2 text-sm text-muted">
            {siteConfig.booking.requestDisclaimer}
          </p>

          {apartment ? (
            <div className="relative mt-6 aspect-[16/9] overflow-hidden">
              <Image
                src={apartment.coverImage}
                alt={apartment.images[0]?.alt ?? apartment.name}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
          ) : null}

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="apartment" className="label-field">
                Apartment
              </label>
              <select
                id="apartment"
                className="input-field"
                value={apartmentSlug}
                aria-invalid={!!errors.apartment}
                onChange={(event) => setApartmentSlug(event.target.value)}
              >
                <option value="">Select apartment</option>
                {apartments.map((item) => (
                  <option key={item.id} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
              {errors.apartment ? (
                <p className="mt-1 text-xs text-error">{errors.apartment}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="booking-checkIn" className="label-field">
                Check-in
              </label>
              <input
                id="booking-checkIn"
                type="date"
                className="input-field"
                value={checkIn}
                aria-invalid={!!errors.checkIn}
                onChange={(event) => setCheckIn(event.target.value)}
              />
              {errors.checkIn ? (
                <p className="mt-1 text-xs text-error">{errors.checkIn}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="booking-checkOut" className="label-field">
                Check-out
              </label>
              <input
                id="booking-checkOut"
                type="date"
                className="input-field"
                value={checkOut}
                aria-invalid={!!errors.checkOut}
                onChange={(event) => setCheckOut(event.target.value)}
              />
              {errors.checkOut ? (
                <p className="mt-1 text-xs text-error">{errors.checkOut}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="booking-guests" className="label-field">
                Guests
              </label>
              <input
                id="booking-guests"
                type="number"
                min={1}
                max={12}
                className="input-field"
                value={guests}
                aria-invalid={!!errors.guests}
                onChange={(event) => setGuests(event.target.value)}
              />
              {errors.guests ? (
                <p className="mt-1 text-xs text-error">{errors.guests}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="fullName" className="label-field">
                Full name
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                className="input-field"
                value={fullName}
                aria-invalid={!!errors.fullName}
                onChange={(event) => setFullName(event.target.value)}
              />
              {errors.fullName ? (
                <p className="mt-1 text-xs text-error">{errors.fullName}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="phone" className="label-field">
                Phone number
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                className="input-field"
                value={phone}
                aria-invalid={!!errors.phone}
                onChange={(event) => setPhone(event.target.value)}
              />
              {errors.phone ? (
                <p className="mt-1 text-xs text-error">{errors.phone}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="email" className="label-field">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                className="input-field"
                value={email}
                aria-invalid={!!errors.email}
                onChange={(event) => setEmail(event.target.value)}
              />
              {errors.email ? (
                <p className="mt-1 text-xs text-error">{errors.email}</p>
              ) : null}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="specialRequests" className="label-field">
                Special requests
              </label>
              <textarea
                id="specialRequests"
                rows={4}
                className="input-field resize-y"
                value={specialRequests}
                onChange={(event) => setSpecialRequests(event.target.value)}
              />
            </div>
          </div>

          {status === "error" && Object.keys(errors).length > 0 ? (
            <div className="mt-5">
              <ErrorState message="Please correct the highlighted fields and try again." />
            </div>
          ) : null}

          {status === "submitting" ? (
            <LoadingState label="Submitting your request…" />
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex flex-1 items-center justify-center bg-navy px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-navy-soft disabled:opacity-60"
            >
              Submit Booking Request
            </button>
            <a
              href={generateWhatsAppLink({
                apartmentName: apartment?.name,
                checkIn,
                checkOut,
                guests,
                fullName,
                notes: specialRequests,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center border border-[#25D366] bg-[#25D366] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-90"
            >
              Book on WhatsApp
            </a>
          </div>
        </div>
      </form>

      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <PriceSummary
            apartment={apartment}
            checkIn={checkIn}
            checkOut={checkOut}
            guests={Number(guests) || undefined}
          />
        </div>
      </div>
    </div>
  );
}
