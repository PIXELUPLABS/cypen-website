import { Artwork } from "@/components/ui/artwork";
import { Container } from "@/components/ui/container";
import { stepsContent } from "../platform.content";
import { SectionHeading } from "./section-heading";
import { Steps } from "./steps";

export function StepsSection() {
  const { eyebrow, title, steps } = stepsContent;

  return (
    <section
      aria-labelledby="steps-title"
      className="relative isolate overflow-clip bg-panel"
    >
      <Artwork
        src="/images/platform/veins-pattern"
        widths={[1440, 2160, 2880, 4320]}
        width={1440}
        height={811}
        sizes="max(100vw, 1440px)"
        className="absolute inset-x-0 top-0 -z-10 h-[811px] w-full object-cover max-lg:hidden"
      />
      <Container className="py-16 lg:py-[120px]">
        <SectionHeading
          id="steps-title"
          eyebrow={eyebrow}
          title={title}
          titleClassName="max-md:-mx-2 max-md:leading-[1.11]"
        />
        <Steps steps={steps} />
      </Container>
    </section>
  );
}
