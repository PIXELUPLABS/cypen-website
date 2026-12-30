"use client";

import { Artwork } from "@/components/ui/artwork";
import { type ComponentProps, useRef } from "react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { useIsNear } from "@/lib/use-is-near";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useCardPosition } from "../hooks/use-card-position";
import { useScrollMoments } from "../hooks/use-scroll-moments";
import { AttackSurfaceCard } from "./attack-surface-card";
import { ExposedScene, sceneSteps } from "./exposed-scene";

/** How far the visitor scrolls while pinned, in `svh`. Same as `after:h-` below. */
const PINNED_SCROLL = 320;

/**
 * When each step of `sceneSteps` starts, then the card, in `svh` scrolled since
 * the section was pinned. The laptop arrives on the way in. The card keeps the
 * rest of the scroll to itself, so it is not scrolled past as it starts.
 */
const MOMENTS = [-33, 0, 31, 62, 101, 121, 141, 161, 191].map(
  (distance) => distance / PINNED_SCROLL,
);

/**
 * For visitors who want less motion: the finished scene from the start, then
 * the three slides of the card as still pictures. Only scrolling changes them.
 */
const CALM_MOMENTS = [80, 160, 240].map((distance) => distance / PINNED_SCROLL);

type ProblemIntroProps = {
  eyebrow: string;
  title: string;
  description: readonly string[];
  sceneAlt: string;
  slides: ComponentProps<typeof AttackSurfaceCard>["slides"];
  slidesAlt: string;
};

/**
 * The Figma storyboard "Are we exposed", told by scrolling: news breaks, the
 * CEO calls, and the heading arrives when the question is asked. The section
 * stays pinned meanwhile. The attack surface card then takes the scene's place
 * and plays by itself.
 */
export function ProblemIntro({
  eyebrow,
  title,
  description,
  sceneAlt,
  slides,
  slidesAlt,
}: ProblemIntroProps) {
  const pinnedRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const isCalm = useReducedMotion();
  const reached = useScrollMoments(pinnedRef, isCalm ? CALM_MOMENTS : MOMENTS);
  const step = isCalm ? sceneSteps.newsAgain + reached : reached;
  useCardPosition(pinnedRef, cardRef);
  // The drawing is below the fold, so it loads only when the page gets close.
  const isNear = useIsNear(pinnedRef, 1200);
  const isHandedOver = step > sceneSteps.newsAgain;
  const isAsked = step >= sceneSteps.answered;
  const isThinking = step >= sceneSteps.thinking;

  return (
    // The empty space at the end is how far the visitor scrolls while pinned.
    <div className="after:block after:h-[320svh] noscript:after:hidden">
      {/*
       * Centres the scene on the screen, which is `--story` tall with its
       * heading. When the card takes over, all of it glides up just enough to
       * show the whole card.
       */}
      <div
        ref={pinnedRef}
        className={`sticky scroll-mt-(--scene-pin) transition-[top] duration-900 ease-glide [--card-pin:max(100svh-var(--card-bottom)-24px,24px-var(--card-top))] [--scene-pin:clamp(-64px,(100svh-var(--story))/2-64px,0px)] [--story:530px] lg:[--scene-pin:clamp(-100px,(100svh-var(--story))/2-120px,0px)] lg:[--story:746px] ${isHandedOver ? "top-[min(var(--scene-pin),var(--card-pin))]" : "top-(--scene-pin)"}`}
      >
        <Artwork
          src="/images/home/problem-texture"
          width={1440}
          height={811}
          widths={[1440, 2160, 2880, 4320]}
          sizes="(min-width: 1440px) 100vw, 1440px"
          className="absolute top-0 hidden w-full lg:block"
        />
        <Container className="relative flex flex-col items-center pt-16 pb-[65px] lg:pt-[120px] lg:pb-[116.2px]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2
            id="problem-title"
            className={`relative mt-4 text-center type-heading transition-[opacity,translate] duration-600 ease-glide max-lg:top-px lg:mt-6 ${isAsked ? "" : "translate-y-3 opacity-0 noscript:translate-y-0 noscript:opacity-100"}`}
          >
            {title}
          </h2>
          <p
            className={`mt-4 max-w-[345px] text-center type-body transition-colors duration-600 md:max-w-[602px] lg:mt-3 lg:leading-[21px] ${isThinking ? "text-white/60" : "text-white"}`}
          >
            {description.map((clause, index) => (
              <span
                key={clause}
                className={`transition-opacity duration-500 ${isAsked ? "" : "opacity-0 noscript:opacity-100"}`}
                style={{
                  transitionDelay: isAsked
                    ? `${500 + index * 350}ms`
                    : undefined,
                }}
              >
                {index > 0 && " "}
                {clause}
              </span>
            ))}
          </p>
          {/* The card's height is kept from the start, so the page never jumps. */}
          <div className="relative w-full pt-8 lg:pt-20">
            <div
              className={`absolute inset-x-0 top-10 flex justify-center transition-[opacity,scale,visibility] duration-700 ease-in-out will-change-[opacity,scale] lg:top-[61px] noscript:hidden ${isHandedOver ? "invisible scale-97 opacity-0" : ""}`}
            >
              <ExposedScene
                step={step}
                isLoaded={isNear}
                alt={sceneAlt}
                className="max-w-[min(725px,(100svh-290px)*1.416)] lg:left-[20.8px]"
              />
            </div>
            {/* Not fully see-through, so the browser draws it before it fades in. */}
            <div
              ref={cardRef}
              className={`flex justify-center transition-[opacity,translate] duration-1100 ease-out will-change-[opacity,translate] noscript:translate-y-0 noscript:opacity-100 ${isHandedOver ? "delay-350" : "translate-y-8 opacity-[0.001]"}`}
            >
              <AttackSurfaceCard
                slides={slides}
                artAlt={slidesAlt}
                isLoaded={isNear}
                isPlaying={isHandedOver}
                still={isCalm ? Math.max(0, reached - 1) : undefined}
              />
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
