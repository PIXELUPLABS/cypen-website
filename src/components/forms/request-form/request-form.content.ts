import type { FieldName, RequestSource } from "./request-form.types";

export const fieldLabels: Record<FieldName, string> = {
  firstName: "First name",
  lastName: "Last name",
  companyName: "Company name",
  jobTitle: "Job title",
  email: "Business email",
  partnerType: "Partner subtype",
  country: "Country",
  phone: "Phone",
  domains: "Share the domains you’d like assessed",
};

/** The full-width fields, in order. Country and phone share the next row. */
export const textFields = [
  { name: "firstName", autoComplete: "given-name" },
  { name: "lastName", autoComplete: "family-name" },
  { name: "companyName", autoComplete: "organization" },
  { name: "jobTitle", autoComplete: "organization-title" },
  { name: "email", autoComplete: "email", type: "email" },
] as const;

const textFieldNames: FieldName[] = textFields.map(({ name }) => name);
const contactFields: FieldName[] = [...textFieldNames, "country", "phone"];

/** What each page asks for, in the order the fields are shown. */
export const requestFields: Record<RequestSource, FieldName[]> = {
  demo: contactFields,
  "attack-surface-assessment": [...contactFields, "domains"],
  partners: [...textFieldNames, "partnerType", "country", "phone"],
};

/** The first one is chosen to begin with. */
export const partnerTypes = ["Reseller", "Service provider"];

export const countries = [
  "Australia",
  "New Zealand",
  "Singapore",
  "United Kingdom",
  "United States",
];
