import { createPageMetadata } from "@/lib/metadata";
import { ReportPage } from "@/modules/report";

export const metadata = createPageMetadata({
  title: "Sample Penetration Test Report",
  description:
    "See exactly what you’ll receive from a Cypen continuous penetration test report, from the executive summary through to individual findings and remediation guidance.",
  path: "/report",
});

export default function Page() {
  return <ReportPage />;
}
