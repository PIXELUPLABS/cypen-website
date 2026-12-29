import type { FieldName, RequestSource } from "./request-form.types";

export const fieldLabels: Record<FieldName, string> = {
  firstName: "First name",
  lastName: "Last name",
  companyName: "Company name",
  jobTitle: "Job title",
  email: "Business email",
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

const contactFields: FieldName[] = [
  ...textFields.map(({ name }) => name),
  "country",
  "phone",
];

/** What each page asks for, in the order the fields are shown. */
export const requestFields: Record<RequestSource, FieldName[]> = {
  demo: contactFields,
  "attack-surface-assessment": [...contactFields, "domains"],
};

export const countries = [
  "Australia",
  "New Zealand",
  "Singapore",
  "United Kingdom",
  "United States",
];
