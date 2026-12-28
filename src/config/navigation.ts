import type { FooterGroup, NavEntry } from "@/types/navigation";
import { routes } from "./routes";

export const mainNavigation: readonly NavEntry[] = [
  {
    label: "Platform",
    art: "platform",
    tiles: [
      {
        label: "How Cypen Works",
        href: routes.howCypenWorks,
        icon: "how-cypen-works",
      },
      {
        label: "Safety & Control",
        href: routes.safetyAndControl,
        icon: "safety-and-control",
      },
      {
        label: "Integrations",
        href: routes.integrations,
        icon: "integrations",
      },
    ],
  },
  {
    label: "Solutions",
    art: "solutions",
    tiles: [
      {
        label: "Validate Exposure to New CVEs",
        href: routes.validateExposure,
        icon: "validate-exposure",
      },
      {
        label: "Map Your Attack Surface",
        href: routes.mapAttackSurface,
        icon: "map-attack-surface",
      },
    ],
  },
  {
    label: "Resources",
    art: "resources",
    tiles: [
      {
        label: "Sample Report",
        href: routes.sampleReport,
        icon: "sample-report",
      },
      { label: "Blog", href: routes.blog, icon: "blog" },
    ],
  },
  { label: "Company", href: routes.about },
  { label: "Partners", href: routes.partners },
];

export const footerNavigation: readonly FooterGroup[] = [
  {
    label: "Platform",
    links: [
      { label: "How Cypen Works", href: routes.howCypenWorks },
      { label: "Guardrails & Safety", href: routes.safetyAndControl },
      { label: "Integrations", href: routes.integrations },
    ],
  },
  {
    label: "Solutions",
    links: [
      { label: "Validate Exposure To New CVEs", href: routes.validateExposure },
      { label: "Map Your Attack Surface", href: routes.mapAttackSurface },
    ],
  },
  {
    label: "Privacy",
    links: [
      { label: "Privacy Policy", href: routes.privacyPolicy },
      { label: "Terms & Conditions", href: routes.terms },
    ],
  },
  {
    label: "Resources",
    links: [
      { label: "Sample Report", href: routes.sampleReport },
      { label: "Blog", href: routes.blog },
    ],
  },
  {
    label: "Company",
    links: [{ label: "About Cypen", href: routes.about }],
  },
];
