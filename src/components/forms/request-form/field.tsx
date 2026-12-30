"use client";

import { useState, type ReactNode } from "react";
import type { FieldLook } from "./request-form.types";

/** The box of a text field or the country select. */
const controlStyles =
  "w-full rounded-none border border-transparent bg-control pr-[11px] text-left font-paper leading-6 tracking-[-0.02em] text-white transition-colors duration-200 outline-none hover:border-white/20 hover:bg-control-hover aria-invalid:border-red aria-invalid:bg-control";

const controlLooks = {
  boxed: "h-10 pl-[7px] text-lg",
  lined:
    "h-[41px] border-b-[#2e2e2e] pt-px pl-[11px] text-base lg:border-b-[#262626] lg:pt-0 lg:pb-px lg:pl-[7px] lg:text-lg",
  /** The text area of a lined form. */
  area: "border-b-[#2e2e2e] lg:border-b-[#262626] pl-[7px] text-lg",
} as const;

export const getControlStyles = (look: keyof typeof controlLooks) =>
  `${controlStyles} ${controlLooks[look]}`;

/** The size and spacing of the name shown in an empty field. */
export const hintLooks = {
  boxed: "pl-2 text-lg [--gap:8.6px] lg:[--gap:8px]",
  area: "pl-2 text-lg [--gap:11px]",
  lined:
    "pt-px pl-3 text-base [--gap:8.6px] lg:pt-0 lg:pb-px lg:pl-2 lg:text-lg lg:[--gap:11px]",
} as const;

const fieldLooks = {
  boxed: { field: "", label: "leading-6" },
  lined: { field: "pt-2 lg:pt-3", label: "leading-4 lg:leading-6" },
} as const;

type FieldProps = {
  id: string;
  label: string;
  look: FieldLook;
  error?: string;
  className?: string;
  children: ReactNode;
};

/** Label and message around a control, which must use `id`. */
export function Field({
  id,
  label,
  look,
  error,
  className = "",
  children,
}: FieldProps) {
  return (
    <div
      className={`has-disabled:opacity-35 ${fieldLooks[look].field} ${className}`}
    >
      <label
        htmlFor={id}
        id={`${id}-label`}
        className={`block font-paper text-xs tracking-[-0.02em] uppercase transition-colors duration-200 ${fieldLooks[look].label} ${error ? "text-red" : "text-white/40"}`}
      >
        {label}
      </label>
      <div className="group relative mt-2">{children}</div>
      <FieldMessage id={`${id}-error`}>{error}</FieldMessage>
    </div>
  );
}

type FieldMessageProps = {
  id?: string;
  role?: "alert";
  className?: string;
  children?: string;
};

/** Slides open when there is a message and closed when it is gone. */
export function FieldMessage({
  children: message,
  className = "pt-2",
  ...props
}: FieldMessageProps) {
  // Kept so the text is still there while the message slides closed.
  const [lastMessage, setLastMessage] = useState(message);
  if (message && message !== lastMessage) setLastMessage(message);

  return (
    <div
      {...props}
      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${message ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}
    >
      <p
        aria-hidden={!message}
        className={`overflow-hidden font-paper text-[11px] leading-[14px] tracking-[-0.02em] text-red uppercase ${message ? "" : "invisible"} transition-[visibility] duration-300`}
      >
        <span className={`block ${className}`}>{message ?? lastMessage}</span>
      </p>
    </div>
  );
}
