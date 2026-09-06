export interface ApartmentImage {
  src: string;
  alt: string;
  category:
    | "living"
    | "bedroom"
    | "bathroom"
    | "kitchen"
    | "view"
    | "building"
    | "facilities"
    | "dining"
    | "overview";
}

export interface Apartment {
  id: string;
  slug: string;
  name: string;
  type: string;
  shortDescription: string;
  description: string;
  images: ApartmentImage[];
  coverImage: string;
  guests?: number;
  bedrooms?: number;
  bathrooms?: number;
  amenities: string[];
  pricePerNight?: number;
  currency?: string;
  featured?: boolean;
}

export interface Amenity {
  id: string;
  name: string;
  description?: string;
  icon: string;
}
