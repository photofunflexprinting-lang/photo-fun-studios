export interface FilmItem {
  id: string;
  title: string;
  category: "Wedding Highlight" | "Pre-Wedding Film" | "Milestone Film";
  coupleOrSubject: string;
  location: string;
  youtubeId: string;
  youtubeUrl: string;
  description: string;
  customThumbnail?: string;
  featured?: boolean;
}

/**
 * Add new wedding highlights or pre-wedding films by appending items below.
 * Provide the YouTube video ID (e.g. "SqQeqmVttxI") and full URL.
 */
export const filmsData: FilmItem[] = [
  {
    id: "viha-pre-birthday",
    title: "Viha Pre-Birthday Film",
    category: "Milestone Film",
    coupleOrSubject: "Viha",
    location: "Telangana",
    youtubeId: "SqQeqmVttxI",
    youtubeUrl: "https://youtu.be/SqQeqmVttxI?si=ezLqgU3MVXbc1jKW",
    description:
      "A warm, joyful cinematic milestone film capturing playful childhood moments with natural lighting and gentle storytelling.",
    featured: true,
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
