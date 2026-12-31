"use client";

import Image from "next/image";
import { Artwork } from "@/components/ui/artwork";
import { useRef } from "react";
import type { problemContent } from "../home.content";
import { useTimeline } from "../hooks/use-timeline";
import {
  CARD_MOMENTS,
  cardSteps,
  STILL_STEPS,
} from "./attack-surface-card.steps";
import { AttackSurfaceMap } from "./attack-surface-map";
import { ScannerReport } from "./scanner-report";

type Slide = (typeof problemContent)["slides"][number];

type AttackSurfaceCardProps = {
  slides: readonly Slide[];
  artAlt: string;
  /** The artwork loads when the page gets close to it. */
  isLoaded: boolean;
  isPlaying: boolean;
  /** Shows one slide as a still picture, for visitors who want less motion. */
  still?: number;
};

function getSlide(step: number) {
  if (step >= cardSteps.report) return 2;
  return step >= cardSteps.cve ? 1 : 0;
}

/** Slides share one place, so the card keeps the height of the tallest. */
function slideLook(index: number, current: number) {
  return `[grid-area:1/1] transition-[opacity,translate,visibility] duration-500 ${index === current ? "delay-300" : `invisible opacity-0 ${index < current ? "-translate-y-2" : "translate-y-2"}`}`;
}

/** Shows which of the three slides is playing. */
function SlideMarks({ current }: { current: number }) {
  return (
    <div className="absolute top-[calc(var(--unit)*9.88)] left-[calc(var(--unit)*10.5)] flex flex-col gap-[calc(var(--unit)*6)] max-md:[--unit:calc(100cqw/321)]">
      {[0, 1, 2].map((index) => {
        const distance = Math.abs(index - current);
        const look = [
          "w-[calc(var(--unit)*38)] bg-[#d9aaf0]",
          "w-[calc(var(--unit)*29)] bg-white/30",
          "w-[calc(var(--unit)*14)] bg-white/15",
        ][distance];

        return (
          <span
            key={index}
            className={`h-[calc(var(--unit)*4)] transition-[width,background-color] duration-600 ease-glide ${look}`}
          />
        );
      })}
    </div>
  );
}

/**
 * The Figma storyboard "Problem Section Illustration": the attack surface
 * grows, a critical CVE drops, and the scanner buries the team in maybes. It
 * plays by itself, unless `still` picks the slide.
 */
export function AttackSurfaceCard({
  slides,
  artAlt,
  isLoaded,
  isPlaying,
  still,
}: AttackSurfaceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const played = useTimeline(
    cardRef,
    CARD_MOMENTS,
    isPlaying && still === undefined,
  );
  const step = still === undefined ? played : STILL_STEPS[still];
  const current = getSlide(step);

  return (
    <div
      ref={cardRef}
      className="flex w-full max-w-[1142px] flex-col bg-ink p-3 lg:p-4"
    >
      <div className="grid pt-2 pb-4 lg:pt-3 lg:pb-[38px] lg:text-center">
        {slides.map(({ title }, index) => (
          <h3
            key={title}
            className={`type-title text-xl leading-6 lg:text-2xl lg:leading-[1.2] ${slideLook(index, current)}`}
          >
            {title}
          </h3>
        ))}
      </div>

      <div className="@container">
        <div
          role="img"
          aria-label={artAlt}
          className="relative aspect-[321/290] overflow-hidden bg-panel-raised [--unit:calc(100cqw/415)] md:aspect-[1110/611] md:[--unit:calc(100cqw/1110)]"
        >
          <noscript>
            <Image
              src="/images/home/attack-surface.webp"
              alt=""
              fill
              sizes="(min-width: 1206px) 1110px, 92vw"
              className="object-cover"
            />
          </noscript>
          {isLoaded && (
            <>
              <Artwork
                src="/images/home/map-paper"
                widths={[1110, 2220, 3330]}
                sizes="(min-width: 1206px) 1110px, (min-width: 768px) 92vw, 135vw"
                className="absolute inset-0 size-full object-cover"
              />
              <AttackSurfaceMap step={step} />
              <ScannerReport step={step} />
              <SlideMarks current={current} />
            </>
          )}
        </div>
      </div>

      <div className="grid pt-4 pb-2 text-white/60 lg:pt-[26px] lg:pb-0">
        {slides.map(({ title, stat, statText, isStatWide, text }, index) => (
          <div
            key={title}
            className={`flex flex-col-reverse justify-end gap-4 md:flex-row md:items-center md:justify-between md:gap-10 ${slideLook(index, current)}`}
          >
            <p className="flex shrink-0 items-center gap-4 md:gap-[18px] lg:gap-[27px]">
              <span className="text-[40px] leading-[48px] tracking-[-0.03em] text-lilac-bright lg:text-[42px] lg:leading-[55px] lg:tracking-[-0.02em]">
                {stat}
              </span>
              <span
                className={`max-w-[254px] type-body max-md:-my-1.5 max-md:shrink max-md:tracking-normal ${isStatWide ? "lg:max-w-[344px]" : ""}`}
              >
                {statText}
              </span>
            </p>
            <p className="type-body max-md:tracking-normal md:max-w-[505px] lg:pb-[10px]">
              {text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
