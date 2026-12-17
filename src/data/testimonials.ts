export interface TestimonialItem {
  id: string;
  coupleName: string;
  location: string;
  eventType: string;
  quote: string;
}

/**
 * AUTHENTICITY POLICY:
 * Only genuine client testimonials provided by Asif belong here.
 * Set `testimonialsPublished` to true once real reviews are added below.
 */
export const testimonialsPublished = false;

export const testimonialsData: TestimonialItem[] = [];
