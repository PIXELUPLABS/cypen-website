import { DemoSection } from "@/components/sections/demo-section";
import { AudiencesSection } from "./components/audiences-section";
import { ExploreSection } from "./components/explore-section";
import { PlatformSection } from "./components/platform-section";
import { ReportHero } from "./components/report-hero";

/** Composes the sections of the sample report page, in order. */
export function ReportPage() {
  return (
    <>
      <ReportHero />
      <AudiencesSection />
      <ExploreSection />
      <PlatformSection />
      <DemoSection source="report" />
    </>
  );
}
