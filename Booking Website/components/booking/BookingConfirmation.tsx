import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { generateWhatsAppLink } from "@/lib/whatsapp";

interface BookingConfirmationProps {
  apartmentName?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  fullName?: string;
}

export function BookingConfirmation({
  apartmentName,
  checkIn,
  checkOut,
  guests,
  fullName,
}: BookingConfirmationProps) {
  return (
    <div
      role="status"
      className="border border-success/30 bg-success/5 p-8 text-center"
    >
      <CheckCircle2 className="mx-auto size-10 text-success" aria-hidden />
      <h2 className="mt-4 font-[family-name:var(--font-serif)] text-3xl text-navy">
        Request received
      </h2>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted">
        Thank you{fullName ? `, ${fullName}` : ""}. Your booking request has been
        captured on the frontend for demonstration. Connect a backend later to
        send this to the property team.
      </p>
      <ul className="mx-auto mt-6 max-w-sm space-y-2 text-left text-sm text-charcoal">
        {apartmentName ? <li>Apartment: {apartmentName}</li> : null}
        {checkIn ? <li>Check-in: {checkIn}</li> : null}
        {checkOut ? <li>Check-out: {checkOut}</li> : null}
        {guests ? <li>Guests: {guests}</li> : null}
      </ul>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href="/apartments" variant="outline">
          Browse apartments
        </Button>
        <Button
          href={generateWhatsAppLink({
            apartmentName,
            checkIn,
            checkOut,
            guests,
            fullName,
          })}
          variant="primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Continue on WhatsApp
        </Button>
      </div>
    </div>
  );
}
