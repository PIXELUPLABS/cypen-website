"use server";

import { sendDemoRequest } from "@/lib/demo-webhook";
import type { DemoFormState, DemoValues } from "./demo.types";
import { demoFieldNames, validateDemo } from "./demo.utils";

const MAX_LENGTH = 254;

export async function bookDemo(
  _previous: DemoFormState,
  formData: FormData,
): Promise<DemoFormState> {
  const values = Object.fromEntries(
    demoFieldNames.map((name) => [
      name,
      String(formData.get(name) ?? "")
        .trim()
        .slice(0, MAX_LENGTH),
    ]),
  ) as DemoValues;

  // The browser checks this too, but server actions are public endpoints.
  const errors = validateDemo(values);
  if (Object.keys(errors).length > 0) return { status: "idle", errors };

  const isSent = await sendDemoRequest({ ...values, source: "demo" });
  return { status: isSent ? "sent" : "failed" };
}
