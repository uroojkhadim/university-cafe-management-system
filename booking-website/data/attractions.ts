export interface Attraction {
  id: string;
  name: string;
  description: string;
  /** Distance left null until business provides verified figures */
  distance?: string | null;
  category: "landmark" | "shopping" | "nature" | "transport" | "dining";
}

/**
 * Nearby points of interest relevant to Centaurus Islamabad.
 * Distances intentionally omitted until verified.
 */
export const attractions: Attraction[] = [
  {
    id: "centaurus-mall",
    name: "Centaurus Mall",
    description:
      "Shopping, dining, and entertainment within the same Centaurus complex.",
    distance: null,
    category: "shopping",
  },
  {
    id: "faisal-mosque",
    name: "Faisal Mosque",
    description:
      "Islamabad’s iconic mosque — visible from elevated views in certain orientations.",
    distance: null,
    category: "landmark",
  },
  {
    id: "margalla-hills",
    name: "Margalla Hills",
    description:
      "The city’s defining green backdrop, seen from high-rise windows at sunset.",
    distance: null,
    category: "nature",
  },
  {
    id: "metro-access",
    name: "Metro & Road Access",
    description:
      "Central connectivity with major roads and metro infrastructure visible from the tower’s vantage point.",
    distance: null,
    category: "transport",
  },
  {
    id: "blue-area",
    name: "Blue Area & Business District",
    description:
      "Islamabad’s commercial corridor, convenient for business travelers staying at Centaurus.",
    distance: null,
    category: "dining",
  },
];
