export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  featuredOnHome: boolean;
}

export const servicesData: ServiceItem[] = [
  {
    id: "candid-photography",
    title: "Candid Photography",
    subtitle: "Unscripted Emotion & Fleeting Glances",
    description:
      "Natural, unobtrusive storytelling that captures raw laughter, emotional tears, stolen glances, and spontaneous celebration moments with true-to-life skin tones.",
    highlights: [
      "Natural skin tones & editorial colour grading",
      "Unposed storytelling from getting ready to reception",
      "Artistic framing of family reactions & rituals",
    ],
    image: "/images/portfolio/mor-3.webp",
    imageAlt: "Intimate lakeside couple candid portrait by Photo Fun Studios",
    width: 1200,
    height: 1800,
    featuredOnHome: true,
  },
  {
    id: "traditional-wedding-photography",
    title: "Traditional Wedding Photography",
    subtitle: "Sacred Rituals & Timeless Family Heritage",
    description:
      "Respectful, thorough coverage of every ceremony—from Pellikuthuru and Haldi to the sacred Muhurtham and family portraits—preserving every blessing and detail.",
    highlights: [
      "Complete ritual & ceremony documentation",
      "Crisp lighting for mandap, silk sarees & jewellery",
      "Dedicated family & guest portrait coverage",
    ],
    image: "/images/portfolio/t-8.webp",
    imageAlt: "Traditional ethnic couple portrait framed against heritage stone temple tower",
    width: 1200,
    height: 1800,
    featuredOnHome: true,
  },
  {
    id: "pre-wedding-photography",
    title: "Pre-Wedding Photography",
    subtitle: "Cinematic Locations & Editorial Styling",
    description:
      "Bespoke outdoor and heritage pre-wedding shoots across dramatic cliffs, lakeside sunsets, temple architecture, and grand interiors tailored to your chemistry.",
    highlights: [
      "Concept & location curation across Telangana",
      "Guided natural posing for effortless elegance",
      "High-resolution fine-art frames & album spreads",
    ],
    image: "/images/portfolio/mon-2.webp",
    imageAlt: "Wide dramatic cliffside crimson gown pre-wedding portrait by Photo Fun Studios",
    width: 1800,
    height: 1200,
    featuredOnHome: true,
  },
  {
    id: "cinematic-wedding-films-highlights",
    title: "Cinematic Wedding Films & Highlights",
    subtitle: "Multi-Camera Storytelling & Expressive Edits",
    description:
      "Film-inspired wedding highlights and full-length cinematography woven with authentic vows, ambient ceremony sound, soulful music, and cinematic colour grading.",
    highlights: [
      "Multi-camera ritual, reception & teaser coverage",
      "Stabilised gimbal motion & cinematic colour grading",
      "Shareable vertical reels & 4K master deliverables",
    ],
    image: "/images/portfolio/mor-7.webp",
    imageAlt: "Twilight lakeside couple reflection captured for cinematic wedding storytelling",
    width: 1800,
    height: 1200,
    featuredOnHome: true,
  },
  {
    id: "half-saree-pellikuthuru-milestones",
    title: "Half-Saree, Pellikuthuru & Milestone Events",
    subtitle: "Family Celebrations, Portraits & Milestones",
    description:
      "Vibrant, heartfelt photography for Half-Saree ceremonies, Pellikuthuru & Haldi rituals, engagement portraits, maternity sessions, and children's milestone celebrations.",
    highlights: [
      "Half-Saree, Pellikuthuru & Haldi ceremony coverage",
      "Maternity, Baby & Kids Pre-Birthday shoots",
      "Editorial couple & family portrait sessions",
    ],
    image: "/images/portfolio/t-7.webp",
    imageAlt: "Warm seated traditional celebration portrait by Photo Fun Studios",
    width: 1200,
    height: 1800,
    featuredOnHome: true,
  },
];
