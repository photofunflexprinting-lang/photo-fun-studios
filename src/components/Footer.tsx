import React from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Youtube,
  Facebook,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0E0D0C] text-[#F7F3EC] border-t border-[#C8A46B]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <BrandLogo variant="light" showTagline />
            <p className="font-serif italic text-xl sm:text-2xl text-[#C8A46B] leading-snug max-w-md">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
            <p className="text-sm text-[#B8AFA2] leading-relaxed max-w-md">
              Founded by {siteConfig.founderName} with {siteConfig.experienceYears}{" "}
              years of experience capturing genuine wedding emotions, timeless
              portraits, and cinematic love stories across Medak, Sangareddy, and
              Hyderabad.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs tracking-[0.14em] uppercase text-[#F7F3EC] hover:border-[#C8A46B] hover:text-[#C8A46B] transition-colors"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </a>
              <a
                href={siteConfig.social.threads}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs tracking-[0.14em] uppercase text-[#F7F3EC] hover:border-[#C8A46B] hover:text-[#C8A46B] transition-colors"
              >
                <span>Threads</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              {siteConfig.social.youtube && (
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs tracking-[0.14em] uppercase text-[#F7F3EC] hover:border-[#C8A46B] hover:text-[#C8A46B] transition-colors"
                >
                  <Youtube className="h-3.5 w-3.5" />
                  <span>YouTube</span>
                </a>
              )}
              {siteConfig.social.facebook && (
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs tracking-[0.14em] uppercase text-[#F7F3EC] hover:border-[#C8A46B] hover:text-[#C8A46B] transition-colors"
                >
                  <Facebook className="h-3.5 w-3.5" />
                  <span>Facebook</span>
                </a>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs tracking-[0.24em] uppercase text-[#C8A46B]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B8AFA2]">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#F7F3EC] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs tracking-[0.24em] uppercase text-[#C8A46B]">
              Studio &amp; Bookings
            </h3>
            <ul className="space-y-3.5 text-sm text-[#B8AFA2]">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#C8A46B] shrink-0 mt-0.5" />
                <span>
                  Based in {siteConfig.location.displayLine}
                  <br />
                  <span className="text-xs text-[#B8AFA2]/75">
                    {siteConfig.location.coverageHeadline}
                  </span>
                </span>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-3 hover:text-[#F7F3EC] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#C8A46B] shrink-0" />
                  <span>{siteConfig.contact.phoneDisplay} (Calls &amp; WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-center gap-3 hover:text-[#F7F3EC] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#C8A46B] shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
            </ul>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8A46B] px-5 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#0E0D0C] hover:bg-[#DFBE87] transition-colors"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8AFA2]/75">
          <p>
            &copy; {currentYear} {siteConfig.brandName} by {siteConfig.founderName}.
            All rights reserved.
          </p>
          <p className="tracking-[0.16em] uppercase text-[11px]">
            Medak &bull; Sangareddy &bull; Hyderabad
          </p>
        </div>
      </div>
    </footer>
  );
}
