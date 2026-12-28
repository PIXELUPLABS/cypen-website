import { DemoSection } from "@/components/sections/demo-section";
import { AboutHero } from "./components/about-hero";
import { BeliefsSection } from "./components/beliefs-section";
import { InvestorsSection } from "./components/investors-section";
import { StorySection } from "./components/story-section";

/** Composes the sections of the about page, in order. */
export function AboutPage() {
  return (
    <>
      <AboutHero />
      <StorySection />
      <BeliefsSection />
      <InvestorsSection />
      <DemoSection source="about" />
    </>
  );
}
