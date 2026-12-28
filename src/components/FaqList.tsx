"use client";

import { useState } from "react";
import { faqs } from "@/data/faqs";

export function FaqList({ limit }: { limit?: number }) {
  const items = limit ? faqs.slice(0, limit) : faqs;
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div
            key={item.question}
            className="rounded-2xl border border-gold-500/20 bg-white px-5 py-4"
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 text-left"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? -1 : index)}
            >
              <span className="font-semibold text-green-900">{item.question}</span>
              <span className="text-gold-600">{expanded ? "–" : "+"}</span>
            </button>
            {expanded ? (
              <p className="mt-3 text-sm leading-7 text-muted">{item.answer}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
