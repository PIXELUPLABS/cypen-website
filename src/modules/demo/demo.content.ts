import type { DemoFieldName } from "./demo.types";

export const demoContent = {
  title: ["See Cypen", "in action"],
  privacy:
    "Cypen needs the contact information you provide to us to contact you about our products and services. You may unsubscribe from these communications at any time. For information on how to unsubscribe, as well as our privacy practices and commitment to protecting your privacy, check out our",
  privacyLink: "Privacy Policy",
} as const;

export const demoLabels: Record<DemoFieldName, string> = {
  firstName: "First name",
  lastName: "Last name",
  companyName: "Company name",
  jobTitle: "Job title",
  email: "Business email",
  country: "Country",
  phone: "Phone",
};

/** The full-width fields, in order. Country and phone share the last row. */
export const demoTextFields = [
  { name: "firstName", autoComplete: "given-name" },
  { name: "lastName", autoComplete: "family-name" },
  { name: "companyName", autoComplete: "organization" },
  { name: "jobTitle", autoComplete: "organization-title" },
  { name: "email", autoComplete: "email", type: "email" },
] as const;

export const countries = [
  "Australia",
  "New Zealand",
  "Singapore",
  "United Kingdom",
  "United States",
];
