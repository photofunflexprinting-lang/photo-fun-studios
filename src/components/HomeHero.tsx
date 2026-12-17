"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CalendarHeart, MessageCircle, ArrowDown } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";

const HERO_SLIDES = [
  {
    src: "/images/portfolio/mon-3.webp",
    alt: "Couple in flowing crimson gown against dramatic canyon cliffs — Photo Fun Studios",
    position: "object-center",
  },
  {
    src: "/images/portfolio/t-9.webp",
    alt: "Couple holding hands at sunset before heritage temple gopuram — Photo Fun Studios",
    position: "object-center",
  },
  {
    src: "/images/portfolio/mor-8.webp",
    alt: "Joyful sunset lakeside piggyback candid portrait — Photo Fun Studios",
    position: "object-center",
  },
];

export function HomeHero() {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  return (
    <section
      aria-label="Hero showcase"
      className="relative min-h-[92vh] sm:min-h-screen w-full overflow-hidden bg-[#0E0D0C] flex items-end sm:items-center pt-24 pb-16 sm:py-28"
    >
      {/* Background Slideshow */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[index].src}
            src={HERO_SLIDES[index].src}
            alt={HERO_SLIDES[index].alt}
            initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className={`absolute inset-0 h-full w-full object-cover ${HERO_SLIDES[index].position}`}
          />
        </AnimatePresence>
        {/* Cinematic Gradient Scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/45 to-[#0E0D0C]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0D0C]/80 via-[#0E0D0C]/35 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-medium tracking-[0.3em] uppercase text-[#C8A46B]">
            <span className="h-[1px] w-8 bg-[#C8A46B]" />
            <span>
              {siteConfig.location.city} &bull; Sangareddy &bull; Hyderabad
            </span>
          </p>

          <h1 className="mt-4 font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-[#F7F3EC] leading-[1.04]">
            {siteConfig.brandName}
          </h1>

          <p className="mt-4 font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#DFBE87] leading-snug">
            &ldquo;{siteConfig.tagline}&rdquo;
          </p>

          <p className="mt-5 max-w-xl text-sm sm:text-base text-[#F7F3EC]/85 leading-relaxed">
            Led by <strong className="font-medium text-white">{siteConfig.founderName}</strong>{" "}
            with <strong className="font-medium text-white">{siteConfig.experienceYears} years</strong>{" "}
            of wedding storytelling—capturing candid emotions, sacred traditions,
            pre-wedding journeys, and cinematic films across Telangana.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C8A46B] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#0E0D0C] shadow-[0_12px_30px_rgba(200,164,107,0.28)] hover:bg-[#DFBE87] transition-all"
            >
              <CalendarHeart className="h-4 w-4" />
              <span>Book Your Date</span>
            </Link>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F7F3EC]/40 bg-[#0E0D0C]/45 backdrop-blur-md px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#F7F3EC] hover:border-[#C8A46B] hover:text-[#C8A46B] transition-all"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              <span>WhatsApp Enquiry</span>
            </a>

            <Link
              href="/portfolio/"
              className="inline-flex items-center gap-2 px-3 py-3 text-xs tracking-[0.2em] uppercase text-[#F7F3EC]/80 hover:text-[#C8A46B] transition-colors"
            >
              <span>View Portfolio</span>
            </Link>
          </div>
        </motion.div>

        {/* Slide Indicators + Scroll Cue */}
        <div className="mt-12 sm:mt-16 flex items-center justify-between">
          <div className="flex items-center gap-2" aria-label="Hero slide indicator">
            {HERO_SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show hero photograph ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === i ? "w-8 bg-[#C8A46B]" : "w-2.5 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          <a
            href="#featured-work"
            aria-label="Scroll to featured portfolio"
            className="hidden sm:inline-flex items-center gap-2 text-[11px] tracking-[0.24em] uppercase text-[#B8AFA2] hover:text-[#C8A46B] transition-colors"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
