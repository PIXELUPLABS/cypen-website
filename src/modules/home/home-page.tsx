import { BlogSection } from "./components/blog-section";
import { FaqSection } from "./components/faq-section";
import { HeroSection } from "./components/hero-section";
import { HowItWorksSection } from "./components/how-it-works-section";
import { IntroSection } from "./components/intro-section";
import { ProblemSection } from "./components/problem-section";
import { ProofSection } from "./components/proof-section";
import { SolutionSection } from "./components/solution-section";
import { TestimonialSection } from "./components/testimonial-section";

/** Composes the sections of the home page, in order. */
export function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ProofSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <TestimonialSection />
      <FaqSection />
      <BlogSection />
    </>
  );
}
