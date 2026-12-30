"use client";

import { Artwork } from "@/components/ui/artwork";
import { type MouseEvent, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ButtonLink } from "@/components/ui/button";
import { routes } from "@/config/routes";
import type { HowItWorksItem } from "../home.types";
import { useAutoAdvance } from "../hooks/use-auto-advance";

type HowItWorksTabsProps = {
  items: readonly HowItWorksItem[];
  screenshotAlt: string;
};

/** The design shows the second item open, and only it has final copy. */
const INITIAL_ITEM = 1;

/** How long an item stays open before the next one opens by itself. */
const INTERVAL = 5000;

/** Space around an item. The open one has more, and it replaces its neighbour's. */
function getSpacing(index: number, active: number, count: number) {
  const isLast = index === count - 1;
  if (index === active) {
    return `${index === 0 ? "" : "pt-8 lg:pt-16"} ${isLast ? "" : "pb-8 lg:pb-16"}`;
  }
  return isLast || index === active - 1 ? "" : "pb-6 lg:pb-8";
}

/**
 * One item is open at a time. On desktop the next one opens after a while, and
 * clicking or tapping a title opens it at any time.
 */
export function HowItWorksTabs({ items, screenshotAlt }: HowItWorksTabsProps) {
  const [active, setActive] = useState(INITIAL_ITEM);
  const listRef = useRef<HTMLDivElement>(null);

  useAutoAdvance(listRef, {
    interval: INTERVAL,
    current: active,
    onAdvance: () => setActive((active + 1) % items.length),
  });

  function select(event: MouseEvent<HTMLButtonElement>, index: number) {
    // Below `lg` the item above closes at once. Scroll by the same amount, so
    // the tapped title stays under the finger.
    const button = event.currentTarget;
    const before = button.getBoundingClientRect().top;
    flushSync(() => setActive(index));
    if (window.matchMedia("(min-width: 64rem)").matches) return;
    window.scrollBy({
      top: button.getBoundingClientRect().top - before,
      behavior: "instant",
    });
  }

  return (
    <div className="mt-8 [overflow-anchor:none] lg:mt-[87px] lg:flex lg:min-h-[500px] lg:items-start lg:justify-between lg:gap-10">
      <div
        ref={listRef}
        className="flex gap-3 self-stretch lg:w-[377px] lg:shrink-0"
      >
        <div className="hidden dash-y shrink-0 text-white/25 lg:block" />
        <ol className="flex w-full flex-col">
          {items.map((item, index) => {
            const isOpen = index === active;
            const panelId = `how-it-works-${index + 1}`;

            return (
              <li
                key={item.title}
                className={`ease-glide lg:transition-[padding] lg:duration-450 ${getSpacing(index, active, items.length)}`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={(event) => select(event, index)}
                    className={`tap-area flex w-fit items-end gap-2 rounded-[2px] text-left type-title text-2xl leading-[29px] ease-glide lg:transition-[padding,color,background-color] lg:duration-450 ${
                      isOpen
                        ? "bg-control p-2 text-white/90"
                        : "bg-control/0 text-white/40 hover:text-white/70 lg:text-white/32"
                    }`}
                  >
                    <span
                      className={`mr-[-0.13em] pb-[2px] type-label tracking-[0.13em] ${isOpen ? "opacity-78 max-lg:pb-0" : ""}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="relative max-lg:top-[0.5px]">
                      {item.title}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  className={`grid ease-glide lg:transition-[grid-template-rows] lg:duration-450 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div
                    className={`min-h-0 overflow-hidden transition-[opacity,visibility] motion-reduce:delay-0 ${
                      isOpen
                        ? "duration-300 lg:delay-120"
                        : "invisible opacity-0 duration-0 lg:duration-150"
                    }`}
                  >
                    <p className="pt-6 type-body text-white/80">
                      {item.description}
                    </p>
                    <Artwork
                      src="/images/home/product-screen-mobile"
                      widths={[1035]}
                      alt={screenshotAlt}
                      width={345}
                      height={208}
                      className="mt-6 h-auto w-full lg:hidden"
                    />
                    <ButtonLink
                      href={routes.howCypenWorks}
                      variant="secondary"
                      accent="orange"
                      size="lg"
                      className="mt-6 max-lg:hidden"
                    >
                      Learn more
                      <span className="sr-only"> about {item.title}</span>
                    </ButtonLink>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <Artwork
        src="/images/home/product-screen"
        widths={[794, 1588, 2382]}
        alt={screenshotAlt}
        width={794}
        height={489}
        sizes="(min-width: 1440px) 794px, 56vw"
        className="hidden h-auto w-[794px] min-w-0 shrink lg:block"
      />
    </div>
  );
}
