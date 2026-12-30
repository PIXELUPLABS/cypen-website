"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useAutoplayPause } from "../hooks/use-autoplay-pause";
import type { Step } from "../platform.content";

type StepsProps = { steps: readonly Step[] };

/**
 * On desktop one step is open at a time, beside its illustration. The line
 * above it is a timer: when it is full the next step opens. Clicking a title
 * opens that step. Below `lg` every step is open, one under the other.
 */
export function Steps({ steps }: StepsProps) {
  const [active, setActive] = useState(0);
  /** How often each step has opened. A new count starts its timer again. */
  const [runs, setRuns] = useState(() => steps.map(() => 0));
  const rootRef = useRef<HTMLDivElement>(null);
  const isPaused = useAutoplayPause(rootRef);

  function open(next: number) {
    if (next === active) return;
    setActive(next);
    setRuns(runs.map((run, index) => (index === next ? run + 1 : run)));
  }

  return (
    <div
      ref={rootRef}
      className="mt-8 lg:mt-20 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-12 xl:grid-cols-[minmax(0,464fr)_minmax(0,864fr)]"
    >
      <ol className="flex flex-col gap-4 max-lg:mx-auto max-lg:max-w-[640px] lg:min-h-[540px] lg:gap-0 lg:border-b lg:border-white/12 xl:min-h-full">
        {steps.map(({ image, title, text, imageAlt }, index) => {
          const isOpen = index === active;
          const number = String(index + 1).padStart(2, "0");

          // The large number keeps the list full when a switch is interrupted.
          return (
            <li
              key={image}
              className={`relative border-t border-white/12 pt-6 ease-in-out max-lg:pb-2 lg:pt-0 lg:transition-[flex-grow] lg:duration-550 ${isOpen ? "grow-1000" : "grow-0"}`}
            >
              {/* A closing step's line stops where it is and fades out. */}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -top-px h-0.5 bg-white/12 transition-opacity duration-550 ease-in-out max-lg:hidden ${isOpen ? "" : "opacity-0"}`}
              >
                <span
                  key={runs[index]}
                  onAnimationEnd={() => open((index + 1) % steps.length)}
                  className={`block h-full origin-left bg-lilac motion-safe:animate-fill ${isOpen && !isPaused ? "" : "[animation-play-state:paused]!"}`}
                />
              </span>
              <Image
                src={`/images/platform/${image}-mobile.webp`}
                alt={imageAlt}
                width={1035}
                height={768}
                sizes="(min-width: 1024px) 1px, (min-width: 768px) 640px, 100vw"
                className="mb-4 h-auto w-full max-md:aspect-[345/256] lg:hidden"
              />
              <h3 className="type-title text-xl leading-6 max-md:tracking-[-0.011em] lg:text-2xl lg:leading-[30px]">
                <span className="flex items-center gap-3 lg:hidden">
                  <span className="type-label tracking-normal text-lilac">
                    {number}
                  </span>
                  {title}
                </span>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`step-${number}`}
                  onClick={() => open(index)}
                  className={`flex w-full gap-6 pr-4 text-left decoration-lilac decoration-1 underline-offset-4 transition-[color,padding] duration-550 ease-in-out outline-none focus-visible:underline max-lg:hidden ${isOpen ? "pt-[33px] pb-4 text-white" : "py-7 text-white/40 hover:text-white/70"}`}
                >
                  <span
                    className={`type-label leading-[30px] tracking-normal transition-[color,translate] duration-550 ease-in-out ${isOpen ? "translate-y-[3px] text-lilac" : ""}`}
                  >
                    {number}
                  </span>
                  {title}
                </button>
              </h3>
              <div
                id={`step-${number}`}
                className={`grid ease-in-out lg:transition-[grid-template-rows] lg:duration-550 ${isOpen ? "lg:grid-rows-[1fr]" : "lg:grid-rows-[0fr]"}`}
              >
                <div
                  className={`min-h-0 overflow-hidden lg:transition-[opacity,visibility] ${isOpen ? "motion-reduce:delay-0 lg:delay-120 lg:duration-350" : "lg:invisible lg:opacity-0 lg:duration-200"}`}
                >
                  <p className="mt-2 leading-[21px] tracking-[-0.02em] text-white/80 lg:mt-0 lg:pr-4 lg:pb-8 lg:pl-[41px] lg:leading-6 lg:text-white/64">
                    {text}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/*
        The two images of a switch add up to exactly one, so the parts they
        share don't dim halfway. Each has its own layer, ready before it shows.
      */}
      <div className="relative isolate aspect-[864/640] max-lg:hidden">
        {steps.map(({ image, imageAlt }, index) => (
          <Image
            key={image}
            src={`/images/platform/${image}.webp`}
            alt={imageAlt}
            aria-hidden={index !== active}
            fill
            sizes="(min-width: 1440px) 864px, (min-width: 1024px) 60vw, 1px"
            className={`mix-blend-plus-lighter transition-opacity duration-550 ease-in-out will-change-[opacity] ${index === active ? "" : "opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
}
