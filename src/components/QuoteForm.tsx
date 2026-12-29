"use client";

import { FormEvent, useMemo, useState } from "react";
import { packageOptions } from "@/data/packages";
import { whatsappUrl } from "@/data/site";

type QuoteFormProps = {
  defaultPackage?: string;
  compact?: boolean;
};

export function QuoteForm({ defaultPackage = "", compact = false }: QuoteFormProps) {
  const [sent, setSent] = useState(false);
  const options = useMemo(() => packageOptions, []);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const city = String(data.get("city") || "").trim();
    const travellers = String(data.get("travellers") || "").trim();
    const selected = String(data.get("package") || "").trim();
    const message = String(data.get("message") || "").trim();
    const packageLabel =
      options.find((item) => item.value === selected)?.label || selected || "Not sure yet";

    const text = [
      "Assalamu alaikum, I would like a package quote.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      city ? `City: ${city}` : "",
      travellers ? `Travellers: ${travellers}` : "",
      `Package: ${packageLabel}`,
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = whatsappUrl(text);
    const popup = window.open(url, "_blank");
    if (popup) {
      popup.opener = null;
    } else {
      window.location.assign(url);
    }
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`soft-card relative z-10 rounded-[1.6rem] border border-gold-500/30 bg-white/95 p-5 shadow-[0_24px_60px_rgba(4,25,16,0.18)] backdrop-blur ${
        compact ? "" : "md:p-6"
      }`}
    >
      <p className="label-glow text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
        Free consultation
      </p>
      <h2 className="heading-glow mt-2 font-display text-3xl text-green-900">Get a quick quote</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Share your details and our team will call or WhatsApp you with the next steps.
      </p>
      <div className="mt-5 grid gap-3">
        <label className="form-label grid gap-1 text-sm font-semibold text-green-900">
          Full name
          <input className="input-field" name="name" required placeholder="Your name" />
        </label>
        <label className="form-label grid gap-1 text-sm font-semibold text-green-900">
          Phone number
          <input
            className="input-field"
            name="phone"
            required
            inputMode="tel"
            placeholder="+91"
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="form-label grid gap-1 text-sm font-semibold text-green-900">
            City
            <input className="input-field" name="city" placeholder="Mandya, Bengaluru..." />
          </label>
          <label className="form-label grid gap-1 text-sm font-semibold text-green-900">
            Travellers
            <input className="input-field" name="travellers" placeholder="2 adults" />
          </label>
        </div>
        <label className="form-label grid gap-1 text-sm font-semibold text-green-900">
          Select your package
          <select className="input-field" name="package" defaultValue={defaultPackage}>
            <option value="">Select package</option>
            {options.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        {!compact ? (
          <label className="form-label grid gap-1 text-sm font-semibold text-green-900">
            Message
            <textarea
              className="input-field min-h-24"
              name="message"
              placeholder="Preferred dates, hotel preference, or questions"
            />
          </label>
        ) : null}
        <button type="submit" className="btn-gold mt-1 w-full">
          Send quote on WhatsApp
        </button>
        <p className="text-center text-xs text-muted">
          Submitting opens WhatsApp with your details so our team can reply directly.
        </p>
        {sent ? (
          <p className="rounded-xl bg-green-800/10 px-3 py-2 text-sm text-green-800">
            WhatsApp is opening with your quote request. If it did not open, call +91 81972 37901.
          </p>
        ) : null}
      </div>
    </form>
  );
}
