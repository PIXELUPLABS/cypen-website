"use server";

import { serverEnv } from "@/config/env.server";
import type { EmailFormState } from "./email-form.types";
import { validateWorkEmail } from "./email-form.utils";

/** Sends a demo request to the webhook set in `DEMO_WEBHOOK_URL`. */
export async function requestDemo(
  _previous: EmailFormState,
  formData: FormData,
): Promise<EmailFormState> {
  const email = String(formData.get("email") ?? "").trim();
  const source = String(formData.get("source") ?? "").slice(0, 50);

  // The browser checks this too, but server actions are public endpoints.
  const error = validateWorkEmail(email);
  if (error) return { status: "idle", error };

  if (!serverEnv.demoWebhookUrl) {
    console.error("DEMO_WEBHOOK_URL is not set, so the request was not sent.");
    return { status: "failed" };
  }

  try {
    const response = await fetch(serverEnv.demoWebhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source }),
      signal: AbortSignal.timeout(8000),
    });
    return { status: response.ok ? "sent" : "failed" };
  } catch (cause) {
    console.error("Demo request failed", cause);
    return { status: "failed" };
  }
}
