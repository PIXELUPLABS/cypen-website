"use client";

import { Artwork } from "@/components/ui/artwork";
import { type ComponentProps, useRef } from "react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { useIsNear } from "@/lib/use-is-near";
import { useScrollMoments } from "../hooks/use-scroll-moments";
import { AttackSurfaceCard } from "./attack-surface-card";
import { ExposedScene, sceneSteps } from "./exposed-scene";

/**
 * When each step of `sceneSteps` starts, then the card, as parts of the scroll
 * while the section is pinned. The laptop arrives on the way in.
 */
const MOMENTS = [-0.15, 0, 0.14, 0.28, 0.46, 0.55, 0.64, 0.73, 0.87] as const;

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
  const step = useScrollMoments(pinnedRef, MOMENTS);
  // The drawing is below the fold, so it loads only when the page gets close.
  const isNear = useIsNear(pinnedRef, 1200);
  const isHandedOver = step > sceneSteps.newsAgain;
  const isAsked = step >= sceneSteps.answered;
  const isThinking = step >= sceneSteps.thinking;

  return (
    // The empty space at the end is how far the visitor scrolls while pinned.
    <div className="after:block after:h-[220svh] noscript:after:hidden">
      {/* Centres the scene on the screen, which is `--story` tall with its heading. */}
      <div
        ref={pinnedRef}
        className="sticky top-[clamp(-64px,(100svh-var(--story))/2-64px,0px)] [--story:530px] lg:top-[clamp(-100px,(100svh-var(--story))/2-120px,0px)] lg:[--story:746px]"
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
              className={`flex justify-center transition-[opacity,translate] duration-1100 ease-out will-change-[opacity,translate] noscript:translate-y-0 noscript:opacity-100 ${isHandedOver ? "delay-350" : "translate-y-8 opacity-[0.001]"}`}
            >
              <AttackSurfaceCard
                slides={slides}
                artAlt={slidesAlt}
                isLoaded={isNear}
                isPlaying={isHandedOver}
              />
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
