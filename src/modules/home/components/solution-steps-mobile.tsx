import type { MouseEvent } from "react";
import { ButtonLink } from "@/components/ui/button";
import type { SolutionStep } from "../home.types";
import { useSteadyScroll } from "../hooks/use-steady-scroll";
import { SolutionIllustration } from "./solution-illustration";

type SolutionStepsProps = {
  steps: readonly SolutionStep[];
  active: number;
  onSelect: (step: number) => void;
};

/** Opens a row that is otherwise folded to nothing. */
function getFold(isOpen: boolean) {
  return `grid transition-[grid-template-rows,margin] duration-500 ease-glide ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`;
}

/** The old copy leaves quickly, and the new one appears once there is room. */
function getFade(isOpen: boolean) {
  return `min-h-0 overflow-y-clip transition-[opacity,visibility] motion-reduce:delay-0 ${isOpen ? "delay-150 duration-350" : "invisible opacity-0 duration-200"}`;
}

/** An accordion: the open step shows its illustration and copy in place. */
export function SolutionStepsMobile({
  steps,
  active,
  onSelect,
}: SolutionStepsProps) {
  const steadyScroll = useSteadyScroll();

  function select(event: MouseEvent<HTMLButtonElement>, index: number) {
    if (index === active) return;
    const title = event.currentTarget;
    const panel = title.nextElementSibling?.firstElementChild;
    steadyScroll(title, title.offsetHeight + (panel?.scrollHeight ?? 0));
    onSelect(index);
  }

  return (
    <ul className="mt-10 flex w-full flex-col gap-8 [overflow-anchor:none] lg:hidden">
      {steps.map((step, index) => {
        const isActive = index === active;
        const panelId = `solution-step-${index + 1}`;

        return (
          <li key={step.name}>
            <div className={getFold(isActive)}>
              <div className={getFade(isActive)}>
                <p className="relative -top-px pb-[5px] type-label text-[10.5px] leading-[13px] tracking-[-0.02em] text-[#313131]/60">
                  {String(index + 1).padStart(2, "0")}
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-expanded={isActive}
              aria-controls={panelId}
              onClick={(event) => select(event, index)}
              className={`tap-area isolate block type-title text-2xl leading-[26px] tracking-[var(--display-tracking-offset)] transition-colors duration-500 ease-glide ${isActive ? "text-black/80" : "text-black/20"}`}
            >
              <span
                className={`absolute top-[3px] -right-1.5 -left-0.5 -z-10 h-[22.8px] bg-highlight transition-[clip-path] duration-500 ease-glide ${isActive ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)]"}`}
              />
              <span className="relative top-px">{step.name}</span>
            </button>

            <div
              id={panelId}
              // Leaves room for the focus ring of the link at the bottom.
              className={`${getFold(isActive)} ${isActive ? "-mb-1.5" : ""}`}
            >
              <div className={getFade(isActive)}>
                <div className="pt-[31.4px] pb-1.5 md:flex md:items-center md:gap-10">
                  <SolutionIllustration
                    names={[step.illustration]}
                    isPlaying={isActive}
                    className="mx-auto max-[341px]:left-0 max-[341px]:-ml-2.5 max-md:-left-[3.5px] md:mx-0 md:shrink-0"
                  />
                  <div className="mt-10 flex gap-[11px] md:mt-0">
                    <div className="dash-y shrink-0 text-black/25" />
                    <div className="flex flex-col gap-[35px]">
                      <p className="type-label tracking-[-0.02em] text-[#313131]/60">
                        {step.label}
                      </p>
                      <p className="type-body text-black/80">
                        {step.description}
                      </p>
                      <ButtonLink
                        href={step.href}
                        variant="secondary"
                        accent="orange"
                      >
                        Learn more
                        <span className="sr-only"> about {step.name}</span>
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
