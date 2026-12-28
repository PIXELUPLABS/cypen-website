import { ButtonLink } from "@/components/ui/button";
import type { SolutionStep } from "../home.types";
import { SolutionCard, SolutionIllustration } from "./solution-illustration";

type SolutionStepsProps = {
  steps: readonly SolutionStep[];
  active: number;
  onSelect: (step: number) => void;
};

/** An accordion: the open step shows its illustration and copy in place. */
export function SolutionStepsMobile({
  steps,
  active,
  onSelect,
}: SolutionStepsProps) {
  return (
    <ul className="mt-10 flex w-full flex-col gap-8 lg:hidden">
      {steps.map((step, index) => {
        const isActive = index === active;
        const panelId = `solution-step-${index + 1}`;

        return (
          <li key={step.name}>
            {isActive && (
              <p className="pb-[5px] type-label text-[10.5px] leading-[13px] tracking-[-0.02em] text-[#313131]/60">
                {String(index + 1).padStart(2, "0")}
              </p>
            )}
            <button
              type="button"
              aria-expanded={isActive}
              aria-controls={panelId}
              onClick={() => onSelect(index)}
              className={`tap-area isolate block type-title text-2xl leading-[1.1] tracking-[var(--display-tracking-offset)] ${isActive ? "text-black/80" : "text-black/20"}`}
            >
              {isActive && (
                <span className="absolute -inset-x-0.5 top-[3px] -z-10 h-[22.8px] bg-highlight" />
              )}
              {step.name}
            </button>

            <div
              id={panelId}
              hidden={!isActive}
              className="pt-[30.6px] md:items-center md:gap-10 md:[&:not([hidden])]:flex"
            >
              <SolutionIllustration className="mx-auto max-[341px]:-ml-2.5 max-md:h-[272px] md:mx-0 md:shrink-0">
                <SolutionCard card={step.card} />
              </SolutionIllustration>
              <div className="mt-10 flex gap-3 md:mt-0">
                <div className="dash-y shrink-0 text-black/25" />
                <div className="flex flex-col gap-[35px]">
                  <p className="type-label tracking-[-0.02em] text-[#313131]/60">
                    {step.label}
                  </p>
                  <p className="type-body text-black/80">{step.description}</p>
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
          </li>
        );
      })}
    </ul>
  );
}
