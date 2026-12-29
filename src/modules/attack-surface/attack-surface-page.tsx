import { DemoSection } from "@/components/sections/demo-section";
import { AssessmentSection } from "./components/assessment-section";
import { AttackSurfaceHero } from "./components/attack-surface-hero";
import { FeaturesSection } from "./components/features-section";

/** Composes the sections of the attack surface assessment page, in order. */
export function AttackSurfacePage() {
  return (
    <>
      <AttackSurfaceHero />
      <FeaturesSection />
      <AssessmentSection />
      <DemoSection source="attack-surface-assessment" />
    </>
  );
}
