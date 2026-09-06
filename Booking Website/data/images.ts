/**
 * Catalog of existing property images.
 * Paths point to copies under public/images (originals remain in /images).
 */
export const propertyImages = {
  viewAerial: {
    src: "/images/WhatsApp Image 2026-09-06 at 11.06.40 PM.jpeg",
    alt: "High-angle panoramic view of Islamabad from Centaurus, with metro station, highway, and sunbeams through clouds",
  },
  viewSunset: {
    src: "/images/WhatsApp Image 2026-09-06 at 11.06.41 PM.jpeg",
    alt: "Sunset view over Islamabad from a Centaurus high-rise, with Margalla Hills and Faisal Mosque in the distance",
  },
  viewNight: {
    src: "/images/WhatsApp Image 2026-09-06 at 11.06.59 PM.jpeg",
    alt: "Night view of Islamabad from a luxury apartment, featuring the illuminated Faisal Mosque",
  },
  livingDark: {
    src: "/images/WhatsApp Image 2026-09-06 at 11.07.07 PM.jpeg",
    alt: "Spacious living room with long black leather sofa, padded feature wall, and wall-mounted TV",
  },
  bedroomGuest: {
    src: "/images/WhatsApp Image 2026-09-06 at 11.07.27 PM.jpeg",
    alt: "Guest bedroom with wooden bed frame, white linens, and soft warm lighting",
  },
  livingDiningWide: {
    src: "/images/WhatsApp Image 2026-09-06 at 11.07.28 PM.jpeg",
    alt: "Open-plan living and dining area with glass dining table, white sofa, and burgundy wingback chairs",
  },
  livingEntertainment: {
    src: "/images/WhatsApp Image 2026-09-06 at 11.07.29 PM.jpeg",
    alt: "Living room with smart TV, white sofa, and deep burgundy velvet wingback chairs",
  },
  bedroomMaster: {
    src: "/images/WhatsApp Image 2026-09-06 at 11.07.30 PM.jpeg",
    alt: "Master bedroom with wooden bed, white linens, cove lighting, and city lights through floor-to-ceiling windows",
  },
  livingDiningAngle: {
    src: "/images/WhatsApp Image 2026-09-06 at 11.07.31 PM.jpeg",
    alt: "Living and dining area featuring velvet wingback chairs, glass dining table, and warm recessed lighting",
  },
  propertyOverview: {
    src: "/images/ChatGPT Image Sep 6, 2026, 11_19_22 PM.png",
    alt: "Property overview collage showing living area, bathroom with bathtub, entertainment seating, and master bedroom",
  },
} as const;

export type PropertyImageKey = keyof typeof propertyImages;
