import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight, MessageCircle } from "lucide-react";
import { servicesData } from "@/data/services";
import { buildWhatsAppUrl } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Wedding Photography & Cinematography Services",
  description:
    "Explore Candid Photography, Traditional Wedding Photography, Pre-Wedding Photography, Cinematic Wedding Films & Highlights, and Half-Saree & Milestone Events across Medak, Sangareddy, and Hyderabad.",
};

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-[#0E0D0C] text-[#F7F3EC] py-20 lg:py-24 border-b border-[#C8A46B]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 text-center">
          <p className="text-xs tracking-[0.28em] uppercase text-[#C8A46B]">
            Services &amp; Offerings
          </p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-medium">
            Crafted for Every Chapter of Your Wedding
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#B8AFA2] leading-relaxed">
            Whether it is an intimate pre-wedding sunset, vibrant Haldi, or a
            multi-day traditional celebration, every package is tailored to your
            events across Medak, Sangareddy, and Hyderabad.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 lg:py-24 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-20 lg:space-y-28">
          {servicesData.map((service, idx) => {
            const reverse = idx % 2 === 1;
            const serviceWhatsApp = buildWhatsAppUrl(
              `Hello Photo Fun Studios, I would like to enquire about ${service.title} packages and availability.`
            );

            return (
              <Reveal key={service.id}>
                <article
                  id={service.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                >
                  <div
                    className={`lg:col-span-6 ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="group overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(28,25,23,0.1)] bg-[#EAE2D6]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        width={service.width}
                        height={service.height}
                        loading={idx < 2 ? "eager" : "lazy"}
                        decoding="async"
                        className="w-full h-auto object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#9A7642]">
                      0{idx + 1} &bull; {service.subtitle}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1917] leading-tight">
                      {service.title}
                    </h2>
                    <p className="text-base text-[#575049] leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-2.5 pt-2">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#443D37]"
                        >
                          <Check className="h-4 w-4 text-[#9A7642] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 flex flex-wrap gap-3">
                      <Link
                        href={`/contact/?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#FAF7F2] hover:bg-[#9A7642] transition-colors"
                      >
                        <span>Enquire for This Service</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <a
                        href={serviceWhatsApp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#1C1917]/20 px-5 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#1C1917] hover:border-[#25D366] transition-colors"
                      >
                        <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
