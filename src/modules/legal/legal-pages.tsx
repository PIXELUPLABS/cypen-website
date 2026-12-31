import { LegalLayout } from "./components/legal-layout";
import { privacyPolicyContent } from "./content/privacy-policy.content";
import { termsContent } from "./content/terms.content";

export function PrivacyPolicyPage() {
  return <LegalLayout document={privacyPolicyContent} />;
}

export function TermsPage() {
  return <LegalLayout document={termsContent} />;
}
