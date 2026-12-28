"use client";

import { useScrollSteps } from "../hooks/use-scroll-steps";
import type { SolutionStep } from "../home.types";
import { SolutionStepsDesktop } from "./solution-steps-desktop";
import { SolutionStepsMobile } from "./solution-steps-mobile";

type SolutionStepperProps = { steps: readonly SolutionStep[] };

export function SolutionStepper({ steps }: SolutionStepperProps) {
  const { trackRef, pinnedRef, active, goTo } = useScrollSteps(steps.length);

  return (
    <>
      <div
        ref={trackRef}
        className="mt-14 hidden h-[2570px] w-full self-stretch lg:block"
      >
        <div
          ref={pinnedRef}
          className="sticky top-[calc(50svh-385px)] h-[770px]"
        >
          <SolutionStepsDesktop steps={steps} active={active} onSelect={goTo} />
        </div>
      </div>
      <SolutionStepsMobile steps={steps} active={active} onSelect={goTo} />
    </>
  );
}
