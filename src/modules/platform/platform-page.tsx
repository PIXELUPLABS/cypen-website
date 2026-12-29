import { DemoSection } from "@/components/sections/demo-section";
import { CodingAgentsSection } from "./components/coding-agents-section";
import { FindingSection } from "./components/finding-section";
import { IntegrationsSection } from "./components/integrations-section";
import { OptionsSection } from "./components/options-section";
import { PlatformHero } from "./components/platform-hero";
import { RisksSection } from "./components/risks-section";
import { SafetySection } from "./components/safety-section";
import { StepsSection } from "./components/steps-section";

/** Composes the sections of the How Cypen Works page, in order. */
export function PlatformPage() {
  return (
    <>
      <PlatformHero />
      <OptionsSection />
      <StepsSection />
      <RisksSection />
      <FindingSection />
      <SafetySection />
      <CodingAgentsSection />
      <IntegrationsSection />
      <DemoSection source="platform" />
    </>
  );
}
