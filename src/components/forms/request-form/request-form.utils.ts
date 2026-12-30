import { COUNTRIES } from "@/lib/countries";
import { isEmail, isPersonalEmail } from "@/lib/email";
import { isPhone } from "@/lib/phone";
import {
  fieldLabels,
  partnerTypes,
  requestFields,
} from "./request-form.content";
import type {
  FieldName,
  FormErrors,
  FormValues,
  RequestSource,
} from "./request-form.types";

export const emptyValues = {
  ...Object.fromEntries(Object.keys(fieldLabels).map((name) => [name, ""])),
  partnerType: partnerTypes[0],
} as FormValues;

const maxLengths: Partial<Record<FieldName, number>> = {
  phone: 40,
  domains: 2000,
};

export const getMaxLength = (name: FieldName) => maxLengths[name] ?? 254;

function validateField(name: FieldName, value: string, country: string) {
  if (name === "country") {
    return COUNTRIES.some((country) => country.name === value)
      ? undefined
      : "Select your country";
  }
  if (name === "partnerType") {
    return partnerTypes.includes(value) ? undefined : "Select a partner type";
  }
  if (name === "domains") {
    // Anything with a name, a dot and an ending, e.g. "acme.com".
    return /[^\s.]\.[^\s.]{2}/.test(value)
      ? undefined
      : "Enter at least one domain";
  }
  if (!value) return `${fieldLabels[name]} is required`;
  if (name === "email") {
    if (!isEmail(value)) return "Enter a valid business email";
    if (isPersonalEmail(value)) return "Use your business email";
  }
  if (name === "phone" && !isPhone(value, country)) {
    return value.startsWith("+")
      ? "Enter a valid phone number"
      : "Check the number or add a country code";
  }
}

/** Returns a message for each field that needs fixing. */
export function validateRequest(
  source: RequestSource,
  values: FormValues,
): FormErrors {
  const errors: FormErrors = {};
  for (const name of requestFields[source]) {
    const error = validateField(name, values[name].trim(), values.country);
    if (error) errors[name] = error;
  }
  return errors;
}
