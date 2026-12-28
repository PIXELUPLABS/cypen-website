/**
 * Single place where environment variables are read.
 * Import from here instead of touching `process.env` across the codebase.
 */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;

  // Set automatically by Vercel at build time.
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelHost) return `https://${vercelHost}`;

  return "http://localhost:3000";
}

export const env = {
  /** Origin only, so there is never a trailing slash. */
  siteUrl: new URL(resolveSiteUrl()).origin,
} as const;
