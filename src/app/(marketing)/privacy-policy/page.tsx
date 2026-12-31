import { createPageMetadata } from "@/lib/metadata";
import { PrivacyPolicyPage } from "@/modules/legal";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "How cypen.ai collects, uses, stores and protects the personal information you share with us.",
  path: "/privacy-policy",
});

export default function Page() {
  return <PrivacyPolicyPage />;
}
