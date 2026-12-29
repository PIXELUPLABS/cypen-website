"use server";

import { sendDemoRequest } from "@/lib/demo-webhook";
import { requestFields } from "./request-form.content";
import type { RequestFormState, RequestSource } from "./request-form.types";
import {
  emptyValues,
  getMaxLength,
  validateRequest,
} from "./request-form.utils";

export async function sendRequest(
  source: RequestSource,
  formData: FormData,
): Promise<RequestFormState> {
  // The browser checks all this too, but server actions are public endpoints.
  if (!Object.hasOwn(requestFields, source)) return { status: "failed" };

  const values = Object.fromEntries(
    requestFields[source].map((name) => [
      name,
      String(formData.get(name) ?? "")
        .trim()
        .slice(0, getMaxLength(name)),
    ]),
  );
  const errors = validateRequest(source, { ...emptyValues, ...values });
  if (Object.keys(errors).length > 0) return { status: "idle", errors };

  const isSent = await sendDemoRequest({ ...values, source });
  return { status: isSent ? "sent" : "failed" };
}
