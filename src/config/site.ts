import { env } from "./env";

/** Used by metadata, Open Graph images, the manifest, the sitemap and JSON-LD. */
export const siteConfig = {
  name: "Cypen",
  title: "Cypen | AI-powered offensive security platform",
  description:
    "Cypen is an AI-powered offensive security platform that continuously tests your internet-facing applications and infrastructure.",
  legalName: "Agentic Security Pty Ltd (ABN 42 701 054 506)",
  url: env.siteUrl,
  locale: "en_US",
  lang: "en",
  themeColor: "#141414",
  foregroundColor: "#ffffff",
} as const;
