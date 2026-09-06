import type { Amenity } from "@/types/apartment";

/**
 * Amenities inferred only from visible property photography.
 * Expand this list when the business confirms additional facilities.
 */
export const amenities: Amenity[] = [
  {
    id: "furnished",
    name: "Fully Furnished",
    description: "Ready-to-stay interiors with living, dining, and bedroom furnishings",
    icon: "Sofa",
  },
  {
    id: "smart-tv",
    name: "Smart TV",
    description: "Wall-mounted smart television in the living area",
    icon: "Tv",
  },
  {
    id: "dining",
    name: "Dining Area",
    description: "Dedicated dining space with seating for shared meals",
    icon: "UtensilsCrossed",
  },
  {
    id: "city-views",
    name: "City Views",
    description: "Elevated views across Islamabad from high-rise windows",
    icon: "Mountain",
  },
  {
    id: "bathtub",
    name: "Bathtub",
    description: "Bathroom with built-in bathtub",
    icon: "Bath",
  },
  {
    id: "air-conditioning",
    name: "Air Conditioning",
    description: "Climate-controlled interiors",
    icon: "Wind",
  },
  {
    id: "ambient-lighting",
    name: "Ambient Lighting",
    description: "Recessed and cove lighting throughout living spaces",
    icon: "Lamp",
  },
  {
    id: "high-rise",
    name: "High-Rise Location",
    description: "Residence within The Centaurus complex, Islamabad",
    icon: "Building2",
  },
];

export const amenityMap = Object.fromEntries(
  amenities.map((amenity) => [amenity.id, amenity]),
) as Record<string, Amenity>;
