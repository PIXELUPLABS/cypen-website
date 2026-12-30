"use client";

import type { ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { cleanPhone } from "@/lib/phone";
import { CountryField } from "./country-field";
import { FieldMessage } from "./field";
import {
  fieldLabels,
  partnerTypes,
  requestFields,
  textFields,
} from "./request-form.content";
import type { FieldLook, FieldName, RequestSource } from "./request-form.types";
import { getMaxLength } from "./request-form.utils";
import { RadioField } from "./radio-field";
import { RequestSent } from "./request-sent";
import { TextAreaField, TextField } from "./text-field";
import { useRequestForm } from "./use-request-form";

const looks = {
  boxed: {
    fields: "gap-(--field-gap,13px)",
    row: "gap-(--field-gap,13px) md:gap-10 lg:min-h-[100px]",
    button: "mt-10",
  },
  lined: {
    fields: "gap-2 lg:gap-0",
    row: "gap-2 md:gap-10 lg:pb-px",
    button: "mt-8 lg:mt-16",
  },
} as const;

/** Takes out what can't be in a phone number, and keeps the caret in place. */
function cleanPhoneInput(input: HTMLInputElement) {
  const { value, selectionStart } = input;
  const cleaned = cleanPhone(value);
  if (cleaned !== value) {
    const caret = cleanPhone(value.slice(0, selectionStart ?? undefined));
    input.value = cleaned;
    input.setSelectionRange(caret.length, caret.length);
  }
  return cleaned;
}

type RequestFormProps = {
  source: RequestSource;
  look: FieldLook;
  submitLabel: string;
  /** Ends "We’ll email you within one business day …" once it is sent. */
  nextStep: string;
  /** The id of the heading that names the form. */
  labelledBy: string;
  /** Keeps the page from jumping when the form is gone. */
  sentClassName: string;
};

/**
 * Asks for contact details, and more on some pages. See `requestFields`.
 * Set `--field-gap` to change the space between `boxed` fields.
 */
export function RequestForm({
  source,
  look,
  submitLabel,
  nextStep,
  labelledBy,
  sentClassName,
}: RequestFormProps) {
  const form = useRequestForm(source);
  const errorCount = Object.keys(form.errors).length;

  const getFieldProps = (name: FieldName) => ({
    id: `${source}-${name}`,
    name,
    look,
    label: fieldLabels[name],
    value: form.values[name],
    error: form.errors[name],
  });
  const getTextFieldProps = (name: FieldName) => ({
    ...getFieldProps(name),
    maxLength: getMaxLength(name),
    readOnly: form.isPending,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      form.setValue(name, event.target.value),
  });

  let message: string | undefined;
  if (form.hasFailed) {
    message =
      "Couldn’t send your request. Check your connection and try again.";
  } else if (errorCount > 0) {
    message = `Fix the ${errorCount === 1 ? "field" : `${errorCount} fields`} above to continue.`;
  }

  if (form.isSent) {
    return (
      <div className={sentClassName}>
        <RequestSent
          firstName={form.values.firstName.trim()}
          email={form.values.email.trim()}
          nextStep={nextStep}
        />
      </div>
    );
  }

  return (
    <form
      action={form.formAction}
      onSubmit={form.onSubmit}
      // Keeps the chosen radio button when sending fails.
      onReset={(event) => event.preventDefault()}
      noValidate
      aria-labelledby={labelledBy}
    >
      <div
        className={`flex flex-col transition-opacity duration-200 ${looks[look].fields} ${form.isPending ? "opacity-50" : ""}`}
      >
        {textFields.map(({ name, ...props }) => (
          <TextField key={name} {...getTextFieldProps(name)} {...props} />
        ))}
        {requestFields[source].includes("partnerType") && (
          <RadioField
            {...getFieldProps("partnerType")}
            options={partnerTypes}
            isLocked={form.isPending}
            onChange={(value) => form.setValue("partnerType", value)}
          />
        )}
        <div className={`grid md:grid-cols-2 ${looks[look].row}`}>
          <CountryField
            {...getFieldProps("country")}
            isLocked={form.isPending}
            onChange={(value) => form.setValue("country", value)}
          />
          <TextField
            {...getTextFieldProps("phone")}
            onChange={(event) =>
              form.setValue("phone", cleanPhoneInput(event.target))
            }
            type="tel"
            autoComplete="tel"
            hint={
              look === "lined" ? (
                <>
                  {fieldLabels.phone}
                  <span className="lg:hidden"> no.</span>
                </>
              ) : undefined
            }
          />
        </div>
        {requestFields[source].includes("domains") && (
          <TextAreaField
            {...getTextFieldProps("domains")}
            hint="Enter domains"
            autoCapitalize="none"
            spellCheck={false}
            className="max-lg:pt-3 max-lg:[&>label]:leading-6"
          />
        )}
      </div>
      <Button
        type="submit"
        size="lg"
        disabled={form.isPending}
        className={`disabled:opacity-70 ${looks[look].button}`}
      >
        {form.isPending ? "Sending…" : submitLabel}
      </Button>
      <FieldMessage role="alert" className="pt-3">
        {message}
      </FieldMessage>
    </form>
  );
}
