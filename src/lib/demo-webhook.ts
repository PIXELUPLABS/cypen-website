import "server-only";
import { serverEnv } from "@/config/env.server";

/**
 * Sends a demo request to the webhook set in `DEMO_WEBHOOK_URL`. Returns
 * whether it was accepted.
 */
export async function sendDemoRequest(request: Record<string, string>) {
  if (!serverEnv.demoWebhookUrl) {
    console.error("DEMO_WEBHOOK_URL is not set, so the request was not sent.");
    return false;
  }

  try {
    const response = await fetch(serverEnv.demoWebhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(8000),
    });
    return response.ok;
  } catch (cause) {
    console.error("Demo request failed", cause);
    return false;
  }
}
