import { Container } from "@/components/ui/container";
import { heroContent } from "../about.content";

export function AboutHero() {
  return (
    <Container className="flex flex-col gap-4 pt-28 pb-10 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:pt-[217px] lg:pb-4 xl:pr-[153px] xl:pl-[148px]">
      <h1 className="type-page-title font-sans">{heroContent.title}</h1>
      <p className="relative type-body-lg text-white/60 max-lg:top-px lg:w-[440.4px]">
        {heroContent.text}{" "}
        <span className="text-lilac-bright">{heroContent.question}</span>
      </p>
    </Container>
  );
}
