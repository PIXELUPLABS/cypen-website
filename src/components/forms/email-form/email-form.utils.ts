const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

const PERSONAL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "msn.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "gmx.com",
  "bigpond.com",
]);

/** Returns the message to show, or `undefined` when the address is fine. */
export function validateWorkEmail(value: string): string | undefined {
  const email = value.trim().toLowerCase();

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return "Enter a valid work email";
  }
  if (PERSONAL_DOMAINS.has(email.slice(email.lastIndexOf("@") + 1))) {
    return "Use your work email";
  }
}
