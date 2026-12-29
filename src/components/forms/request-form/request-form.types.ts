export type FieldName =
  | "firstName"
  | "lastName"
  | "companyName"
  | "jobTitle"
  | "email"
  | "partnerType"
  | "country"
  | "phone"
  | "domains";

/** The page the form is on. It decides which fields are asked for. */
export type RequestSource = "demo" | "attack-surface-assessment" | "partners";

/**
 * `boxed` fields are plain boxes. `lined` ones have a line along the bottom,
 * and are smaller on phones.
 */
export type FieldLook = "boxed" | "lined";

export type FormValues = Record<FieldName, string>;

/** The message to show under each field that needs fixing. */
export type FormErrors = Partial<FormValues>;

export type RequestFormState = {
  status: "idle" | "sent" | "failed";
  errors?: FormErrors;
};
