import { isEmail, isPersonalEmail } from "@/lib/email";

/** Returns the message to show, or `undefined` when the address is fine. */
export function validateWorkEmail(value: string): string | undefined {
  const email = value.trim();

  if (!isEmail(email)) return "Enter a valid work email";
  if (isPersonalEmail(email)) return "Use your work email";
}
