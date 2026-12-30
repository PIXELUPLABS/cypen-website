"use client";

import { type ReactNode, useRef, useState } from "react";
import type { testimonialContent } from "../home.content";
import { useAutoAdvance } from "../hooks/use-auto-advance";

/** How long a quote stays, in milliseconds. */
const INTERVAL = 7000;

type TestimonialQuotesProps = {
  items: (typeof testimonialContent)["items"];
  /** The drawings behind the text. */
  children: ReactNode;
};

/**
 * The card stays still and only its text changes, after a while or from the
 * bars below. The quotes share one place, so the card keeps the height of the
 * longest.
 */
export function TestimonialQuotes({ items, children }: TestimonialQuotesProps) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useAutoAdvance(ref, {
    interval: INTERVAL,
    current: active,
    onAdvance: () => setActive((active + 1) % items.length),
    runsOnPhones: true,
  });

  return (
    <div
      ref={ref}
      className="mt-6 lg:absolute lg:top-[123px] lg:right-1.5 lg:left-[29.13%] lg:mt-0"
    >
      <div className="relative grid min-h-[307px] overflow-clip bg-panel p-6 lg:h-[445px] lg:bg-panel-raised lg:px-[18px] lg:pt-[168px] lg:pb-[18px]">
        {children}
        {items.map(({ quote, author }, index) => (
          // The old text is gone before the new one comes, so they never overlap.
          <figure
            key={author}
            className={`relative flex flex-col justify-between gap-6 transition-[opacity,visibility] [grid-area:1/1] motion-reduce:delay-0 ${index === active ? "delay-350 duration-600 ease-out" : "invisible opacity-0 duration-350 ease-in"}`}
          >
            <blockquote className="max-w-[718px] text-lg leading-7 tracking-[-0.01em] text-white/80 max-md:max-w-[294px] lg:text-2xl lg:leading-[31px]">
              <p>{quote}</p>
            </blockquote>
            <figcaption className="font-paper text-xs leading-[14px] tracking-[-0.02em] text-white/40 uppercase max-lg:relative max-lg:top-px lg:text-lg lg:leading-[22px]">
              {author}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-6 flex gap-1.5 lg:mt-8">
        {items.map(({ author }, index) => (
          <button
            key={author}
            type="button"
            aria-label={`Show testimonial ${index + 1} of ${items.length}`}
            aria-current={index === active}
            onClick={() => setActive(index)}
            className={`relative h-[7px] transition-[width,background-color] duration-600 ease-glide after:absolute after:-inset-x-[3px] after:-inset-y-3 ${index === active ? "w-[49.6px] bg-rust" : "w-[21px] bg-[#2d2d2d] hover:bg-[#4a4a4a]"}`}
          />
        ))}
      </div>
    </div>
  );
}
