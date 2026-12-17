"use client";

import React, { useEffect, useState } from "react";
import {
  Play,
  ExternalLink,
  MapPin,
  X,
  Instagram,
  MessageCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { FilmItem } from "@/data/films";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

interface FilmPlayerCardProps {
  film: FilmItem;
  large?: boolean;
}

export function FilmPlayerCard({ film, large = false }: FilmPlayerCardProps) {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  const externalHref = film.youtubeUrl || film.instagramUrl || siteConfig.social.instagram;
  const externalLabel = film.youtubeUrl
    ? "Open on YouTube"
    : "Watch Reels on Instagram";

  return (
    <>
      <article className="group flex flex-col h-full rounded-2xl overflow-hidden bg-[#181512] border border-[#C8A46B]/20 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
        <div className="relative aspect-video w-full bg-[#0E0D0C] overflow-hidden">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            aria-label={`Play ${film.title}`}
            className="relative h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A46B]"
          >
            <img
              src={film.customThumbnail}
              alt={`${film.title} thumbnail`}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/90 via-[#0E0D0C]/25 to-[#0E0D0C]/25 flex items-center justify-center">
              <span className="inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-[#C8A46B]/80 bg-[#0E0D0C]/75 text-[#C8A46B] backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:bg-[#C8A46B] group-hover:text-[#0E0D0C]">
                <Play className="h-7 w-7 fill-current translate-x-0.5" />
              </span>
            </div>
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#F7F3EC]/85">
              <span className="rounded-full bg-[#0E0D0C]/70 border border-white/15 px-3 py-1 tracking-[0.16em] uppercase text-[10px] text-[#C8A46B]">
                {film.category}
              </span>
              <span className="text-[11px] tracking-[0.14em] uppercase">
                Watch Film
              </span>
            </div>
          </button>
        </div>

        <div
          className={`flex flex-1 flex-col justify-between ${
            large ? "p-6 sm:p-8" : "p-5 sm:p-6"
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <h3
                className={`font-serif text-[#F7F3EC] ${
                  large ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                }`}
              >
                {film.title}
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A46B]/25 bg-[#0E0D0C]/55 px-3 py-1 text-[11px] tracking-[0.12em] uppercase text-[#C8A46B]">
                <MapPin className="h-3 w-3 shrink-0" />
                <span>{film.location}</span>
              </span>
            </div>
            <p className="mt-2.5 text-sm text-[#B8AFA2] leading-relaxed">
              {film.description}
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs tracking-[0.16em] uppercase text-[#F7F3EC] hover:text-[#C8A46B] transition-colors"
            >
              <Play className="h-3.5 w-3.5 text-[#C8A46B]" />
              <span>Open Cinema View</span>
            </button>

            <a
              href={externalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs tracking-[0.16em] uppercase text-[#C8A46B] hover:text-[#DFBE87] transition-colors"
            >
              <span>{externalLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </article>

      {/* Clean Video Modal / Lightbox */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#0E0D0C]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={film.title}
            onClick={() => setModalOpen(false)}
          >
            <div
              className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-[#181512] border border-[#C8A46B]/30 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A46B]">
                    {film.category} &bull; {film.location}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#F7F3EC]">
                    {film.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close video modal"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F7F3EC] hover:border-[#C8A46B] transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-[#0E0D0C]">
                {film.youtubeId ? (
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0`}
                    title={film.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="relative h-full w-full">
                    <img
                      src={film.customThumbnail}
                      alt={film.title}
                      className="h-full w-full object-cover opacity-55"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/65 to-[#0E0D0C]/55 flex flex-col items-center justify-center text-center px-6">
                      <p className="text-xs tracking-[0.26em] uppercase text-[#C8A46B]">
                        Wedding Cinema Showcase
                      </p>
                      <h4 className="mt-2 font-serif text-2xl sm:text-4xl text-[#F7F3EC] max-w-xl">
                        Watch Our Latest Telugu Wedding &amp; Pre-Wedding Reels
                      </h4>
                      <p className="mt-3 text-sm text-[#B8AFA2] max-w-lg">
                        Our latest Pellikuthuru, Haldi, and wedding highlight
                        teasers are live on Instagram, or message Asif to
                        receive private full-length wedding film links.
                      </p>
                      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <a
                          href={externalHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#C8A46B] px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#0E0D0C] hover:bg-[#DFBE87] transition-colors"
                        >
                          <Instagram className="h-4 w-4" />
                          <span>Watch Wedding Reels</span>
                        </a>
                        <a
                          href={buildWhatsAppUrl(
                            "Hello Photo Fun Studios, please share sample full-length wedding film links and cinematography packages."
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#F7F3EC] hover:border-[#C8A46B] transition-colors"
                        >
                          <MessageCircle className="h-4 w-4 text-[#25D366]" />
                          <span>Request Full Wedding Films</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
