import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarHeart,
  Camera,
  Film,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Sparkles,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { portfolioPhotos } from "@/data/portfolio";
import { servicesData } from "@/data/services";
import { filmsData } from "@/data/films";
import { testimonialsData, testimonialsPublished } from "@/data/testimonials";
import { HomeHero } from "@/components/HomeHero";
import { HomeFeaturedGallery } from "@/components/HomeFeaturedGallery";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { FilmPlayerCard } from "@/components/FilmPlayerCard";
import { QuickAvailabilityBar } from "@/components/QuickAvailabilityBar";

export default function HomePage() {
  const featuredPhotos = portfolioPhotos.filter((p) => p.featuredOnHome).slice(0, 8);
  const homeServices = servicesData.filter((s) => s.featuredOnHome);

  // Distinct image slots so Instagram preview tiles never repeat Featured Stories
  const instagramPreview = ["mon-2", "mon-4", "mor-4", "mor-7", "t-2", "t-3"]
    .map((id) => portfolioPhotos.find((p) => p.id === id))
    .filter(Boolean);

  const primaryFilm = filmsData[0];
  const secondaryFilm = filmsData[1];

  return (
    <>
      <HomeHero />

      {/* Studio Trust & Philosophy Strip */}
      <section className="bg-[#F2ECE1] border-y border-[#1C1917]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <Reveal className="flex flex-col md:flex-row items-center md:items-start gap-3.5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1917] text-[#C8A46B] shrink-0">
                <Camera className="h-4 w-4" />
              </span>
              <div>
                <p className="font-serif text-xl text-[#1C1917]">
                  {siteConfig.experienceYears} Years of Experience
                </p>
                <p className="text-xs sm:text-sm text-[#575049]">
                  Seasoned wedding &amp; candid storytelling led personally by Asif.
                </p>
              </div>
            </Reveal>

            <Reveal
              delay={0.08}
              className="flex flex-col md:flex-row items-center md:items-start gap-3.5"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1917] text-[#C8A46B] shrink-0">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="font-serif text-xl text-[#1C1917]">
                  Natural Skin Tones &amp; Emotion
                </p>
                <p className="text-xs sm:text-sm text-[#575049]">
                  Timeless compositions and refined colour without artificial filters.
                </p>
              </div>
            </Reveal>

            <Reveal
              delay={0.16}
              className="flex flex-col md:flex-row items-center md:items-start gap-3.5"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1917] text-[#C8A46B] shrink-0">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="font-serif text-xl text-[#1C1917]">
                  Medak, Sangareddy &amp; Hyderabad
                </p>
                <p className="text-xs sm:text-sm text-[#575049]">
                  Available across all areas of Hyderabad and destination weddings.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured Photography Portfolio (with interactive Lightbox) */}
      <section id="featured-work" className="py-20 lg:py-28 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Featured Stories"
              title="Frames Crafted With Emotion & Light"
              subtitle="Every glance, windswept veil, and quiet smile preserved with editorial clarity and heartfelt warmth."
            />
          </Reveal>

          <div className="mt-12 sm:mt-16">
            <HomeFeaturedGallery photos={featuredPhotos} />
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/portfolio/"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#1C1917] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#FAF7F2] hover:bg-[#9A7642] transition-colors"
            >
              <span>Explore Full Portfolio ({portfolioPhotos.length} Frames)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Photography & Cinematography Services */}
      <section className="py-20 lg:py-28 bg-[#0E0D0C] text-[#F7F3EC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Our Craft"
              title="Photography & Cinematography Services"
              subtitle="Comprehensive coverage tailored to Indian weddings, intimate pre-weddings, and heartfelt family celebrations."
              theme="dark"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.06}>
                <article className="group flex flex-col h-full overflow-hidden rounded-2xl bg-[#181512] border border-white/10 hover:border-[#C8A46B]/45 transition-colors">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0E0D0C]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width={service.width}
                      height={service.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#181512] via-transparent to-transparent opacity-80" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[10px] tracking-[0.24em] uppercase text-[#C8A46B]">
                        {service.subtitle}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl text-[#F7F3EC]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#B8AFA2] leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                      <Link
                        href={`/contact/?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#C8A46B] hover:text-[#DFBE87] transition-colors"
                      >
                        <span>Enquire Now</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={`/services/#${service.id}`}
                        className="text-[11px] tracking-[0.14em] uppercase text-[#B8AFA2] hover:text-white transition-colors"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}

            {/* All Services Card */}
            <Reveal delay={0.3}>
              <div className="flex flex-col justify-between h-full rounded-2xl border border-[#C8A46B]/30 bg-gradient-to-br from-[#1D1915] to-[#12100E] p-8">
                <div>
                  <p className="text-[11px] tracking-[0.26em] uppercase text-[#C8A46B]">
                    Custom Packages
                  </p>
                  <h3 className="mt-3 font-serif text-3xl text-[#F7F3EC] leading-snug">
                    Tailored Coverage for Every Ceremony
                  </h3>
                  <p className="mt-3 text-sm text-[#B8AFA2] leading-relaxed">
                    From Pellikuthuru, Haldi, and Half-Saree ceremonies to multi-day
                    grand weddings, we craft customised packages suited to your
                    schedule and vision.
                  </p>
                </div>
                <div className="mt-8 space-y-3">
                  <Link
                    href="/services/"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C8A46B] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#0E0D0C] hover:bg-[#DFBE87] transition-colors"
                  >
                    <span>Explore All Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#F7F3EC] hover:border-[#C8A46B] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    <span>Request Package Quote</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Meet the Founder Section (Dedicated Founder Portrait Slot) */}
      <section className="py-20 lg:py-28 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(28,25,23,0.12)] bg-[#0E0D0C]">
                  <img
                    src="/images/founder-asif-portrait.jpg"
                    alt="Asif — Founder and Lead Photographer at Photo Fun Studios"
                    width={1200}
                    height={1400}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 rounded-xl bg-[#0E0D0C] text-[#F7F3EC] px-6 py-4 border border-[#C8A46B]/30 shadow-xl">
                  <p className="font-serif text-3xl text-[#C8A46B]">
                    {siteConfig.experienceYears} Years
                  </p>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#B8AFA2]">
                    Wedding Storytelling
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#9A7642]">
                Meet the Founder
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1917] leading-[1.12]">
                Asif &mdash; Storyteller Behind Photo Fun Studios
              </h2>
              <p className="text-base text-[#443D37] leading-relaxed">
                {siteConfig.about.intro}
              </p>
              <p className="text-base text-[#575049] leading-relaxed">
                {siteConfig.about.philosophy} {siteConfig.about.vision}
              </p>
              <blockquote className="border-l-2 border-[#C8A46B] pl-5 py-1 font-serif italic text-xl text-[#1C1917]">
                &ldquo;{siteConfig.tagline}&rdquo;
              </blockquote>
              <div className="pt-2 flex flex-wrap gap-3.5">
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#FAF7F2] hover:bg-[#9A7642] transition-colors"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1C1917]/20 px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#1C1917] hover:border-[#9A7642] transition-colors"
                >
                  <span>Connect With Asif</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Selected Wedding & Cinematic Films */}
      <section className="py-20 lg:py-28 bg-[#181512] text-[#F7F3EC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Motion & Cinema"
                title="Selected Films & Visual Stories"
                subtitle="Thoughtfully edited highlights featuring natural sound, authentic joy, and cinema-grade colour."
                align="left"
                theme="dark"
              />
              <Link
                href="/films/"
                className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full border border-[#C8A46B]/50 px-6 py-3 text-xs tracking-[0.18em] uppercase text-[#C8A46B] hover:bg-[#C8A46B] hover:text-[#0E0D0C] transition-colors"
              >
                <Film className="h-4 w-4" />
                <span>Visit Films Theater</span>
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {primaryFilm && (
              <Reveal className="lg:col-span-7">
                <FilmPlayerCard film={primaryFilm} large />
              </Reveal>
            )}
            {secondaryFilm && (
              <Reveal delay={0.1} className="lg:col-span-5">
                <FilmPlayerCard film={secondaryFilm} />
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Kind Words from Couples */}
      {testimonialsPublished && testimonialsData.length > 0 && (
        <section className="py-20 lg:py-24 bg-[#F2ECE1]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <Reveal>
              <SectionHeading
                eyebrow="Couple Reviews"
                title="Kind Words from Couples"
                subtitle="Words from celebrations across Medak, Sangareddy, and Hyderabad."
              />
            </Reveal>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonialsData.map((t, idx) => (
                <Reveal key={t.id} delay={idx * 0.08}>
                  <blockquote className="flex flex-col justify-between h-full rounded-2xl bg-white p-7 shadow-[0_12px_36px_rgba(28,25,23,0.06)] border border-[#1C1917]/10">
                    <div>
                      <Quote className="h-6 w-6 text-[#C8A46B]" />
                      <p className="mt-4 font-serif italic text-xl text-[#1C1917] leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="mt-6 pt-4 border-t border-[#1C1917]/10">
                      <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7642]">
                        {t.coupleName}
                      </p>
                      <p className="mt-1 text-xs text-[#575049]">
                        {t.location} &bull; {t.eventType}
                      </p>
                      {t.isPlaceholder && (
                        <p className="mt-1.5 text-[10px] tracking-[0.12em] uppercase text-[#8A8075]">
                          Sample placeholder &mdash; replace with Google Review
                        </p>
                      )}
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Instagram Gallery Showcase (6 Distinct Frames) */}
      <section className="py-20 lg:py-24 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-[#9A7642]">
                On Instagram
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#1C1917]">
                Follow {siteConfig.social.instagramHandle}
              </h2>
            </div>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#1C1917]/20 px-6 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#1C1917] hover:border-[#9A7642] hover:text-[#9A7642] transition-colors"
            >
              <Instagram className="h-4 w-4" />
              <span>View Instagram Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {instagramPreview.map((photo) =>
              photo ? (
                <a
                  key={photo.id}
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${photo.title} and more on Instagram`}
                  className="group relative aspect-square overflow-hidden rounded-xl bg-[#EAE2D6]"
                >
                  <img
                    src={photo.thumb}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-[#0E0D0C]/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Instagram className="h-6 w-6 text-[#F7F3EC]" />
                  </div>
                </a>
              ) : null
            )}
          </div>
        </div>
      </section>

      {/* Final Booking Callout with Quick Date Availability Bar */}
      <section className="py-20 lg:py-24 bg-[#F2ECE1] border-t border-[#1C1917]/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#9A7642]">
              Reserve Your Wedding Dates
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#1C1917] leading-tight">
              Let&apos;s Preserve Your Love Story Together
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#575049] max-w-2xl mx-auto leading-relaxed">
              Dates fill quickly during peak Telugu wedding &amp; muhurtham
              seasons across Medak, Sangareddy, and Hyderabad. Check your date
              instantly or send a detailed enquiry.
            </p>

            <QuickAvailabilityBar />

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1C1917] px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-[#FAF7F2] hover:bg-[#9A7642] transition-colors"
              >
                <CalendarHeart className="h-4 w-4" />
                <span>Full Booking Form</span>
              </Link>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#1C1917]/20 px-6 py-4 text-xs font-medium tracking-[0.18em] uppercase text-[#1C1917] hover:border-[#9A7642] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#9A7642]" />
                <span>Call {siteConfig.contact.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
