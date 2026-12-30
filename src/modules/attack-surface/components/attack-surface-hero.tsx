import { Container } from "@/components/ui/container";
import { heroContent } from "../attack-surface.content";

export function AttackSurfaceHero() {
  return (
    <Container className="flex flex-col items-center gap-4 pt-28 pb-10 lg:pt-[209px] lg:pb-[194px]">
      <h1 className="max-w-[632px] text-center type-page-title max-lg:tracking-[0]">
        {heroContent.title}
      </h1>
      <p className="relative type-body-lg text-white/60 max-lg:top-px md:text-center">
        {heroContent.text}
      </p>
    </Container>
  );
}
