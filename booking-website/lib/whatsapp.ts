import { siteConfig } from "@/data/site";

export interface WhatsAppBookingMessage {
  apartmentName?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number | string;
  fullName?: string;
  notes?: string;
}

export function generateWhatsAppLink(
  message?: string | WhatsAppBookingMessage,
): string {
  const number = siteConfig.contact.whatsappNumber?.trim();

  let text = "";

  if (typeof message === "string") {
    text = message;
  } else if (message) {
    const lines = [
      "Hello, I would like to enquire about a stay at Centaurus Residences.",
      "",
    ];

    if (message.apartmentName) {
      lines.push(`Apartment: ${message.apartmentName}`);
    }
    if (message.checkIn) {
      lines.push(`Check-in: ${message.checkIn}`);
    }
    if (message.checkOut) {
      lines.push(`Check-out: ${message.checkOut}`);
    }
    if (message.guests !== undefined && message.guests !== "") {
      lines.push(`Guests: ${message.guests}`);
    }
    if (message.fullName) {
      lines.push(`Name: ${message.fullName}`);
    }
    if (message.notes) {
      lines.push("", message.notes);
    }

    text = lines.join("\n");
  } else {
    text =
      "Hello, I would like to enquire about furnished apartments at Centaurus Islamabad.";
  }

  const encoded = encodeURIComponent(text);

  if (!number) {
    // Opens WhatsApp without a preselected number when config is empty
    return `https://wa.me/?text=${encoded}`;
  }

  return `https://wa.me/${number}?text=${encoded}`;
}

export function hasWhatsAppNumber(): boolean {
  return Boolean(siteConfig.contact.whatsappNumber?.trim());
}
