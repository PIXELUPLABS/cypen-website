/** The id of the form section, which the button at the top scrolls to. */
export const APPLY_ID = "become-a-partner";

export const heroContent = {
  title: "Partner with Cypen",
  text: "Deliver continuous offensive security to your customers through resale or managed services",
  button: "Become a partner",
} as const;

export const partnerTypesContent = {
  title: "Types of partner",
  types: [
    {
      icon: "reseller",
      title: "Channel Reseller",
      text: "Resell Cypen to your customers at a competitive partner margin.",
    },
    {
      icon: "service",
      title: "Service Provider",
      text: "Integrate Cypen into your managed security or SOC services.",
    },
  ],
} as const;

export const reasonsContent = {
  title: "Why Partner with Cypen?",
  reasons: [
    {
      icon: "continuous",
      title: "Deliver Continuous Value",
      text: "Move beyond point-in-time assessments and empower customers to continuously test, remediate and verify their security posture.",
    },
    {
      icon: "prioritise",
      title: "Prioritise What Matters",
      text: "Help customers focus on vulnerabilities that pose genuine risk, backed by reproducible evidence that enables confident remediation.",
    },
    {
      icon: "revenue",
      title: "Build Recurring Revenue",
      text: "Create a new source of recurring revenue through Cypen subscriptions, with competitive partner margins and co-marketing opportunities.",
    },
    {
      icon: "scale",
      title: "Scale Without The Overhead",
      text: "Expand your offensive security capabilities without needing to hire, or add operational overhead.",
    },
  ],
} as const;

export const applyContent = {
  title: "Become a Cypen Partner",
  text: "Secure your customers from autonomous adversaries.",
} as const;
