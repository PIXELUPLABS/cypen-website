import "server-only";

/** Server-only values. Never import this from a client component. */
export const serverEnv = {
  /**
   * Receives demo requests as JSON. Every form sends `email` and `source`. The
   * one on /demo adds `firstName`, `lastName`, `companyName`, `jobTitle`,
   * `country` and `phone`.
   */
  demoWebhookUrl: process.env.DEMO_WEBHOOK_URL,
} as const;
