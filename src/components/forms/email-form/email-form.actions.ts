"use server";

import { sendDemoRequest } from "@/lib/demo-webhook";
import type { EmailFormState } from "./email-form.types";
import { validateWorkEmail } from "./email-form.utils";

export async function requestDemo(
  _previous: EmailFormState,
  formData: FormData,
): Promise<EmailFormState> {
  const email = String(formData.get("email") ?? "").trim();
  const source = String(formData.get("source") ?? "").slice(0, 50);

  // The browser checks this too, but server actions are public endpoints.
  const error = validateWorkEmail(email);
  if (error) return { status: "idle", error };

  return {
    status: (await sendDemoRequest({ email, source })) ? "sent" : "failed",
  };
}
