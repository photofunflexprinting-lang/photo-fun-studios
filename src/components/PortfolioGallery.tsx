"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MapPin, Expand } from "lucide-react";
import {
  portfolioCategories,
  type PortfolioCategory,
  type PortfolioPhoto,
} from "@/data/portfolio";

interface PortfolioGalleryProps {
  photos: PortfolioPhoto[];
  showFilters?: boolean;
  initialCategory?: PortfolioCategory;
}

export function PortfolioGallery({
  photos,
  showFilters = true,
  initialCategory = "All",
}: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const availableCategories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of photos) {
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    }
    return portfolioCategories.filter(
      (cat) => cat === "All" || (counts.get(cat) || 0) > 0
    );
  }, [photos]);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All") return photos;
    return photos.filter((p) => p.category === activeCategory);
  }, [photos, activeCategory]);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  const goPrev = useCallback(() => {
    setLightboxIndex((idx) => {
      if (idx === null || filteredPhotos.length === 0) return null;
      return (idx - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((idx) => {
      if (idx === null || filteredPhotos.length === 0) return null;
      return (idx + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, goPrev, goNext]);

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10 sm:mb-12"
        >
          {availableCategories.map((category) => {
            const selected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={selected}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-5 py-2.5 text-xs tracking-[0.16em] uppercase transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] border ${
                  selected
                    ? "bg-[#1C1917] text-[#FAF7F2] border-[#1C1917] shadow-sm"
                    : "bg-transparent text-[#575049] border-[#1C1917]/15 hover:border-[#9A7642] hover:text-[#1C1917]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Masonry Columns Layout */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {filteredPhotos.map((photo, index) => (
          <figure
            key={photo.id}
            className="break-inside-avoid group relative overflow-hidden rounded-xl bg-[#EAE2D6] shadow-[0_10px_30px_rgba(28,25,23,0.06)]"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A46B]"
              aria-label={`View ${photo.title} in full screen`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={photo.thumb}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading={index < 4 ? "eager" : "lazy"}
                  decoding="async"
                  className="w-full h-auto object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/80 via-[#0E0D0C]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                  <div className="flex justify-end">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0E0D0C]/65 text-[#F7F3EC] backdrop-blur-sm border border-white/15">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A46B]">
                      {photo.category}
                    </p>
                    <h3 className="mt-1 font-serif text-xl text-[#F7F3EC] leading-snug">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#F7F3EC]/80 line-clamp-2">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </div>
            </button>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal with Keyboard & Touch Swipe Support */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#0E0D0C]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={() => setLightboxIndex(null)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              if (Math.abs(diff) > 48) {
                if (diff > 0) goPrev();
                else goNext();
              }
              touchStartX.current = null;
            }}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between text-[#F7F3EC]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-xs tracking-[0.2em] uppercase text-[#B8AFA2]">
                {lightboxIndex + 1} / {filteredPhotos.length} &bull;{" "}
                <span className="text-[#C8A46B]">{activePhoto.category}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close full-screen photo viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F7F3EC] hover:border-[#C8A46B] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Stage */}
            <div
              className="relative flex-1 flex items-center justify-center my-3 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="absolute left-1 sm:left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0E0D0C]/70 text-[#F7F3EC] hover:border-[#C8A46B] transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.img
                key={activePhoto.id}
                initial={{ opacity: 0.4, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[76vh] max-w-[90vw] w-auto h-auto object-contain rounded-lg shadow-2xl"
              />

              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="absolute right-1 sm:right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0E0D0C]/70 text-[#F7F3EC] hover:border-[#C8A46B] transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption Footer */}
            <div
              className="text-center max-w-2xl mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-serif text-2xl text-[#F7F3EC]">
                {activePhoto.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#B8AFA2]">
                {activePhoto.caption}
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#C8A46B]">
                <MapPin className="h-3 w-3" />
                <span>
                  {activePhoto.series} &bull; {activePhoto.location}
                </span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
