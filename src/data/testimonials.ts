export interface TestimonialItem {
  id: string;
  coupleName: string;
  location: string;
  eventType: string;
  quote: string;
  isPlaceholder?: boolean;
}

/**
 * Couple review cards — replace these sample placeholders with verified
 * Google Reviews or direct couple feedback whenever ready.
 */
export const testimonialsPublished = true;

export const testimonialsData: TestimonialItem[] = [
  {
    id: "review-medak",
    coupleName: "Bride & Groom — Wedding",
    location: "Medak, Telangana",
    eventType: "Traditional & Candid Wedding",
    quote:
      "Asif and his team captured every ritual and candid family emotion with patience and natural skin tones. Looking through our album brings back the whole wedding day.",
    isPlaceholder: true,
  },
  {
    id: "review-sangareddy",
    coupleName: "Couple — Pre-Wedding & Muhurtham",
    location: "Sangareddy, Telangana",
    eventType: "Pre-Wedding & Wedding Film",
    quote:
      "From guiding us naturally during our outdoor pre-wedding shoot to delivering a soulful wedding teaser, the entire experience felt calm, personal, and memorable.",
    isPlaceholder: true,
  },
  {
    id: "review-hyderabad",
    coupleName: "Family — Wedding & Reception",
    location: "Hyderabad, Telangana",
    eventType: "Full Wedding Coverage",
    quote:
      "Punctual, respectful during sacred ceremonies, and creative with lighting—Photo Fun Studios delivered timeless portraits that our entire family treasures.",
    isPlaceholder: true,
  },
];
