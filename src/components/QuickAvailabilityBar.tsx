"use client";

import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

const CEREMONIES = [
  "Wedding",
  "Pre-Wedding",
  "Pellikuthuru & Haldi",
  "Sangeet Ceremony",
  "Half-Saree",
  "Milestone",
  "Complete Wedding Package",
  "Custom",
] as const;

const CITIES = [
  "Medak",
  "Sangareddy",
  "Hyderabad",
  "Other Location",
] as const;

export function QuickAvailabilityBar() {
  const [eventDate, setEventDate] = useState("");
  const [ceremony, setCeremony] = useState<string>(CEREMONIES[0]);
  const [customCeremony, setCustomCeremony] = useState("");
  const [city, setCity] = useState<string>(CITIES[0]);
  const [customCity, setCustomCity] = useState("");

  const formattedDate = eventDate || "flexible dates";
  const selectedCeremony =
    ceremony === "Custom"
      ? customCeremony.trim() || "Custom Event / Package"
      : ceremony;
  const selectedCity =
    city === "Other Location"
      ? customCity.trim() || "Other Location"
      : city;

  const message = `Hello Photo Fun Studios, I would like to check availability for ${selectedCeremony} in ${selectedCity} on ${formattedDate}. Please share your packages.`;

  const showExtraFields = ceremony === "Custom" || city === "Other Location";

  return (
    <div className="mt-8 rounded-2xl bg-white p-4 sm:p-5 shadow-[0_12px_36px_rgba(28,25,23,0.07)] border border-[#1C1917]/10 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
        <div>
          <label
            htmlFor="quick-event-date"
            className="block text-[10px] font-medium tracking-[0.2em] uppercase text-[#575049] mb-1.5"
          >
            Event Date
          </label>
          <input
            id="quick-event-date"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="w-full rounded-lg border border-[#1C1917]/15 bg-[#FAF7F2]/70 px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#9A7642] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="quick-ceremony"
            className="block text-[10px] font-medium tracking-[0.2em] uppercase text-[#575049] mb-1.5"
          >
            Ceremony Type
          </label>
          <select
            id="quick-ceremony"
            value={ceremony}
            onChange={(e) => setCeremony(e.target.value)}
            className="w-full rounded-lg border border-[#1C1917]/15 bg-[#FAF7F2]/70 px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#9A7642] focus:bg-white focus:outline-none"
          >
            {CEREMONIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="quick-city"
            className="block text-[10px] font-medium tracking-[0.2em] uppercase text-[#575049] mb-1.5"
          >
            City
          </label>
          <select
            id="quick-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-lg border border-[#1C1917]/15 bg-[#FAF7F2]/70 px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#9A7642] focus:bg-white focus:outline-none"
          >
            {CITIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <a
          href={buildWhatsAppUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#0E0D0C] hover:bg-[#22c55e] transition-colors"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span>Check Availability</span>
        </a>
      </div>

      {showExtraFields && (
        <div
          className={`mt-3 pt-3 border-t border-[#1C1917]/10 grid grid-cols-1 gap-3 ${
            ceremony === "Custom" && city === "Other Location"
              ? "sm:grid-cols-2"
              : ""
          }`}
        >
          {ceremony === "Custom" && (
            <div>
              <label
                htmlFor="quick-custom-ceremony"
                className="block text-[10px] font-medium tracking-[0.2em] uppercase text-[#575049] mb-1.5"
              >
                Describe Your Custom Ceremony / Package
              </label>
              <input
                id="quick-custom-ceremony"
                type="text"
                value={customCeremony}
                onChange={(e) => setCustomCeremony(e.target.value)}
                placeholder="e.g., Engagement + Reception, Maternity Shoot"
                className="w-full rounded-lg border border-[#1C1917]/15 bg-[#FAF7F2]/70 px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#8A8075] focus:border-[#9A7642] focus:bg-white focus:outline-none"
              />
            </div>
          )}

          {city === "Other Location" && (
            <div>
              <label
                htmlFor="quick-custom-city"
                className="block text-[10px] font-medium tracking-[0.2em] uppercase text-[#575049] mb-1.5"
              >
                Enter Your City / Venue Location
              </label>
              <input
                id="quick-custom-city"
                type="text"
                value={customCity}
                onChange={(e) => setCustomCity(e.target.value)}
                placeholder="e.g., Siddipet, Nizamabad, Warangal, Karimnagar"
                className="w-full rounded-lg border border-[#1C1917]/15 bg-[#FAF7F2]/70 px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#8A8075] focus:border-[#9A7642] focus:bg-white focus:outline-none"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
