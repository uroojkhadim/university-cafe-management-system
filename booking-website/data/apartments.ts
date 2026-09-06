import type { Apartment } from "@/types/apartment";
import { propertyImages } from "@/data/images";

/**
 * Apartment inventory derived from available property photography.
 * Specs that cannot be confirmed (exact guest capacity, pricing, etc.)
 * are left undefined for later population.
 */
export const apartments: Apartment[] = [
  {
    id: "apt-centaurus-residence",
    slug: "centaurus-furnished-residence",
    name: "Centaurus Furnished Residence",
    type: "Furnished Apartment",
    shortDescription:
      "An open-plan furnished residence at The Centaurus with living, dining, and bedroom spaces overlooking Islamabad.",
    description:
      "This furnished apartment at The Centaurus offers a warm, contemporary interior with an open living and dining area, comfortable seating, a smart TV, and thoughtfully lit bedrooms. Floor-to-ceiling windows frame elevated views across Islamabad — including landmark vistas toward the Margalla Hills and Faisal Mosque depending on orientation and time of day. Ideal for guests seeking a private, home-like stay in one of Islamabad’s most recognized addresses.",
    coverImage: propertyImages.livingDiningWide.src,
    images: [
      {
        src: propertyImages.livingDiningWide.src,
        alt: propertyImages.livingDiningWide.alt,
        category: "living",
      },
      {
        src: propertyImages.livingEntertainment.src,
        alt: propertyImages.livingEntertainment.alt,
        category: "living",
      },
      {
        src: propertyImages.livingDiningAngle.src,
        alt: propertyImages.livingDiningAngle.alt,
        category: "dining",
      },
      {
        src: propertyImages.bedroomMaster.src,
        alt: propertyImages.bedroomMaster.alt,
        category: "bedroom",
      },
      {
        src: propertyImages.bedroomGuest.src,
        alt: propertyImages.bedroomGuest.alt,
        category: "bedroom",
      },
      {
        src: propertyImages.propertyOverview.src,
        alt: propertyImages.propertyOverview.alt,
        category: "overview",
      },
      {
        src: propertyImages.viewSunset.src,
        alt: propertyImages.viewSunset.alt,
        category: "view",
      },
      {
        src: propertyImages.viewNight.src,
        alt: propertyImages.viewNight.alt,
        category: "view",
      },
    ],
    bedrooms: 2,
    bathrooms: 1,
    amenities: [
      "furnished",
      "smart-tv",
      "dining",
      "city-views",
      "bathtub",
      "air-conditioning",
      "ambient-lighting",
      "high-rise",
    ],
    featured: true,
  },
  {
    id: "apt-centaurus-lounge",
    slug: "centaurus-signature-lounge",
    name: "Centaurus Signature Lounge",
    type: "Furnished Apartment",
    shortDescription:
      "A statement living space with dark leather seating, a feature wall, and a refined entertainment setting.",
    description:
      "The Signature Lounge presents a more dramatic interior character — a long black leather sectional, padded feature wall, and wall-mounted television within a spacious living area. Combined with Centaurus’s elevated position in Islamabad, this residence suits guests who prefer a bold, lounge-forward layout for longer stays or entertaining.",
    coverImage: propertyImages.livingDark.src,
    images: [
      {
        src: propertyImages.livingDark.src,
        alt: propertyImages.livingDark.alt,
        category: "living",
      },
      {
        src: propertyImages.bedroomMaster.src,
        alt: propertyImages.bedroomMaster.alt,
        category: "bedroom",
      },
      {
        src: propertyImages.bedroomGuest.src,
        alt: propertyImages.bedroomGuest.alt,
        category: "bedroom",
      },
      {
        src: propertyImages.viewAerial.src,
        alt: propertyImages.viewAerial.alt,
        category: "view",
      },
      {
        src: propertyImages.viewSunset.src,
        alt: propertyImages.viewSunset.alt,
        category: "view",
      },
      {
        src: propertyImages.propertyOverview.src,
        alt: propertyImages.propertyOverview.alt,
        category: "overview",
      },
    ],
    bedrooms: 2,
    bathrooms: 1,
    amenities: [
      "furnished",
      "smart-tv",
      "city-views",
      "air-conditioning",
      "ambient-lighting",
      "high-rise",
    ],
    featured: true,
  },
];

export function getApartmentBySlug(slug: string): Apartment | undefined {
  return apartments.find((apartment) => apartment.slug === slug);
}

export function getApartmentById(id: string): Apartment | undefined {
  return apartments.find((apartment) => apartment.id === id);
}

export function getFeaturedApartments(): Apartment[] {
  return apartments.filter((apartment) => apartment.featured);
}

export function getSimilarApartments(
  slug: string,
  limit = 2,
): Apartment[] {
  return apartments.filter((apartment) => apartment.slug !== slug).slice(0, limit);
}

export const apartmentTypes = Array.from(
  new Set(apartments.map((apartment) => apartment.type)),
);
