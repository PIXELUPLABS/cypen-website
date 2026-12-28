import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { solutionContent } from "../home.content";
import { SolutionStepper } from "./solution-stepper";

export function SolutionSection() {
  const { eyebrow, title, steps } = solutionContent;

  return (
    <section
      aria-labelledby="solution-title"
      className="bg-paper text-chip-inverse"
    >
      <Container className="flex flex-col items-center py-16 lg:py-[120px]">
        <Eyebrow tone="light">{eyebrow}</Eyebrow>
        <h2
          id="solution-title"
          className="mt-4 max-w-[260px] text-center type-heading text-[22px] leading-6 md:max-w-none md:text-[28px] md:leading-[1.11] lg:mt-6 lg:text-[42px]"
        >
          {title}
        </h2>
        <SolutionStepper steps={steps} />
      </Container>
    </section>
  );
}
