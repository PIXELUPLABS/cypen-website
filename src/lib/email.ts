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

export function isEmail(value: string) {
  return value.length <= 254 && EMAIL_PATTERN.test(value);
}

/** Whether the address is at a personal provider such as Gmail. */
export function isPersonalEmail(value: string) {
  const email = value.toLowerCase();
  return PERSONAL_DOMAINS.has(email.slice(email.lastIndexOf("@") + 1));
}
