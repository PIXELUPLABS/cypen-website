"use client";

import { Button } from "@/components/ui/button";
import { countries, demoLabels, demoTextFields } from "../demo.content";
import type { DemoFieldName } from "../demo.types";
import { useDemoForm } from "../hooks/use-demo-form";
import { DemoSent } from "./demo-sent";
import { FieldMessage } from "./field";
import { SelectField } from "./select-field";
import { TextField } from "./text-field";

export function DemoForm({ className = "" }: { className?: string }) {
  const form = useDemoForm();
  const errorCount = Object.keys(form.errors).length;

  const getFieldProps = (name: DemoFieldName) => ({
    id: `demo-${name}`,
    name,
    label: demoLabels[name],
    value: form.values[name],
    error: form.errors[name],
  });
  const getTextFieldProps = (name: DemoFieldName) => ({
    ...getFieldProps(name),
    maxLength: 254,
    readOnly: form.isPending,
    onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
      form.setValue(name, event.target.value),
  });

  let message: string | undefined;
  if (form.hasFailed) {
    message =
      "Couldn’t send your request. Check your connection and try again.";
  } else if (errorCount > 0) {
    message = `Fix the ${errorCount === 1 ? "field" : `${errorCount} fields`} above to continue.`;
  }

  return (
    <div className={`relative lg:pl-[13px] ${className}`}>
      <div
        aria-hidden="true"
        className="absolute top-[3px] bottom-0 left-0 dash-y-fit text-white/25 [--dash-length:6.03px] [--dash-period:8.04px] max-lg:hidden"
      />
      {form.isSent ? (
        <div className="lg:min-h-[598px]">
          <DemoSent
            firstName={form.values.firstName.trim()}
            email={form.values.email.trim()}
          />
        </div>
      ) : (
        <form
          action={form.formAction}
          onSubmit={form.onSubmit}
          noValidate
          aria-labelledby="demo-title"
          className="max-w-[594px]"
        >
          <div
            className={`flex flex-col gap-[13px] transition-opacity duration-200 ${form.isPending ? "opacity-50" : ""}`}
          >
            {demoTextFields.map(({ name, ...props }) => (
              <TextField key={name} {...getTextFieldProps(name)} {...props} />
            ))}
            <div className="grid gap-[13px] md:grid-cols-2 md:gap-10 lg:min-h-[100px]">
              <SelectField
                {...getFieldProps("country")}
                options={countries}
                isLocked={form.isPending}
                onChange={(value) => form.setValue("country", value)}
              />
              <TextField
                {...getTextFieldProps("phone")}
                type="tel"
                autoComplete="tel"
              />
            </div>
          </div>
          <Button
            type="submit"
            size="lg"
            disabled={form.isPending}
            className="mt-10 disabled:opacity-70"
          >
            {form.isPending ? "Sending…" : "Get demo"}
          </Button>
          <FieldMessage role="alert" className="pt-3">
            {message}
          </FieldMessage>
        </form>
      )}
    </div>
  );
}
