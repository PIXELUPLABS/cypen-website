import "server-only";

/** Server-only values. Never import this from a client component. */
export const serverEnv = {
  /** Receives demo requests as JSON: `{ email, source }`. */
  demoWebhookUrl: process.env.DEMO_WEBHOOK_URL,
} as const;
