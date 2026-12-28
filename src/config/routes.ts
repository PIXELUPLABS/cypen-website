import type { Route } from "next";

/**
 * Pages that exist in the design but are not built yet. They show the 404 page
 * for now. When one is added to `src/app`, drop its cast: the link is then
 * checked against the real routes at build time.
 */
const planned = (path: string) => path as Route;

export const routes = {
  home: "/",
  howCypenWorks: planned("/platform"),
  safetyAndControl: planned("/platform#safety"),
  integrations: planned("/platform#integrations"),
  validateExposure: planned("/cve-exposure-assessment"),
  mapAttackSurface: planned("/attack-surface-assessment"),
  sampleReport: planned("/report"),
  bookDemo: planned("/demo"),
  blog: "/blog",
  about: planned("/about"),
  partners: planned("/partners"),
  privacyPolicy: planned("/privacy-policy"),
  terms: planned("/terms-and-conditions"),
} as const satisfies Record<string, Route>;

/** An article on the blog. Not built yet. */
export const blogPostRoute = (slug: string) => planned(`/blog/${slug}`);
