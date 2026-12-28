export type EmailFormState = {
  status: "idle" | "sent" | "failed";
  /** Validation message for the field. */
  error?: string;
};
