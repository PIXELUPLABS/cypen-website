"use client";

import { type CSSProperties, type ReactNode, useId } from "react";
import { Button } from "@/components/ui/button";
import { useEmailForm } from "./use-email-form";

type EmailFormProps = {
  /** Tells you which form on the site a request came from. */
  source: string;
  placeholder?: string;
  submitLabel?: string;
  /** Keeps the button under the field on desktop too. */
  isStacked?: boolean;
  /** Width of the field from `lg`, in pixels. `full` takes the space there is. */
  fieldWidth?: number | "full";
  className?: string;
  /** A second action, shown beside the button. */
  children?: ReactNode;
};

const messageStyles =
  "transition-opacity duration-300 starting:opacity-0 font-paper text-[11px] leading-[14px] text-red uppercase";

export function EmailForm({
  source,
  placeholder = "Enter work email",
  submitLabel = "Get demo",
  isStacked = false,
  fieldWidth = 234,
  className = "",
  children,
}: EmailFormProps) {
  const id = useId();
  const form = useEmailForm();
  const isFull = fieldWidth === "full";
  const style = isFull
    ? undefined
    : ({ "--field": `${fieldWidth}px` } as CSSProperties);

  if (form.isSent) {
    // As wide as the field, the button and the gap that were here.
    const width = isFull
      ? ""
      : isStacked
        ? "lg:w-(--field)"
        : "lg:w-[calc(var(--field)+124px)]";

    return (
      <div
        style={style}
        className={`flex flex-col items-start gap-4 lg:flex-row lg:gap-3.5 ${className}`}
      >
        <p
          role="status"
          className={`flex h-[41px] w-full items-center gap-2.5 border-b border-green whitespace-nowrap transition-opacity duration-300 lg:h-[29px] lg:pl-1 starting:opacity-0 ${width}`}
        >
          <span aria-hidden="true" className="size-1.5 shrink-0 bg-green" />
          <span className="font-paper text-xs leading-4 text-green uppercase">
            Request sent
          </span>
          <span className="text-base leading-6 text-white/80 max-[345px]:text-sm lg:text-sm">
            We’ll be in touch soon.
          </span>
        </p>
        {children}
      </div>
    );
  }

  return (
    <form
      action={form.formAction}
      onSubmit={form.onSubmit}
      noValidate
      style={style}
      className={className}
    >
      <input type="hidden" name="source" value={source} />
      <div
        className={`flex flex-col items-start ${isStacked ? "gap-[18px]" : "gap-4 lg:flex-row"}`}
      >
        <div
          className={`w-full transition-opacity duration-200 lg:pt-0.5 ${isFull ? "lg:flex-1" : "lg:w-(--field)"} ${form.isPending ? "opacity-50" : ""}`}
        >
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
            className={`h-[41px] w-full rounded-none border-b bg-transparent pr-1 text-base leading-6 text-white caret-lilac transition-[border-color,box-shadow] duration-200 outline-none placeholder:text-white/60 placeholder:transition-colors autofill:bg-clip-text autofill:[-webkit-text-fill-color:white] lg:h-[27px] lg:px-1 lg:text-sm ${
              form.error
                ? "border-red"
                : "border-field/45 not-read-only:not-focus:hover:border-white not-read-only:hover:placeholder:text-white/80 focus:border-lilac focus:shadow-[inset_0_-1px_0_var(--color-lilac)] focus:placeholder:text-white/40! read-only:focus:border-field/45 read-only:focus:shadow-none lg:border-field lg:read-only:focus:border-field"
            }`}
          />
          {form.error && (
            <p
              id={`${id}-error`}
              role="alert"
              className={`pt-1.5 ${messageStyles}`}
            >
              {form.error}
            </p>
          )}
        </div>
        <div className="flex gap-3 lg:gap-3.5">
          <Button
            type="submit"
            size={isStacked ? "fit" : "sm"}
            disabled={form.isPending}
            className="disabled:opacity-70!"
          >
            {form.isPending ? "Sending…" : submitLabel}
          </Button>
          {children}
        </div>
      </div>
      {form.hasFailed && (
        <p role="alert" className={`pt-2 ${messageStyles}`}>
          Couldn’t send. Check your connection and try again.
        </p>
      )}
    </form>
  );
}
