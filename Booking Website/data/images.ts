/**
 * Catalog of property & architectural images.
 * Clean public paths are used for reliable Vercel static serving.
 * Original WhatsApp filenames remain in /images (untouched).
 */
export const propertyImages = {
  centaurusHero: {
    src: "/images/centaurus-islamabad-hero.png",
    alt: "The Centaurus complex in Islamabad at golden hour, showing the recognizable mall and residential towers",
  },
  centaurusFooter: {
    src: "/images/centaurus-islamabad-footer.png",
    alt: "The Centaurus towers in Islamabad at dusk with warm evening light",
  },
  viewAerial: {
    src: "/images/view-aerial.jpeg",
    alt: "High-angle panoramic view of Islamabad from Centaurus, with metro station, highway, and sunbeams through clouds",
  },
  viewSunset: {
    src: "/images/view-sunset.jpeg",
    alt: "Sunset view over Islamabad from a Centaurus high-rise, with Margalla Hills and Faisal Mosque in the distance",
  },
  viewNight: {
    src: "/images/view-night.jpeg",
    alt: "Night view of Islamabad from a luxury apartment, featuring the illuminated Faisal Mosque",
  },
  livingDark: {
    src: "/images/living-dark.jpeg",
    alt: "Spacious living room with long black leather sofa, padded feature wall, and wall-mounted TV",
  },
  bedroomGuest: {
    src: "/images/bedroom-guest.jpeg",
    alt: "Guest bedroom with wooden bed frame, white linens, and soft warm lighting",
  },
  livingDiningWide: {
    src: "/images/living-dining-wide.jpeg",
    alt: "Open-plan living and dining area with glass dining table, white sofa, and burgundy wingback chairs",
  },
  livingEntertainment: {
    src: "/images/living-entertainment.jpeg",
    alt: "Living room with smart TV, white sofa, and deep burgundy velvet wingback chairs",
  },
  bedroomMaster: {
    src: "/images/bedroom-master.jpeg",
    alt: "Master bedroom with wooden bed, white linens, cove lighting, and city lights through floor-to-ceiling windows",
  },
  livingDiningAngle: {
    src: "/images/living-dining-angle.jpeg",
    alt: "Living and dining area featuring velvet wingback chairs, glass dining table, and warm recessed lighting",
  },
  propertyOverview: {
    src: "/images/property-overview.png",
    alt: "Property overview collage showing living area, bathroom with bathtub, entertainment seating, and master bedroom",
  },
} as const;

export type PropertyImageKey = keyof typeof propertyImages;
