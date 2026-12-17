import type { Metadata } from "next";
import React, { Suspense } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  MessageCircle,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { ContactBookingClient } from "@/components/ContactBookingClient";

export const metadata: Metadata = {
  title: "Contact & Wedding Booking",
  description:
    "Book Photo Fun Studios for candid wedding photography, pre-wedding shoots, and cinematic wedding films in Medak, Sangareddy, and Hyderabad. Call or WhatsApp +91 85019 88249.",
};

export default function ContactPage() {
  return (
    <div className="pt-20 bg-[#FAF7F2]">
      {/* Header */}
      <section className="bg-[#0E0D0C] text-[#F7F3EC] py-20 lg:py-24 border-b border-[#C8A46B]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 text-center">
          <p className="text-xs tracking-[0.28em] uppercase text-[#C8A46B]">
            Contact &amp; Enquiries
          </p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-medium">
            Book Your Date With Photo Fun Studios
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#B8AFA2] leading-relaxed">
            Serving weddings and pre-weddings across Medak, Sangareddy, and
            every area of Hyderabad. Reach out directly on WhatsApp, phone, or
            through the enquiry form below.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Direct Contact Info */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-[#0E0D0C] text-[#F7F3EC] p-7 sm:p-9 border border-[#C8A46B]/20 space-y-6">
                <div>
                  <p className="text-[11px] tracking-[0.26em] uppercase text-[#C8A46B]">
                    Direct Studio Line
                  </p>
                  <h2 className="mt-2 font-serif text-3xl">
                    Connect Directly With {siteConfig.founderName}
                  </h2>
                </div>

                <ul className="space-y-5 text-sm">
                  <li>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="flex items-start gap-4 group"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#C8A46B] shrink-0 group-hover:bg-[#C8A46B] group-hover:text-[#0E0D0C] transition-colors">
                        <Phone className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs tracking-[0.18em] uppercase text-[#B8AFA2]">
                          Phone &amp; WhatsApp
                        </p>
                        <p className="mt-0.5 text-base font-medium text-white group-hover:text-[#C8A46B] transition-colors">
                          {siteConfig.contact.phoneDisplay}
                        </p>
                      </div>
                    </a>
                  </li>

                  <li>
                    <a
                      href={siteConfig.contact.emailHref}
                      className="flex items-start gap-4 group"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#C8A46B] shrink-0 group-hover:bg-[#C8A46B] group-hover:text-[#0E0D0C] transition-colors">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs tracking-[0.18em] uppercase text-[#B8AFA2]">
                          Email Address
                        </p>
                        <p className="mt-0.5 text-base font-medium text-white group-hover:text-[#C8A46B] transition-colors">
                          {siteConfig.contact.email}
                        </p>
                      </div>
                    </a>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#C8A46B] shrink-0">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs tracking-[0.18em] uppercase text-[#B8AFA2]">
                        Base &amp; Coverage
                      </p>
                      <p className="mt-0.5 text-base font-medium text-white">
                        {siteConfig.location.displayLine}
                      </p>
                      <p className="mt-1 text-xs text-[#B8AFA2]">
                        {siteConfig.location.coverageHeadline}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#C8A46B] shrink-0">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs tracking-[0.18em] uppercase text-[#B8AFA2]">
                        Experience
                      </p>
                      <p className="mt-0.5 text-sm text-[#F7F3EC]">
                        {siteConfig.experienceYears} years capturing weddings &amp;
                        cinematic stories
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#0E0D0C] hover:bg-[#22c55e] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message on WhatsApp</span>
                  </a>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#F7F3EC] hover:border-[#C8A46B] transition-colors"
                  >
                    <Instagram className="h-4 w-4 text-[#C8A46B]" />
                    <span>Follow {siteConfig.social.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </aside>

            {/* Booking Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl bg-white p-8 border border-[#1C1917]/10 text-sm text-[#575049]">
                    Loading booking form...
                  </div>
                }
              >
                <ContactBookingClient />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
