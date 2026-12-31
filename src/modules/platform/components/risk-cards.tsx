"use client";

import Image from "next/image";
import { type MouseEvent, useState } from "react";
import { flushSync } from "react-dom";
import type { Risk } from "../platform.content";

type RiskCardsProps = { risks: readonly Risk[] };

/**
 * One card is always open. Hovering, focusing or tapping another opens it and
 * closes the last. On phones the open card is taller, elsewhere none change size.
 */
export function RiskCards({ risks }: RiskCardsProps) {
  const [active, setActive] = useState(0);

  function select(event: MouseEvent<HTMLButtonElement>, index: number) {
    // On phones the card above closes at once. Scroll by the same amount, so
    // the tapped card stays under the finger.
    const button = event.currentTarget;
    const before = button.getBoundingClientRect().top;
    flushSync(() => setActive(index));
    const moved = button.getBoundingClientRect().top - before;
    if (moved && !window.matchMedia("(min-width: 48rem)").matches) {
      window.scrollBy({ top: moved, behavior: "instant" });
    }
  }

  return (
    <ul className="mt-8 grid gap-4 [overflow-anchor:none] md:grid-cols-2 lg:mt-[60px] lg:grid-cols-3 lg:gap-[17px]">
      {risks.map(({ icon, title, text, examples }, index) => {
        const isOpen = index === active;

        return (
          <li
            key={icon}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(index);
            }}
            className={`relative isolate flex flex-col overflow-hidden border p-6 transition-[background-color,border-color] duration-300 ease-out md:min-h-[30rem] lg:min-h-[34rem] xl:min-h-[455px] ${
              isOpen
                ? "border-lilac/30 bg-violet-surface"
                : "border-white/8 bg-panel"
            }`}
          >
            <Image
              src="/images/platform/glyphs.webp"
              alt=""
              width={1500}
              height={735}
              sizes="474px"
              className={`absolute top-[-53px] left-24 -z-10 h-[232px] w-[474px] max-w-none transition-opacity duration-300 ease-out md:left-[calc(100%-148px)] md:h-[139px] md:w-[284px] ${isOpen ? "opacity-40" : "opacity-0"}`}
            />
            <Image
              src={`/images/platform/risk-${icon}.svg`}
              alt=""
              width={42}
              height={42}
              className={`size-[41.652px] shrink-0 transition-opacity duration-300 ease-out ${isOpen ? "opacity-90" : "opacity-32"}`}
            />
            {/* The space above the text shrinks as the space below it grows. */}
            <div
              aria-hidden="true"
              className={`shrink-0 basis-8 transition-[flex-grow] duration-300 ease-out md:basis-6 ${isOpen ? "grow-0" : "md:grow"}`}
            />
            <div>
              <h3
                className={`type-title text-lg md:text-2xl ${index < 3 ? "leading-[20.25px] md:leading-[27px]" : "font-sans leading-[23px] md:leading-[31px]"}`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`risk-${icon}`}
                  onClick={(event) => select(event, index)}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible")) {
                      setActive(index);
                    }
                  }}
                  className="text-left outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-lilac"
                >
                  {title}
                </button>
              </h3>
              <p className="mt-2 leading-[21px] tracking-[-0.02em] text-white/64 md:text-lg md:leading-[23px] md:text-white/70">
                {text}
              </p>
            </div>
            <div
              aria-hidden="true"
              className={`max-md:hidden ${isOpen ? "grow" : "grow-0"} transition-[flex-grow] duration-300 ease-out`}
            />
            <div
              id={`risk-${icon}`}
              className={`grid transition-[opacity,visibility] ease-out md:absolute md:inset-x-6 md:bottom-[25px] ${isOpen ? "duration-300 md:delay-75" : "invisible opacity-0 duration-100 max-md:grid-rows-[0fr] max-md:duration-0"}`}
            >
              <ul className="flex min-h-0 flex-col gap-2 overflow-hidden md:gap-0">
                {examples.map((example) => (
                  <li
                    key={example}
                    className="relative py-2 pl-3.5 leading-6 before:absolute before:top-5 before:left-0 before:size-1.5 before:bg-[#d9d9d9] first:max-md:mt-8 md:pl-[18px] md:text-lg md:leading-[23.4px] md:tracking-[-0.02em] md:before:top-[17px] md:before:bg-lilac-text"
                  >
                    {example}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
