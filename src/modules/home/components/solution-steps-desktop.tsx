import { ButtonLink } from "@/components/ui/button";
import { CrossDotsIcon, PlusIcon } from "@/components/ui/icons";
import type { SolutionStep } from "../home.types";
import { SolutionCard, SolutionIllustration } from "./solution-illustration";

type SolutionStepsProps = {
  steps: readonly SolutionStep[];
  active: number;
  onSelect: (step: number) => void;
};

/** Where a name sits in the list, by its distance from the current step. */
const slots = {
  above: "invisible -translate-y-[135px] opacity-0",
  previous: "translate-y-0",
  current: "translate-y-[159px]",
  next: "translate-y-[294.4px]",
  below: "invisible translate-y-[430px] opacity-0",
} as const;

function getSlot(distance: number) {
  if (distance < -1) return "above";
  if (distance === -1) return "previous";
  if (distance === 0) return "current";
  if (distance === 1) return "next";
  return "below";
}

/** The old step fades out first, then the new one fades in, so text never overlaps. */
function getFade(index: number, active: number) {
  if (index === active) {
    return "transition-[opacity,translate,visibility] duration-500 delay-250 ease-out motion-reduce:delay-0";
  }
  const offset = index < active ? "-translate-y-3" : "translate-y-3";
  return `invisible opacity-0 transition-[opacity,translate,visibility] duration-300 ease-in ${offset}`;
}

const corners = [
  "top-[168.5px] left-[31.4px] border-t border-l",
  "top-[168.5px] right-[41.2px] border-t border-r",
  "top-[519.9px] left-[31.4px] border-b border-l",
  "top-[519.9px] right-[41.2px] border-r border-b",
];

export function SolutionStepsDesktop({
  steps,
  active,
  onSelect,
}: SolutionStepsProps) {
  // The last name also shows above the first one, and the first below the last,
  // so the list looks endless while every name only ever moves one way.
  const lastIndex = steps.length - 1;
  const names = [
    { index: lastIndex, position: -1 },
    ...steps.map((_, index) => ({ index, position: index })),
    { index: 0, position: steps.length },
  ];

  return (
    <div className="relative flex h-full items-center justify-between gap-8 pl-[18px]">
      <div className="absolute top-[-14px] left-0 h-[740px] dash-y text-black/25" />
      <CrossDotsIcon className="absolute top-[743px] left-0 h-[9px] text-[#585858]" />
      <CrossDotsIcon className="absolute top-[743px] right-0 h-[9px] -scale-x-100 text-[#585858]" />

      <ul className="relative h-[330px] w-[315px] shrink">
        {names.map(({ index, position }) => {
          const slot = getSlot(position - active);
          const isCurrent = slot === "current";
          const isCopy = index !== position;

          return (
            <li
              key={position}
              aria-hidden={isCopy || undefined}
              className={`absolute top-0 left-0 transition-[translate,opacity,visibility] duration-800 ease-glide ${slots[slot]}`}
            >
              <span
                className={`absolute bottom-full left-0 pb-[7px] type-label leading-[17px] tracking-[-0.02em] text-[#313131]/60 transition-opacity duration-800 ease-glide ${isCurrent ? "" : "opacity-0"}`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <button
                type="button"
                tabIndex={isCopy ? -1 : undefined}
                aria-current={isCurrent ? "step" : undefined}
                onClick={() => onSelect(index)}
                className={`relative type-title text-[32px] leading-[1.1] tracking-[var(--display-tracking-offset)] transition-colors duration-500 hover:text-black/80 ${isCurrent ? "text-black/80" : "text-black/20"}`}
              >
                <span
                  className={`absolute top-[4.2px] left-0 h-[30.4px] w-[calc(100%+1px)] origin-left bg-highlight transition-transform duration-800 ease-glide ${isCurrent ? "" : "scale-x-0"}`}
                />
                <span className="relative">{steps[index].name}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="relative h-[770px] w-[486px] shrink-0 bg-[#f3f3f3]">
        <div className="absolute top-[3px] left-0 h-[740px] dash-y text-black/25" />
        <div className="absolute top-[3px] right-0 h-[740px] dash-y text-black/25" />
        {corners.map((position) => (
          <span
            key={position}
            className={`absolute size-2.5 border-[#b6b6b6] ${position}`}
          />
        ))}
        <SolutionIllustration className="absolute top-[203.6px] left-[96.7px]">
          {steps.map((step, index) => (
            <div
              key={step.name}
              className={`absolute inset-0 ${getFade(index, active)}`}
            >
              <SolutionCard card={step.card} />
            </div>
          ))}
        </SolutionIllustration>
        <PlusIcon className="absolute top-[460.6px] left-[291.8px] size-[18px] text-[#ad78d7]" />
      </div>

      <div aria-live="polite" className="grid w-[377px] shrink items-center">
        {steps.map((step, index) => (
          <div
            key={step.name}
            className={`col-start-1 row-start-1 flex gap-3 ${getFade(index, active)}`}
          >
            <div className="dash-y shrink-0 text-black/25" />
            <div className="flex flex-col gap-[35px]">
              <p className="type-label tracking-[-0.02em] text-[#313131]/60">
                {step.label}
              </p>
              <p className="mt-px mb-[-1px] type-body text-black/80">
                {step.description}
              </p>
              <ButtonLink
                href={step.href}
                variant="secondary"
                size="lg"
                accent="orange"
              >
                Learn more<span className="sr-only"> about {step.name}</span>
              </ButtonLink>
            </div>
          </div>
        ))}
      </div>
      <div className="h-[700px] dash-y shrink-0 text-black/25" />
    </div>
  );
}
