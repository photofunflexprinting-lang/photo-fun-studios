import type { Metadata } from "next";
import Link from "next/link";
import { CalendarHeart, Heart, Camera, Sparkles, MapPin } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Asif & Photo Fun Studios",
  description:
    "Meet Asif, founder of Photo Fun Studios in Medak, Telangana — 14+ years of capturing candid weddings, traditional ceremonies, pre-weddings, and cinematic films.",
};

export default function AboutPage() {
  const pillars = [
    {
      icon: Heart,
      title: "Genuine Emotions First",
      text: "Weddings are built on fleeting feelings—a parent's blessing, an unguarded laugh, a quiet breath before the vows. We prioritize real moments over stiff posing.",
    },
    {
      icon: Camera,
      title: "Natural Skin Tones & Craft",
      text: "True-to-life skin tones, balanced daylight and evening lighting, and timeless compositions designed so your photographs still feel classic thirty years from now.",
    },
    {
      icon: Sparkles,
      title: "Personalized Experience",
      text: "Every couple carries a unique story. From pre-wedding location scouting to multi-day wedding coverage, Asif works closely with you so you feel relaxed in front of the lens.",
    },
  ];

  return (
    <div className="pt-20">
      {/* Page Hero */}
      <section className="bg-[#0E0D0C] text-[#F7F3EC] py-20 lg:py-28 border-b border-[#C8A46B]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.28em] uppercase text-[#C8A46B]">
              About Photo Fun Studios
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-medium leading-[1.08]">
              {siteConfig.about.headline}
            </h1>
            <p className="mt-6 font-serif italic text-2xl sm:text-3xl text-[#DFBE87]">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-24 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(28,25,23,0.12)]">
                <img
                  src="/images/portfolio/mon-5.webp"
                  alt="Couple portrait above river canyon by Photo Fun Studios"
                  width={1800}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#9A7642]">
                Photographer Introduction
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917] leading-snug">
                Hello, I&apos;m {siteConfig.founderName}
              </h2>
              <p className="text-base text-[#443D37] leading-relaxed">
                {siteConfig.about.intro}
              </p>
              <p className="text-base text-[#575049] leading-relaxed">
                {siteConfig.about.philosophy}
              </p>
              <p className="text-base text-[#575049] leading-relaxed">
                {siteConfig.about.vision}
              </p>

              <div className="rounded-xl bg-[#F2ECE1] p-5 border border-[#1C1917]/10 flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-[#9A7642] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm text-[#1C1917]">
                    Rooted in {siteConfig.location.displayLine}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#575049]">
                    Serving weddings and milestone celebrations across{" "}
                    {siteConfig.location.serviceAreas.join(", ")}.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Philosophy Pillars */}
      <section className="py-20 lg:py-24 bg-[#F2ECE1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Photography Philosophy"
            title="How We Approach Every Wedding"
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 0.08}>
                  <div className="h-full rounded-2xl bg-white p-8 border border-[#1C1917]/10 shadow-sm">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1C1917] text-[#C8A46B]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-serif text-2xl text-[#1C1917]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#575049] leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0E0D0C] text-[#F7F3EC] text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-5xl">
            Ready to Plan Your Shoot?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#B8AFA2]">
            Let&apos;s talk through your wedding timeline, pre-wedding ideas, and
            how Photo Fun Studios can document your celebration.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-full bg-[#C8A46B] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#0E0D0C] hover:bg-[#DFBE87] transition-colors"
            >
              <CalendarHeart className="h-4 w-4" />
              <span>Book Your Date</span>
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#F7F3EC] hover:border-[#C8A46B] transition-colors"
            >
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
