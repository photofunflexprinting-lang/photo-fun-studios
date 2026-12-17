import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  compact?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "light",
  showTagline = false,
  compact = false,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";
  const primaryText = isLight ? "text-[#F7F3EC]" : "text-[#1C1917]";
  const secondaryText = isLight ? "text-[#C8A46B]" : "text-[#9A7642]";
  const ringStroke = isLight ? "#C8A46B" : "#9A7642";
  const innerStroke = isLight ? "#F7F3EC" : "#1C1917";

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      {/* Custom PFS Aperture Crest Emblem */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={compact ? "h-9 w-9 shrink-0" : "h-11 w-11 shrink-0"}
      >
        <circle
          cx="32"
          cy="32"
          r="29"
          stroke={ringStroke}
          strokeWidth="1.25"
          strokeOpacity="0.85"
        />
        <circle
          cx="32"
          cy="32"
          r="23.5"
          stroke={ringStroke}
          strokeWidth="0.75"
          strokeOpacity="0.4"
          strokeDasharray="2.5 3.5"
        />
        {/* Delicate aperture / diamond accents */}
        <path
          d="M32 4.5 L33.8 8 L32 11.5 L30.2 8 Z"
          fill={ringStroke}
          fillOpacity="0.85"
        />
        <path
          d="M32 52.5 L33.8 56 L32 59.5 L30.2 56 Z"
          fill={ringStroke}
          fillOpacity="0.85"
        />
        {/* Monogram P F */}
        <text
          x="32"
          y="37.5"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="20"
          fontWeight="500"
          letterSpacing="1.5"
          fill={innerStroke}
        >
          PF
        </text>
        <circle cx="32" cy="45" r="1.4" fill={ringStroke} />
      </svg>

      {/* Editorial Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif tracking-[0.18em] uppercase font-medium ${
            compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"
          } ${primaryText}`}
        >
          Photo Fun <span className={secondaryText}>Studios</span>
        </span>
        {showTagline ? (
          <span
            className={`mt-1 text-[10px] sm:text-[11px] tracking-[0.14em] uppercase ${
              isLight ? "text-[#B8AFA2]" : "text-[#6E655B]"
            }`}
          >
            Memories of Love &bull; Est. 2012 &bull; Led by Asif
          </span>
        ) : (
          <span
            className={`mt-1 text-[9.5px] tracking-[0.24em] uppercase ${
              isLight ? "text-[#B8AFA2]/90" : "text-[#6E655B]"
            }`}
          >
            By Asif &bull; Medak &amp; Hyderabad
          </span>
        )}
      </div>
    </div>
  );
}
