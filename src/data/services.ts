export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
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
      "Natural skin tones & editorial color grading",
      "Unposed storytelling from getting ready to reception",
      "Artistic framing of family reactions & rituals",
    ],
    image: "/images/portfolio/mor-3.webp",
    imageAlt: "Intimate lakeside couple candid portrait by Photo Fun Studios",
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
    image: "/images/portfolio/t-9.webp",
    imageAlt: "Couple holding hands before a heritage stone temple gopuram at sunset",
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
    image: "/images/portfolio/mon-3.webp",
    imageAlt: "Dramatic cliffside red gown pre-wedding portrait by Photo Fun Studios",
    featuredOnHome: true,
  },
  {
    id: "cinematic-wedding-films",
    title: "Cinematic Wedding Films",
    subtitle: "Emotional Highlight Reels & Storytelling",
    description:
      "Film-inspired wedding highlights woven with authentic vows, ambient ceremony sound, soulful music, and expressive pacing you will re-watch for decades.",
    highlights: [
      "Story-driven wedding highlight films & teasers",
      "Cinematic color grading & balanced audio",
      "Shareable vertical reels & 4K master deliverables",
    ],
    image: "/images/portfolio/t-6.webp",
    imageAlt: "Heritage temple couple embrace for cinematic wedding storytelling",
    featuredOnHome: true,
  },
  {
    id: "wedding-cinematography",
    title: "Wedding Cinematography",
    subtitle: "Multi-Camera Coverage & Grand Visuals",
    description:
      "Full-scale wedding cinematography combining stabilized motion, dramatic architectural framing, and multi-angle ceremony capture across Hyderabad, Sangareddy, and Medak.",
    highlights: [
      "Multi-camera ritual & reception coverage",
      "Stabilized gimbal movement & dramatic lighting",
      "Full-length feature edits plus highlight cuts",
    ],
    image: "/images/portfolio/mor-8.webp",
    imageAlt: "Joyful sunset lakeside piggyback moment captured by Photo Fun Studios",
    featuredOnHome: true,
  },
  {
    id: "portraits-and-ceremonies",
    title: "Portraits & Family Milestones",
    subtitle: "Couple Portraits, Ceremonies & Family Milestones",
    description:
      "Beyond weddings, Photo Fun Studios captures Half-Saree ceremonies, Haldi celebrations, editorial couple portraits, maternity sessions, and children's milestone shoots.",
    highlights: [
      "Half-Saree, Engagement & Haldi celebrations",
      "Maternity, Baby & Kids Pre-Birthday shoots",
      "Editorial & model portrait sessions",
    ],
    image: "/images/portfolio/t-8.webp",
    imageAlt: "Traditional ethnic couple portrait framed against stone temple tower",
    featuredOnHome: false,
  },
];
