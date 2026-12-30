import Image from "next/image";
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
      <Image
        src="/images/platform/veins.webp"
        alt=""
        width={1440}
        height={811}
        sizes="(min-width: 1024px) 100vw, 1px"
        className="absolute inset-x-0 top-0 -z-10 h-[811px] w-full object-cover max-lg:hidden"
      />
      <Container className="py-16 lg:py-[120px]">
        <SectionHeading
          id="steps-title"
          eyebrow={eyebrow}
          title={title}
          titleClassName="max-md:-mx-2 max-md:tracking-[-0.017em]"
        />
        <Steps steps={steps} />
      </Container>
    </section>
  );
}
