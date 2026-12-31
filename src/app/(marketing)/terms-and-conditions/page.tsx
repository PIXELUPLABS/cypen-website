import { createPageMetadata } from "@/lib/metadata";
import { TermsPage } from "@/modules/legal";

export const metadata = createPageMetadata({
  title: "Terms & Conditions",
  description:
    "The general terms that govern Cypen’s Penetration Testing Services and Adversarial Exposure Validation (AEV) Subscription Services.",
  path: "/terms-and-conditions",
});

export default function Page() {
  return <TermsPage />;
}
