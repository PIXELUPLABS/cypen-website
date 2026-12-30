import { COUNTRIES } from "./countries";

/**
 * Mobiles, landlines and free numbers, without the country code. A leading 0
 * is part of the number. Other countries only have their length checked.
 */
const RULES: Record<string, RegExp> = {
  "61": /^(0?[2-478]\d{8}|1[38]00\d{6}|13\d{4})$/,
  "64": /^0?([34679][2-9]\d{6}|2\d{7,9}|(800|508)\d{6,7})$/,
  "65": /^([3689]\d{7}|1?800\d{7})$/,
  "44": /^0?([1-35789]\d{9}|1\d{8}|[58]00\d{6})$/,
  // The United States, Canada and most of the Caribbean.
  "1": /^1?[2-9](?!11)\d{2}[2-9](?!11)\d{6}$/,
};
const OTHER_NUMBERS = /^\d{7,14}$/;

/** Countries small enough for shorter numbers. */
const SHORT_NUMBERS = /^\d{5,14}$/;
const SHORT_CODES = [
  "376",
  "352",
  "378",
  "676",
  "677",
  "678",
  "685",
  "686",
  "688",
];

/** Country codes in use, for numbers from anywhere else. */
const OTHER_CODES =
  /^(7|2[07]|2[1-69]\d|3[0-469]|3[578]\d|4[0135-9]|42\d|5[1-8]|5[09]\d|6[0236]|6[7-9]\d|8[1246]|8[58]\d|9[0-58]|96\d|97[0-79]|99[2-68])/;

/** What people dial in place of the "+". */
const DIALED_PLUS = /^(0011|011|00)(?=[1-9])/;

/** Leaves out everything that is never part of a phone number, like letters. */
export function cleanPhone(value: string) {
  return value
    .replace(/\s/g, " ")
    .replace(/[\u2010-\u2015\u2212]/g, "-")
    .replace(/[^\d ()+.-]/g, "");
}

function isNational(digits: string, code: string) {
  if (RULES[code]) return RULES[code].test(digits);
  const rule = SHORT_CODES.includes(code) ? SHORT_NUMBERS : OTHER_NUMBERS;
  return rule.test(digits);
}

function isInternational(digits: string) {
  const code = Object.keys(RULES).find((code) => digits.startsWith(code));
  if (code) return isNational(digits.slice(code.length), code);
  return OTHER_CODES.test(digits) && /^\d{8,15}$/.test(digits);
}

/**
 * Whether this can be a real phone number: one from `country`, or one from
 * anywhere that starts with its country code. Until a country is chosen, only
 * the length counts.
 */
export function isPhone(value: string, country: string) {
  if (!/^\+?[\d ().-]+$/.test(value)) return false;

  const digits = value.replace(/\D/g, "");
  if (/^(\d)\1*$/.test(digits)) return false;
  if (value.startsWith("+")) return isInternational(digits);
  if (DIALED_PLUS.test(digits))
    return isInternational(digits.replace(DIALED_PLUS, ""));

  const code = COUNTRIES.find(({ name }) => name === country)?.code;
  if (!code) return SHORT_NUMBERS.test(digits);
  return (
    isNational(digits, code) ||
    (digits.startsWith(code) && isNational(digits.slice(code.length), code))
  );
}
