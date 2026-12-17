import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} | Wedding Photography & Cinematography by ${siteConfig.founderName}`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.description,
  keywords: [
    "Photo Fun Studios",
    "Asif Photography",
    "Wedding Photographer Medak",
    "Candid Wedding Photographer Hyderabad",
    "Sangareddy Wedding Photography",
    "Pre-Wedding Photography Telangana",
    "Cinematic Wedding Films Hyderabad",
    "Telugu Wedding Photography",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/portfolio/mon-3.webp",
        width: 1800,
        height: 1200,
        alt: "Photo Fun Studios — Pre-Wedding & Wedding Photography by Asif",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} | Wedding Photography by ${siteConfig.founderName}`,
    description: siteConfig.description,
    images: ["/images/portfolio/mon-3.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["PhotographyBusiness", "LocalBusiness"],
    name: siteConfig.brandName,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    image: `${siteConfig.siteUrl.replace(/\/$/, "")}/images/portfolio/mon-3.webp`,
    telephone: "+91 85019 88249",
    email: siteConfig.contact.email,
    founder: {
      "@type": "Person",
      name: siteConfig.founderName,
      jobTitle: "Founder & Lead Wedding Photographer",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.state,
      addressCountry: "IN",
    },
    areaServed: ["Medak", "Sangareddy", "Hyderabad", "Telangana"],
    sameAs: [siteConfig.social.instagram, siteConfig.social.threads],
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C8A46B]/30">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ScrollProgressBar />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
