export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  publishedAt: string;
  readingTime: string;
  coverImage: string;
  coverAlt: string;
  featured?: boolean;
}

import { propertyImages } from "@/data/images";

/**
 * Editorial sample content for the frontend blog UI.
 * Replace with CMS/database content when available.
 */
export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    slug: "staying-near-centaurus-mall-islamabad",
    title: "Staying Near Centaurus Mall in Islamabad",
    excerpt:
      "Why a furnished apartment inside The Centaurus puts shopping, dining, and city access at your doorstep.",
    content: [
      "The Centaurus is one of Islamabad’s most recognizable mixed-use landmarks — combining residence, retail, and skyline presence in a single address.",
      "Choosing a furnished apartment within the complex means guests can move between private living space and Centaurus Mall without long transfers across the city.",
      "For visitors planning short city breaks or longer stays, the convenience of an on-site mall, elevated views, and a central F-8 location creates a practical base for exploring Islamabad.",
    ],
    category: "Location",
    publishedAt: "2026-08-12",
    readingTime: "4 min",
    coverImage: propertyImages.viewAerial.src,
    coverAlt: propertyImages.viewAerial.alt,
    featured: true,
  },
  {
    id: "blog-2",
    slug: "furnished-apartments-in-islamabad",
    title: "Furnished Apartments in Islamabad: What Guests Look For",
    excerpt:
      "From ready-to-live interiors to privacy and space — what makes a furnished apartment stay work.",
    content: [
      "Furnished apartment stays appeal to travelers who want more room than a standard hotel suite, without the setup of an empty rental.",
      "Thoughtful lighting, a proper dining area, comfortable bedrooms, and a living room designed for longer evenings all contribute to a more grounded stay.",
      "At Centaurus Residences, interiors are presented ready for guests — emphasizing calm finishes, functional layouts, and elevated city views.",
    ],
    category: "Apartments",
    publishedAt: "2026-07-28",
    readingTime: "5 min",
    coverImage: propertyImages.livingDiningWide.src,
    coverAlt: propertyImages.livingDiningWide.alt,
  },
  {
    id: "blog-3",
    slug: "family-stays-at-centaurus",
    title: "Planning a Family Stay at Centaurus",
    excerpt:
      "How a multi-room furnished layout supports families visiting Islamabad together.",
    content: [
      "Families often need separation between sleeping areas and shared living space — something furnished apartments handle more naturally than a single hotel room.",
      "A living and dining area gives children and adults room to unwind after a day out, while bedrooms provide quieter rest.",
      "Being based at Centaurus also simplifies logistics: mall dining options nearby and central road access for day trips across the capital.",
    ],
    category: "Family",
    publishedAt: "2026-07-10",
    readingTime: "4 min",
    coverImage: propertyImages.bedroomMaster.src,
    coverAlt: propertyImages.bedroomMaster.alt,
  },
  {
    id: "blog-4",
    slug: "business-stays-islamabad-centaurus",
    title: "Business Stays in Islamabad: A Centaurus Base",
    excerpt:
      "A practical overview for professionals who need a calm, well-located apartment during work travel.",
    content: [
      "Business travelers often prioritize reliable Wi-Fi, a quiet workspace, and a location that reduces commute friction — details best confirmed when you book.",
      "A furnished apartment offers a living area for calls or informal meetings, plus the privacy of a residential setting after work hours.",
      "Centaurus’s position in Islamabad makes it a strong reference point for guests coordinating meetings across Blue Area and surrounding districts.",
    ],
    category: "Business",
    publishedAt: "2026-06-22",
    readingTime: "4 min",
    coverImage: propertyImages.livingEntertainment.src,
    coverAlt: propertyImages.livingEntertainment.alt,
  },
  {
    id: "blog-5",
    slug: "places-to-visit-near-centaurus",
    title: "Places to Visit Near Centaurus Islamabad",
    excerpt:
      "Landmark views, hills, and city experiences that frame a stay at The Centaurus.",
    content: [
      "From elevated apartments, guests may enjoy views toward the Margalla Hills and, in some orientations, the illuminated presence of Faisal Mosque at night.",
      "Within the complex, Centaurus Mall provides shopping and dining without leaving the building’s orbit.",
      "Use your stay as a calm residential base, then explore Islamabad’s green landscapes, cultural landmarks, and commercial districts at your own pace.",
    ],
    category: "Guides",
    publishedAt: "2026-06-05",
    readingTime: "5 min",
    coverImage: propertyImages.viewSunset.src,
    coverAlt: propertyImages.viewSunset.alt,
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getFeaturedPost(): BlogPost | undefined {
  return blogPosts.find((post) => post.featured) ?? blogPosts[0];
}

export function getBlogCategories(): string[] {
  return Array.from(new Set(blogPosts.map((post) => post.category)));
}
