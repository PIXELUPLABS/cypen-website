import { DemoSection } from "@/components/sections/demo-section";
import { ApplySection } from "./components/apply-section";
import { PartnerTypesSection } from "./components/partner-types-section";
import { PartnersHero } from "./components/partners-hero";
import { ReasonsSection } from "./components/reasons-section";

/** Composes the sections of the partners page, in order. */
export function PartnersPage() {
  return (
    <>
      <PartnersHero />
      <PartnerTypesSection />
      <ReasonsSection />
      <ApplySection />
      <DemoSection source="partners" />
    </>
  );
}
