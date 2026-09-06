/**
 * Site configuration — replace placeholder contact fields
 * with real business details when available.
 */
export const siteConfig = {
  name: "Centaurus Residences",
  legalName: "Centaurus Residences",
  tagline: "Furnished apartments at Centaurus Islamabad",
  description:
    "Furnished apartment stays in The Centaurus, Islamabad — designed for comfort, privacy, and a central city location.",
  location: {
    building: "The Centaurus",
    city: "Islamabad",
    country: "Pakistan",
    fullAddress: "The Centaurus, Islamabad, Pakistan",
    /** Replace with exact unit / tower details when confirmed */
    addressDetail: null as string | null,
  },
  contact: {
    /** E.164 without +, e.g. 923001234567 — leave empty until provided */
    whatsappNumber: "" as string,
    phone: "" as string,
    email: "" as string,
  },
  social: {
    facebook: "" as string,
    instagram: "" as string,
    tiktok: "" as string,
  },
  booking: {
    /** Shown when pricing is not yet configured */
    pricingNote:
      "Rates are confirmed directly by the property based on dates and apartment selection.",
    requestDisclaimer:
      "This is a booking request only — not a confirmed reservation or payment.",
  },
  seo: {
    siteUrl: "https://bookingwebsite-urooj-khadims-projects.vercel.app",
    defaultTitle: "Centaurus Residences | Furnished Apartments Islamabad",
    titleTemplate: "%s | Centaurus Residences",
  },
} as const;

export type SiteConfig = typeof siteConfig;
