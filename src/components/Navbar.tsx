"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, CalendarHeart } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { BrandLogo } from "./BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const headerBg =
    scrolled || !isHome || mobileOpen
      ? "bg-[#0E0D0C]/92 backdrop-blur-md border-b border-[#C8A46B]/18 shadow-[0_8px_32px_rgba(0,0,0,0.22)]"
      : "bg-gradient-to-b from-[#0E0D0C]/75 via-[#0E0D0C]/35 to-transparent border-b border-transparent";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${headerBg}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Photo Fun Studios Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A46B] rounded-md"
          >
            <BrandLogo variant="light" compact />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {siteConfig.navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href.replace(/\/$/, ""));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-xs tracking-[0.2em] uppercase transition-colors duration-200 py-1 ${
                    active
                      ? "text-[#C8A46B]"
                      : "text-[#F7F3EC]/85 hover:text-[#C8A46B]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[1px] bg-[#C8A46B]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#B8AFA2] hover:text-[#F7F3EC] transition-colors px-2 py-2"
              aria-label={`Call ${siteConfig.contact.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5 text-[#C8A46B]" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-full border border-[#C8A46B]/70 bg-[#C8A46B] px-5 py-2.5 text-xs font-medium tracking-[0.18em] uppercase text-[#0E0D0C] hover:bg-[#DFBE87] transition-colors"
            >
              <CalendarHeart className="h-3.5 w-3.5" />
              <span>Book Your Date</span>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center rounded-full border border-[#C8A46B]/35 p-2.5 text-[#F7F3EC] hover:border-[#C8A46B] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden fixed inset-x-0 top-20 bottom-0 bg-[#0E0D0C]/98 backdrop-blur-xl border-t border-[#C8A46B]/20 overflow-y-auto px-6 py-8 flex flex-col justify-between"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {siteConfig.navigation.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href.replace(/\/$/, ""));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`py-3.5 border-b border-white/10 font-serif text-2xl tracking-wide transition-colors ${
                      active ? "text-[#C8A46B]" : "text-[#F7F3EC]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 space-y-3 pb-6">
              <Link
                href="/contact/"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C8A46B] px-6 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#0E0D0C]"
              >
                <CalendarHeart className="h-4 w-4" />
                Book Your Date
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#C8A46B]/50 px-6 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#F7F3EC]"
              >
                WhatsApp Enquiry
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="block text-center pt-2 text-xs tracking-[0.18em] uppercase text-[#B8AFA2]"
              >
                Call {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
