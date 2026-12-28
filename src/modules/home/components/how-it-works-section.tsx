import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { howItWorksContent } from "../home.content";
import { HowItWorksTabs } from "./how-it-works-tabs";

export function HowItWorksSection() {
  const { eyebrow, title, items, screenshotAlt } = howItWorksContent;

  return (
    <section
      aria-labelledby="how-it-works-title"
      className="bg-ink-mobile lg:bg-ink"
    >
      <Container className="pt-16 pb-[65px] lg:pt-[120px] lg:pb-[128px]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2
          id="how-it-works-title"
          className="mt-4 max-w-[319px] type-heading md:max-w-[460px] lg:mt-[63px] lg:max-w-[633px]"
        >
          {title}
        </h2>

        <HowItWorksTabs items={items} screenshotAlt={screenshotAlt} />
      </Container>
    </section>
  );
}
