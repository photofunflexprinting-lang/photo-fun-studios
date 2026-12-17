export interface FilmItem {
  id: string;
  title: string;
  category: "Wedding Highlight" | "Pre-Wedding Film" | "Milestone Film";
  location: string;
  youtubeId?: string;
  youtubeUrl?: string;
  instagramUrl?: string;
  description: string;
  customThumbnail: string;
  featured?: boolean;
}

/**
 * Add new wedding highlights or pre-wedding films by appending items below.
 * Provide `youtubeId` (e.g. "SqQeqmVttxI") and `youtubeUrl` to enable instant
 * YouTube playback inside the Cinema Video Modal.
 */
export const filmsData: FilmItem[] = [
  {
    id: "featured-wedding-highlight",
    title: "Featured Wedding Highlight / Teaser",
    category: "Wedding Highlight",
    location: "Medak & Hyderabad, Telangana",
    instagramUrl:
      "https://www.instagram.com/photo_fun_studios?evlk=YXhmeXZ5MTdvdW5i&utm_source=qr",
    description:
      "Intimate vows, joyful rituals, and soulful motion graded with warm cinema-grade colour across Telugu weddings and grand receptions.",
    customThumbnail: "/images/portfolio/t-6.webp",
    featured: true,
  },
  {
    id: "viha-pre-birthday",
    title: "Viha Pre-Birthday Film",
    category: "Milestone Film",
    location: "Telangana",
    youtubeId: "SqQeqmVttxI",
    youtubeUrl: "https://youtu.be/SqQeqmVttxI?si=ezLqgU3MVXbc1jKW",
    description:
      "A warm, joyful cinematic milestone film capturing playful childhood moments with natural lighting and gentle storytelling.",
    customThumbnail: "https://i.ytimg.com/vi/SqQeqmVttxI/hqdefault.jpg",
    featured: false,
  },
];

export interface InstagramReelHighlight {
  id: string;
  title: string;
  category: string;
  location: string;
  coverImage: string;
  instagramUrl: string;
}

export const reelHighlights: InstagramReelHighlight[] = [
  {
    id: "reel-wedding-highlights",
    title: "Wedding & Pellikuthuru Highlights",
    category: "Wedding Cinematography",
    location: "Medak & Sangareddy",
    coverImage: "/images/portfolio/t-9.webp",
    instagramUrl:
      "https://www.instagram.com/photo_fun_studios?evlk=YXhmeXZ5MTdvdW5i&utm_source=qr",
  },
  {
    id: "reel-prewedding-motion",
    title: "Pre-Wedding Cinematic Stories",
    category: "Pre-Wedding Film",
    location: "Telangana",
    coverImage: "/images/portfolio/mon-2.webp",
    instagramUrl:
      "https://www.instagram.com/photo_fun_studios?evlk=YXhmeXZ5MTdvdW5i&utm_source=qr",
  },
  {
    id: "reel-lakeside-candid",
    title: "Golden Hour Couple Films",
    category: "Candid Cinematography",
    location: "Hyderabad & Medak",
    coverImage: "/images/portfolio/mor-4.webp",
    instagramUrl:
      "https://www.instagram.com/photo_fun_studios?evlk=YXhmeXZ5MTdvdW5i&utm_source=qr",
  },
];
