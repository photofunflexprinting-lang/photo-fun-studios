import type { Metadata } from "next";
import Link from "next/link";
import { CalendarHeart } from "lucide-react";
import { portfolioPhotos } from "@/data/portfolio";
import { PortfolioGallery } from "@/components/PortfolioGallery";

export const metadata: Metadata = {
  title: "Photography Portfolio",
  description:
    "Browse curated Pre-Wedding, Candid Moments, Couple Portraits, and Traditional & Heritage photography galleries by Photo Fun Studios.",
};

export default function PortfolioPage() {
  return (
    <div className="pt-20">
      <section className="bg-[#0E0D0C] text-[#F7F3EC] py-20 lg:py-24 border-b border-[#C8A46B]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 text-center">
          <p className="text-xs tracking-[0.28em] uppercase text-[#C8A46B]">
            Portfolio Gallery
          </p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-medium">
            Stories Told Through Light &amp; Emotion
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#B8AFA2] leading-relaxed">
            Explore our original photography series across canyon cliffs,
            sunlit lakesides, and historic stone sanctuaries. Click any frame to
            view in full screen.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <PortfolioGallery photos={portfolioPhotos} />
        </div>
      </section>

      <section className="py-16 bg-[#F2ECE1] border-t border-[#1C1917]/10 text-center">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917]">
            Envisioning a Shoot Like This?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#575049]">
            Share your wedding or pre-wedding dates and we&apos;ll help plan the
            ideal locations, timing, and visual direction.
          </p>
          <Link
            href="/contact/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#FAF7F2] hover:bg-[#9A7642] transition-colors"
          >
            <CalendarHeart className="h-4 w-4" />
            <span>Book Your Date</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
