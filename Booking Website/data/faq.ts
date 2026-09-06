export interface FAQItem {
  id: string;
  question: string;
  /** Null means answer pending business confirmation */
  answer: string | null;
  category: FAQCategory;
}

export type FAQCategory =
  | "booking"
  | "check-in"
  | "apartments"
  | "payment"
  | "cancellation"
  | "amenities"
  | "parking"
  | "wifi";

export const faqCategories: { id: FAQCategory; label: string }[] = [
  { id: "booking", label: "Booking" },
  { id: "check-in", label: "Check-in / Check-out" },
  { id: "apartments", label: "Apartments" },
  { id: "payment", label: "Payment" },
  { id: "cancellation", label: "Cancellation" },
  { id: "amenities", label: "Amenities" },
  { id: "parking", label: "Parking" },
  { id: "wifi", label: "Wi-Fi" },
];

export const faqs: FAQItem[] = [
  {
    id: "faq-how-to-book",
    category: "booking",
    question: "How do I request a stay?",
    answer:
      "Use Check Availability or the booking request form to share your dates and preferred apartment. You can also message us on WhatsApp. A team member will confirm availability and next steps — submitting a request does not confirm a reservation.",
  },
  {
    id: "faq-availability",
    category: "booking",
    question: "How is availability confirmed?",
    answer:
      "Availability is confirmed directly by the property after reviewing your dates, guest count, and apartment preference.",
  },
  {
    id: "faq-check-in-time",
    category: "check-in",
    question: "What are the check-in and check-out times?",
    answer: null,
  },
  {
    id: "faq-early-checkin",
    category: "check-in",
    question: "Is early check-in or late check-out possible?",
    answer: null,
  },
  {
    id: "faq-apartment-types",
    category: "apartments",
    question: "What kind of apartments are offered?",
    answer:
      "We offer furnished apartments at The Centaurus in Islamabad, with living areas, dining space, bedrooms, and elevated city views as shown in our gallery.",
  },
  {
    id: "faq-furnished",
    category: "apartments",
    question: "Are the apartments fully furnished?",
    answer:
      "Yes. Residences are presented as furnished stays with living, dining, and bedroom furnishings ready for guests.",
  },
  {
    id: "faq-payment-methods",
    category: "payment",
    question: "What payment methods are accepted?",
    answer: null,
  },
  {
    id: "faq-deposit",
    category: "payment",
    question: "Is a deposit required to secure a booking?",
    answer: null,
  },
  {
    id: "faq-cancellation-policy",
    category: "cancellation",
    question: "What is the cancellation policy?",
    answer: null,
  },
  {
    id: "faq-amenities-included",
    category: "amenities",
    question: "What amenities are included?",
    answer:
      "Based on the property interiors, guests can expect furnished living spaces, smart TV entertainment, dining areas, air conditioning, ambient lighting, bathroom facilities including a bathtub, and elevated city views. Additional amenities will be confirmed with your booking.",
  },
  {
    id: "faq-parking",
    category: "parking",
    question: "Is parking available?",
    answer: null,
  },
  {
    id: "faq-wifi",
    category: "wifi",
    question: "Is Wi-Fi available?",
    answer: null,
  },
];

export function getFaqsByCategory(category: FAQCategory): FAQItem[] {
  return faqs.filter((faq) => faq.category === category);
}

export function getFaqPreview(limit = 4): FAQItem[] {
  return faqs.filter((faq) => faq.answer !== null).slice(0, limit);
}
