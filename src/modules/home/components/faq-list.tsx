"use client";

import { useState } from "react";
import type { FaqItem } from "../home.types";

type FaqListProps = { items: readonly FaqItem[] };

/** A plus whose upright bar turns until it lies flat, leaving a minus. */
function ToggleIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-6 shrink-0"
    >
      <path d="M5 11h14v2H5z" />
      <path
        d="M11 5h2v14h-2z"
        className={`origin-center transition-transform duration-450 ease-glide ${isOpen ? "rotate-90" : ""}`}
      />
    </svg>
  );
}

/** One answer is open at a time. Clicking an open question closes it. */
export function FaqList({ items }: FaqListProps) {
  const [active, setActive] = useState<number | null>(0);

  return (
    <div className="w-full [overflow-anchor:none] lg:max-w-[768px]">
      {items.map((item, index) => {
        const isOpen = index === active;
        const panelId = `faq-answer-${index + 1}`;

        return (
          <div
            key={item.question}
            className="relative border-b border-white/10 lg:border-transparent"
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setActive(isOpen ? null : index)}
                className="flex w-full items-start justify-between gap-4 py-5 text-left leading-6 tracking-[-0.02em] lg:items-center lg:py-8 lg:type-title lg:text-xl lg:leading-6"
              >
                <span className="max-w-[574px]">{item.question}</span>
                <ToggleIcon isOpen={isOpen} />
              </button>
            </h3>
            <div
              id={panelId}
              className={`grid transition-[grid-template-rows,margin] duration-450 ease-glide ${
                isOpen
                  ? "-mt-2 grid-rows-[1fr] lg:-mt-[18px]"
                  : "grid-rows-[0fr]"
              }`}
            >
              <div
                className={`min-h-0 overflow-hidden transition-[opacity,visibility] motion-reduce:delay-0 ${
                  isOpen
                    ? "delay-120 duration-300"
                    : "invisible opacity-0 duration-200"
                }`}
              >
                <p className="max-w-[712px] pb-5 text-sm leading-5 text-white/50 lg:pb-8 lg:text-base lg:leading-[1.4]">
                  {item.answer}
                </p>
              </div>
            </div>
            <div className="absolute inset-x-0 -bottom-px hidden dash-x text-white/6 lg:block" />
          </div>
        );
      })}
    </div>
  );
}
