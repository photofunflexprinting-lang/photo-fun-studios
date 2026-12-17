"use client";

import React, { useState } from "react";
import { Play, ExternalLink, MapPin } from "lucide-react";
import type { FilmItem } from "@/data/films";

interface FilmPlayerCardProps {
  film: FilmItem;
  large?: boolean;
}

export function FilmPlayerCard({ film, large = false }: FilmPlayerCardProps) {
  const [playing, setPlaying] = useState(false);

  const thumbnailSrc =
    film.customThumbnail ||
    `https://i.ytimg.com/vi/${film.youtubeId}/hqdefault.jpg`;

  return (
    <article className="group rounded-2xl overflow-hidden bg-[#181512] border border-[#C8A46B]/20 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
      <div className="relative aspect-video w-full bg-[#0E0D0C] overflow-hidden">
        {playing ? (
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0`}
            title={film.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${film.title}`}
            className="relative h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A46B]"
          >
            <img
              src={thumbnailSrc}
              alt={`${film.title} thumbnail`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/90 via-[#0E0D0C]/25 to-[#0E0D0C]/25 flex items-center justify-center">
              <span className="inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-[#C8A46B]/80 bg-[#0E0D0C]/75 text-[#C8A46B] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#C8A46B] group-hover:text-[#0E0D0C]">
                <Play className="h-7 w-7 fill-current translate-x-0.5" />
              </span>
            </div>
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#F7F3EC]/85">
              <span className="rounded-full bg-[#0E0D0C]/70 border border-white/15 px-3 py-1 tracking-[0.16em] uppercase text-[10px] text-[#C8A46B]">
                {film.category}
              </span>
              <span className="text-[11px] tracking-[0.14em] uppercase">
                Click to Watch
              </span>
            </div>
          </button>
        )}
      </div>

      <div className={large ? "p-6 sm:p-8" : "p-5 sm:p-6"}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3
            className={`font-serif text-[#F7F3EC] ${
              large ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
            }`}
          >
            {film.title}
          </h3>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#C8A46B]">
            <MapPin className="h-3.5 w-3.5" />
            {film.location}
          </span>
        </div>
        <p className="mt-2.5 text-sm text-[#B8AFA2] leading-relaxed">
          {film.description}
        </p>
        <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs tracking-[0.16em] uppercase text-[#B8AFA2]">
            {film.coupleOrSubject}
          </span>
          <a
            href={film.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.16em] uppercase text-[#C8A46B] hover:text-[#DFBE87] transition-colors"
          >
            <span>Open on YouTube</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
