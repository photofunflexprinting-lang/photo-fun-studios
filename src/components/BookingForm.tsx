"use client";

import React, { useEffect, useState } from "react";
import {
  Send,
  MessageCircle,
  Mail,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { servicesData } from "@/data/services";

interface BookingFormProps {
  preselectedService?: string;
}

export function BookingForm({ preselectedService = "" }: BookingFormProps) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    weddingDate: "",
    weddingLocation: "",
    service: preselectedService || servicesData[0].title,
    message: "",
  });

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent_backend" | "ready_direct" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const hasWeb3Forms = Boolean(siteConfig.forms.web3formsAccessKey);

  function formatEnquiryText() {
    return [
      `Hello Photo Fun Studios, I would like to enquire about wedding photography / film availability.`,
      ``,
      `Name: ${form.fullName}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email || "Not provided"}`,
      `Event / Wedding Date: ${form.weddingDate || "Flexible / To be decided"}`,
      `Event Location: ${form.weddingLocation || "Telangana"}`,
      `Service Interested In: ${form.service}`,
      form.message ? `Message: ${form.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!form.fullName.trim() || !form.phone.trim()) {
      setErrorMsg("Please enter your full name and phone number.");
      setStatus("error");
      return;
    }

    if (hasWeb3Forms) {
      setStatus("submitting");
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: siteConfig.forms.web3formsAccessKey,
            subject: `New Wedding Enquiry from ${form.fullName} — ${form.service}`,
            from_name: "Photo Fun Studios Website",
            ...form,
          }),
        });
        const data = await res.json();
        if (data.success) {
          setStatus("sent_backend");
        } else {
          setErrorMsg(
            "Unable to deliver via email gateway right now. You can send your enquiry directly via WhatsApp or Email below."
          );
          setStatus("ready_direct");
        }
      } catch {
        setErrorMsg(
          "Network issue reaching the email service. Please send your enquiry directly via WhatsApp or Email below."
        );
        setStatus("ready_direct");
      }
      return;
    }

    // Honest direct handoff: no backend key is configured, so we never pretend an email was already sent.
    setStatus("ready_direct");
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(formatEnquiryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked in some contexts
    }
  }

  const whatsappDirectUrl = buildWhatsAppUrl(formatEnquiryText());
  const mailtoUrl = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    `Wedding Enquiry: ${form.fullName} (${form.service})`
  )}&body=${encodeURIComponent(formatEnquiryText())}`;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 sm:p-10 shadow-[0_18px_50px_rgba(28,25,23,0.08)] border border-[#1C1917]/10 space-y-5"
    >
      <div>
        <p className="text-[11px] tracking-[0.26em] uppercase text-[#9A7642]">
          Book Your Date
        </p>
        <h2 className="mt-2 font-serif text-3xl text-[#1C1917]">
          Tell Us About Your Celebration
        </h2>
        <p className="mt-1.5 text-sm text-[#575049]">
          Share your event date, venue, and preferred photography style. Asif
          personally responds with availability and tailored package options.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#443D37] mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full rounded-lg border border-[#1C1917]/15 bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#8A8075] focus:border-[#9A7642] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#443D37] mb-1.5"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-lg border border-[#1C1917]/15 bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#8A8075] focus:border-[#9A7642] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#443D37] mb-1.5"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-[#1C1917]/15 bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#8A8075] focus:border-[#9A7642] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="weddingDate"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#443D37] mb-1.5"
          >
            Wedding / Event Date
          </label>
          <input
            id="weddingDate"
            name="weddingDate"
            type="date"
            value={form.weddingDate}
            onChange={(e) => setForm({ ...form, weddingDate: e.target.value })}
            className="w-full rounded-lg border border-[#1C1917]/15 bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#1C1917] focus:border-[#9A7642] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="weddingLocation"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#443D37] mb-1.5"
          >
            Wedding Location / City
          </label>
          <input
            id="weddingLocation"
            name="weddingLocation"
            type="text"
            value={form.weddingLocation}
            onChange={(e) =>
              setForm({ ...form, weddingLocation: e.target.value })
            }
            placeholder="e.g., Medak, Sangareddy, Hyderabad"
            className="w-full rounded-lg border border-[#1C1917]/15 bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#8A8075] focus:border-[#9A7642] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#443D37] mb-1.5"
          >
            Required Photography Service
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full rounded-lg border border-[#1C1917]/15 bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#1C1917] focus:border-[#9A7642] focus:bg-white focus:outline-none"
          >
            {servicesData.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Complete Wedding Package (Photo + Film)">
              Complete Wedding Package (Photo + Film)
            </option>
            <option value="Custom Package / Event">
              Custom Package / Event
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-medium tracking-[0.12em] uppercase text-[#443D37] mb-1.5"
        >
          Additional Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your ceremonies (Haldi, Pellikuthuru, Muhurtham, Reception, Pre-Wedding)..."
          className="w-full rounded-lg border border-[#1C1917]/15 bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#8A8075] focus:border-[#9A7642] focus:bg-white focus:outline-none"
        />
      </div>

      {status === "error" && (
        <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {status === "sent_backend" && (
        <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" />
            <div>
              <p className="font-semibold">
                Your enquiry has been sent to Photo Fun Studios!
              </p>
              <p className="mt-1 text-emerald-800">
                Need an immediate response? You can also open your pre-filled
                brief on WhatsApp below.
              </p>
            </div>
          </div>
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0E0D0C]"
          >
            <MessageCircle className="h-4 w-4" />
            Also Send on WhatsApp
          </a>
        </div>
      )}

      {status === "ready_direct" && (
        <div className="space-y-3.5 rounded-xl border border-[#C8A46B]/50 bg-[#FAF7F2] p-5 text-sm text-[#1C1917]">
          <p className="font-medium text-[#1C1917]">
            Your booking brief is prepared! Choose how you&apos;d like to send it
            directly to Asif:
          </p>
          {errorMsg && <p className="text-xs text-amber-800">{errorMsg}</p>}
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-semibold tracking-[0.15em] uppercase text-[#0E0D0C] hover:bg-[#22c55e] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Send via WhatsApp
            </a>
            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-5 py-3 text-xs font-semibold tracking-[0.15em] uppercase text-[#FAF7F2] hover:bg-[#332E2A] transition-colors"
            >
              <Mail className="h-4 w-4" />
              Send via Email App
            </a>
            <button
              type="button"
              onClick={copySummary}
              className="inline-flex items-center gap-2 rounded-full border border-[#1C1917]/20 px-4 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#443D37] hover:border-[#9A7642] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Details
                </>
              )}
            </button>
          </div>
        </div>
      )}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1C1917] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#FAF7F2] hover:bg-[#9A7642] transition-colors disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          <span>
            {status === "submitting"
              ? "Sending..."
              : hasWeb3Forms
              ? "Send Enquiry"
              : "Prepare & Send Booking Enquiry"}
          </span>
        </button>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1C1917]/20 px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#1C1917] hover:border-[#25D366] hover:bg-[#25D366]/10 transition-colors"
        >
          <MessageCircle className="h-4 w-4 text-[#16A34A]" />
          <span>Quick WhatsApp Chat</span>
        </a>
      </div>
    </form>
  );
}
