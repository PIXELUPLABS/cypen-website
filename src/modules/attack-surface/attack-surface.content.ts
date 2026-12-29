export const heroContent = {
  title: "Continuous Attack Surface Management",
  text: "Know what your organisation has exposed to the internet, around the clock.",
} as const;

export const featuresContent = {
  find: {
    title: "Find what attackers can find",
    text: "Cypen continuously discovers internet-facing assets connected to your organisation, even those you didn't know existed.",
    imageAlt:
      "A map with the systems on your list in the middle, linked to systems outside it: staging-3.acme.com, files.acme.cloud, jenkins.acme.io and ai-demo.acme.com.",
  },
  view: {
    title: ["Keep your entire", "attack surface in view"],
    text: "From business-critical applications to forgotten development servers, Cypen continuously monitors your discovered assets for changes and new exposures.",
    imageAlt:
      "The edge of a network growing outwards, with systems along it facing the internet.",
  },
  profile: {
    title: "Know more than what's online",
    text: "Understand what each asset does, how it relates to your organisation and what risks it could introduce. Give your team the information they need to act.",
  },
} as const;

/** The example window next to "Know more than what's online". */
export const assetProfile = {
  title: "Asset profile",
  domain: "ai-demo.acme.com",
  tag: "New - AI built",
  risk: "Risk · High",
  screenshot: "Screenshot · 2h ago",
  signIn: "Sign in",
  details: [
    { label: "Purpose", value: "Marketing demo app" },
    { label: "Owner", value: "Marketing team" },
    { label: "Hosting", value: "Vercel · us-east" },
    { label: "Exposes", value: "Login · file upload" },
    { label: "Built with", value: "AI app builder" },
    { label: "First seen", value: "14h ago" },
  ],
  reasonTitle: "Why it matters",
  reason:
    "Public login on an unreviewed AI-built app, missing from your Known Assets and not covered by SSO.",
} as const;

export const assessmentContent = {
  title: ["Free Attack", "Surface Assessment"],
  groups: [
    {
      title: "What’s included in the report?",
      items: [
        "See your internet-facing assets",
        "Uncover potential blind spots",
        "Understand the risk of each asset",
        "Get recommendations",
      ],
    },
    {
      title: "How is it run?",
      items: [
        "Public information only",
        "No active security testing",
        "No installation or setup",
        "No ongoing commitment",
      ],
    },
  ],
  formTitle: "Request your free assessment.",
} as const;
