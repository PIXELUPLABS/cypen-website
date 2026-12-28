import { isEmail, isPersonalEmail } from "@/lib/email";
import { countries, demoLabels } from "./demo.content";
import type { DemoErrors, DemoFieldName, DemoValues } from "./demo.types";

export const demoFieldNames = Object.keys(demoLabels) as DemoFieldName[];

export const emptyDemoValues = Object.fromEntries(
  demoFieldNames.map((name) => [name, ""]),
) as DemoValues;

function validateField(name: DemoFieldName, value: string) {
  if (name === "country") {
    return countries.includes(value) ? undefined : "Select your country";
  }
  if (!value) return `${demoLabels[name]} is required`;
  if (name === "email") {
    if (!isEmail(value)) return "Enter a valid business email";
    if (isPersonalEmail(value)) return "Use your business email";
  }
}

/** Returns a message for each field that needs fixing. */
export function validateDemo(values: DemoValues): DemoErrors {
  const errors: DemoErrors = {};
  for (const name of demoFieldNames) {
    const error = validateField(name, values[name].trim());
    if (error) errors[name] = error;
  }
  return errors;
}
