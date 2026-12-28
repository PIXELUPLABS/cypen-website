"use client";

import { type ComponentProps, useRef } from "react";
import { useIsNear } from "../hooks/use-is-near";
import { useTimeline } from "../hooks/use-timeline";
import { AttackSurfaceCard } from "./attack-surface-card";
import { ExposedScene, sceneSteps } from "./exposed-scene";

/** When each step of `sceneSteps` starts, in milliseconds. */
const MOMENTS = [0, 350, 1600, 2900, 5200, 6100, 6800, 7600] as const;

/** How long the finished scene stays before the card replaces it. */
const HANDOVER = [2400] as const;

type ProblemIntroProps = {
  title: string;
  description: readonly string[];
  sceneAlt: string;
  slides: ComponentProps<typeof AttackSurfaceCard>["slides"];
  slidesAlt: string;
};

/**
 * The Figma storyboard "Are we exposed": news breaks, the CEO calls, and the
 * heading arrives when the question is asked. The attack surface card then
 * takes the scene's place.
 */
export function ProblemIntro({
  title,
  description,
  sceneAlt,
  slides,
  slidesAlt,
}: ProblemIntroProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const step = useTimeline(sceneRef, MOMENTS);
  // The drawing is below the fold, so it loads only when the page gets close.
  const isNear = useIsNear(sceneRef, 1200);
  const isHandedOver =
    useTimeline(sceneRef, HANDOVER, {
      isEnabled: step >= sceneSteps.newsAgain,
      keepsPaceWhenReduced: true,
    }) > 0;
  const isAsked = step >= sceneSteps.answered;
  const isThinking = step >= sceneSteps.thinking;

  return (
    <>
      <h2
        id="problem-title"
        className={`mt-4 text-center type-heading transition-[opacity,translate] duration-600 ease-glide lg:mt-6 ${isAsked ? "" : "translate-y-3 opacity-0 noscript:translate-y-0 noscript:opacity-100"}`}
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
              transitionDelay: isAsked ? `${500 + index * 350}ms` : undefined,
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
          ref={sceneRef}
          className={`absolute inset-x-0 top-10 flex justify-center transition-[opacity,scale,visibility] duration-700 ease-in-out will-change-[opacity,scale] lg:top-[61px] noscript:hidden ${isHandedOver ? "invisible scale-97 opacity-0" : ""}`}
        >
          <ExposedScene
            step={step}
            isLoaded={isNear}
            alt={sceneAlt}
            className="lg:left-[20.8px]"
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
    </>
  );
}
