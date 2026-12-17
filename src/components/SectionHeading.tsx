import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  theme = "light",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      <p
        className={`text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase ${
          isDark ? "text-[#C8A46B]" : "text-[#9A7642]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] tracking-tight ${
          isDark ? "text-[#F7F3EC]" : "text-[#1C1917]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            isDark ? "text-[#B8AFA2]" : "text-[#575049]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
