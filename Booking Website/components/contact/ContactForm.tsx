"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/data/site";
import { MapPlaceholder } from "@/components/location/MapPlaceholder";
import { ErrorState } from "@/components/shared/ErrorState";
import { LoadingState } from "@/components/shared/LoadingState";
import { generateWhatsAppLink } from "@/lib/whatsapp";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();

    const nextErrors: Record<string, string> = {};
    if (!name) nextErrors.name = "Name is required.";
    if (!email) nextErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email.";
    }
    if (!message) nextErrors.message = "Please enter a message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 800));
    setStatus("success");
    event.currentTarget.reset();
  }

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="border border-border bg-ivory p-6 md:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2 sm:max-w-md">
              <label htmlFor="name" className="label-field">
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                className="input-field"
                aria-invalid={!!errors.name}
              />
              {errors.name ? (
                <p className="mt-1 text-xs text-error">{errors.name}</p>
              ) : null}
            </div>
            <div>
              <label htmlFor="email" className="label-field">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                className="input-field"
                aria-invalid={!!errors.email}
              />
              {errors.email ? (
                <p className="mt-1 text-xs text-error">{errors.email}</p>
              ) : null}
            </div>
            <div>
              <label htmlFor="phone" className="label-field">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                className="input-field"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="label-field">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="input-field resize-y"
                aria-invalid={!!errors.message}
              />
              {errors.message ? (
                <p className="mt-1 text-xs text-error">{errors.message}</p>
              ) : null}
            </div>
          </div>

          {status === "error" ? (
            <div className="mt-5">
              <ErrorState message="Please correct the form and try again." />
            </div>
          ) : null}
          {status === "submitting" ? (
            <LoadingState label="Sending message…" />
          ) : null}
          {status === "success" ? (
            <p
              role="status"
              className="mt-5 border border-success/30 bg-success/5 px-4 py-3 text-sm text-success"
            >
              Message captured on the frontend. Connect a backend later to
              deliver enquiries to the property team.
            </p>
          ) : null}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-8 inline-flex items-center justify-center bg-navy px-8 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-navy-soft disabled:opacity-60"
          >
            Send message
          </button>
        </form>
      </div>

      <div className="space-y-8 lg:col-span-5">
        <div className="border border-border bg-cream p-6">
          <h2 className="font-[family-name:var(--font-serif)] text-2xl text-navy">
            Contact details
          </h2>
          <dl className="mt-6 space-y-5 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-soft-gray">
                Phone
              </dt>
              <dd className="mt-1 text-charcoal">
                {siteConfig.contact.phone.trim() ||
                  "[Phone number to be confirmed]"}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-soft-gray">
                Email
              </dt>
              <dd className="mt-1 text-charcoal">
                {siteConfig.contact.email.trim() || "[Email to be confirmed]"}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-soft-gray">
                WhatsApp
              </dt>
              <dd className="mt-1">
                <a
                  href={generateWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy underline-offset-2 hover:underline"
                >
                  {siteConfig.contact.whatsappNumber.trim() ||
                    "Message on WhatsApp"}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-soft-gray">
                Address
              </dt>
              <dd className="mt-1 text-charcoal">
                {siteConfig.location.fullAddress}
              </dd>
            </div>
          </dl>

          <div className="mt-8 border-t border-border pt-6">
            <p className="text-xs uppercase tracking-[0.14em] text-soft-gray">
              Social
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                Facebook: {siteConfig.social.facebook.trim() || "[Facebook URL]"}
              </li>
              <li>
                Instagram:{" "}
                {siteConfig.social.instagram.trim() || "[Instagram URL]"}
              </li>
              <li>
                TikTok: {siteConfig.social.tiktok.trim() || "[TikTok URL]"}
              </li>
            </ul>
          </div>
        </div>

        <MapPlaceholder className="aspect-[4/3]" />
      </div>
    </div>
  );
}
