import type { Metadata } from "next";
import Link from "next/link";
import { Instagram, ArrowUpRight, CalendarHeart } from "lucide-react";
import { filmsData, reelHighlights } from "@/data/films";
import { siteConfig } from "@/config/site";
import { FilmPlayerCard } from "@/components/FilmPlayerCard";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Cinematic Wedding Films",
  description:
    "Watch cinematic films, wedding storytelling highlights, and Instagram reels crafted by Asif at Photo Fun Studios.",
};

export default function FilmsPage() {
  return (
    <div className="pt-20 bg-[#0E0D0C] text-[#F7F3EC]">
      {/* Hero */}
      <section className="py-20 lg:py-24 border-b border-[#C8A46B]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 text-center">
          <p className="text-xs tracking-[0.28em] uppercase text-[#C8A46B]">
            Cinematic Films &amp; Motion
          </p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-medium">
            Memories That Move &amp; Breathe
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#B8AFA2] leading-relaxed">
            Expressive wedding highlights, pre-wedding visual stories, and
            family milestone films crafted with soulful pacing and cinematic
            colour.
          </p>
        </div>
      </section>

      {/* Featured Films */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {filmsData[0] && (
            <div className="lg:col-span-7">
              <FilmPlayerCard film={filmsData[0]} large />
            </div>
          )}
          {filmsData[1] && (
            <div className="lg:col-span-5">
              <FilmPlayerCard film={filmsData[1]} />
            </div>
          )}
        </div>
      </section>

      {/* Instagram Reels Cinematography Showcase */}
      <section className="py-16 lg:py-24 bg-[#181512] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Short-Form Wedding Reels"
            title="Wedding & Pre-Wedding Highlights on Instagram"
            subtitle="Explore our latest wedding teasers, Pellikuthuru moments, and Haldi celebration reels directly on @photo_fun_studios."
            theme="dark"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {reelHighlights.map((reel) => (
              <a
                key={reel.id}
                href={reel.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl bg-[#0E0D0C] border border-white/10 hover:border-[#C8A46B]/50 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={reel.coverImage}
                    alt={reel.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[10px] tracking-[0.24em] uppercase text-[#C8A46B]">
                    {reel.category} &bull; {reel.location}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#F7F3EC] group-hover:text-[#DFBE87] transition-colors">
                    {reel.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#B8AFA2] group-hover:text-white">
                    <Instagram className="h-3.5 w-3.5 text-[#C8A46B]" />
                    <span>Watch on Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C8A46B] px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-[#0E0D0C] hover:bg-[#DFBE87] transition-colors"
            >
              <CalendarHeart className="h-4 w-4" />
              <span>Book Wedding Cinematography</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
