"use client";

import { type ReactNode, useId } from "react";
import { Button } from "@/components/ui/button";
import { useEmailForm } from "./use-email-form";

type EmailFormProps = {
  /** Tells you which form on the site a request came from. */
  source: string;
  placeholder?: string;
  submitLabel?: string;
  /** Keeps the button under the field on desktop too. */
  isStacked?: boolean;
  /** Sets the width of the field from `lg`. */
  fieldClassName?: string;
  className?: string;
  /** A second action, shown beside the button. */
  children?: ReactNode;
};

const messageStyles =
  "pt-1.5 font-paper text-[11px] leading-[14px] text-red uppercase";

export function EmailForm({
  source,
  placeholder = "Enter work email",
  submitLabel = "Get demo",
  isStacked = false,
  fieldClassName = "lg:w-[234px]",
  className = "",
  children,
}: EmailFormProps) {
  const id = useId();
  const form = useEmailForm();

  if (form.isSent) {
    const message = (
      <p
        role="status"
        className={`flex h-[41px] w-full items-center gap-2.5 border-b border-green pl-1 lg:h-[29px] lg:max-w-[358px] ${children ? "lg:w-[358px]" : className}`}
      >
        <span aria-hidden="true" className="size-1.5 bg-green" />
        <span className="font-paper text-xs leading-4 text-green uppercase">
          Request sent
        </span>
        <span className="text-sm leading-6 text-white/80">
          We’ll be in touch soon.
        </span>
      </p>
    );
    if (!children) return message;
    return (
      <div
        className={`flex flex-col items-start gap-4 lg:flex-row lg:gap-3.5 ${className}`}
      >
        {message}
        {children}
      </div>
    );
  }

  return (
    <form
      action={form.formAction}
      onSubmit={form.onSubmit}
      noValidate
      className={className}
    >
      <input type="hidden" name="source" value={source} />
      <div
        className={`flex flex-col items-start ${isStacked ? "gap-[18px]" : "gap-4 lg:flex-row"}`}
      >
        <div className={`w-full lg:pt-0.5 ${fieldClassName}`}>
          <label htmlFor={id} className="sr-only">
            {placeholder}
          </label>
          <input
            id={id}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={placeholder}
            value={form.email}
            onChange={form.onChange}
            readOnly={form.isPending}
            aria-invalid={form.error ? true : undefined}
            aria-describedby={form.error ? `${id}-error` : undefined}
            className="h-[41px] w-full rounded-none border-b border-field/45 bg-transparent text-base leading-6 text-white transition-colors outline-none placeholder:text-white/60 read-only:opacity-60 hover:placeholder:text-white focus:border-lilac focus:shadow-[0_1px_0_var(--color-lilac)] aria-invalid:border-red lg:h-[27px] lg:border-field lg:px-1 lg:text-sm"
          />
          {form.error && (
            <p id={`${id}-error`} role="alert" className={messageStyles}>
              {form.error}
            </p>
          )}
        </div>
        <div className="flex gap-3 lg:gap-3.5">
          <Button
            type="submit"
            size={isStacked ? "fit" : "sm"}
            disabled={form.isPending}
          >
            {form.isPending ? "Sending…" : submitLabel}
          </Button>
          {children}
        </div>
      </div>
      {form.hasFailed && (
        <p role="alert" className={messageStyles}>
          Couldn’t send. Check your connection and try again.
        </p>
      )}
    </form>
  );
}
