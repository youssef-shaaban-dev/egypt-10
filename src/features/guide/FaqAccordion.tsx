"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FaqItem } from "@/types/cms";

interface FaqAccordionProps {
  items: readonly FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-gold/25 border-y border-gold/25">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-6">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="group flex w-full items-start justify-between gap-6 text-left cursor-pointer"
            >
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                  {item.category}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-normal text-nile transition-colors group-hover:text-gold">
                  {item.question}
                </h3>
              </div>
              <span
                className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-gold/35 text-nile transition-colors group-hover:border-nile group-hover:bg-nile group-hover:text-ivory"
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="h-3.5 w-3.5" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
              </span>
            </button>
            {isOpen && (
              <p className="mt-4 max-w-3xl text-[15px] font-light leading-relaxed text-ink/85">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
