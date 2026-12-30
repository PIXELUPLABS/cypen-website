import { Container } from "@/components/ui/container";
import { risksContent } from "../platform.content";
import { RiskCards } from "./risk-cards";
import { SectionHeading } from "./section-heading";

export function RisksSection() {
  const { eyebrow, title, text, risks } = risksContent;

  return (
    <section aria-labelledby="risks-title">
      <Container className="py-16 lg:py-[120px]">
        <SectionHeading
          id="risks-title"
          eyebrow={eyebrow}
          title={title}
          titleClassName="max-md:tracking-[-0.002em]"
          text={text}
          textClassName="max-w-[841px] lg:mt-6 lg:text-lg lg:leading-[23px]"
        />
        <RiskCards risks={risks} />
      </Container>
    </section>
  );
}
