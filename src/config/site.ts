export const siteConfig = {
  brandName: "Photo Fun Studios",
  shortName: "PFS",
  founderName: "Asif",
  experienceYears: "14+",
  tagline: "We Don't Just Click Pictures, We Create Memories of Love.",
  subTagline: "Candid, Cinematic & Wedding Photography",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://photofunstudios.com",
  description:
    "Photo Fun Studios by Asif — 14+ years of luxury candid photography, traditional wedding photography, pre-wedding shoots, couple portraits, and cinematic wedding films across Medak, Sangareddy, and Hyderabad, Telangana.",

  contact: {
    phoneDisplay: "+91 85019 88249",
    phoneHref: "tel:+918501988249",
    whatsappNumber: "918501988249",
    whatsappDefaultMessage:
      "Hello Photo Fun Studios, I am interested in your photography services. I would like to know more about your packages and availability.",
    email: "pfdigitals@gmail.com",
    emailHref: "mailto:pfdigitals@gmail.com",
  },

  location: {
    city: "Medak",
    district: "Medak",
    state: "Telangana",
    country: "India",
    displayLine: "Medak, Telangana",
    coverageHeadline: "Serving Medak, Sangareddy & All Areas of Hyderabad",
    serviceAreas: [
      "Medak",
      "Sangareddy",
      "Hyderabad (All Areas)",
      "Telangana & Destination Weddings",
    ],
  },

  about: {
    headline: "14+ Years of Preserving Genuine Emotions & Timeless Love Stories",
    intro:
      "I am Asif, a professional wedding photographer and the founder of Photo Fun Studios, based in Medak, Telangana. With over 14 years of experience behind the lens, I specialize in candid photography, traditional weddings, pre-wedding shoots, portraits, and cinematic wedding films.",
    philosophy:
      "My photography combines creative storytelling, natural skin tones, elegant compositions, and cinematic aesthetics to capture genuine emotions and timeless moments.",
    vision:
      "With a keen eye for detail and a passion for visual storytelling, I strive to deliver a personalised, premium photography experience that reflects every couple's unique love story.",
  },

  social: {
    instagram:
      "https://www.instagram.com/photo_fun_studios?evlk=YXhmeXZ5MTdvdW5i&utm_source=qr",
    instagramHandle: "@photo_fun_studios",
    threads: "https://www.threads.com/@photo_fun_studios",
    // Add your official YouTube channel and Facebook page URLs here when ready
    youtube: "",
    facebook: "",
  },

  // Optional Web3Forms access key for direct email delivery to pfdigitals@gmail.com.
  // When empty, the booking form validates all fields and routes directly to WhatsApp + Email composer.
  forms: {
    web3formsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Services", href: "/services/" },
    { label: "Portfolio", href: "/portfolio/" },
    { label: "Cinematic Films", href: "/films/" },
    { label: "Contact", href: "/contact/" },
  ],
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage || siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
