export type DemoFieldName =
  | "firstName"
  | "lastName"
  | "companyName"
  | "jobTitle"
  | "email"
  | "country"
  | "phone";

export type DemoValues = Record<DemoFieldName, string>;

/** The message to show under each field that needs fixing. */
export type DemoErrors = Partial<DemoValues>;

export type DemoFormState = {
  status: "idle" | "sent" | "failed";
  errors?: DemoErrors;
};
