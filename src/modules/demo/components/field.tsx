"use client";

import { useState, type ReactNode } from "react";

/** The box of a text field or the country select. */
export const controlStyles =
  "h-10 w-full rounded-none border border-transparent bg-control pr-[11px] pl-[7px] text-left font-paper text-lg leading-6 tracking-[-0.02em] text-white transition-colors duration-200 outline-none hover:border-white/20 hover:bg-control-hover aria-invalid:border-red aria-invalid:bg-control";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

/** Label and message around a control, which must use `id`. */
export function Field({
  id,
  label,
  error,
  className = "",
  children,
}: FieldProps) {
  return (
    <div className={`has-disabled:opacity-35 ${className}`}>
      <label
        htmlFor={id}
        id={`${id}-label`}
        className={`block font-paper text-xs leading-6 tracking-[-0.02em] uppercase transition-colors duration-200 ${error ? "text-red" : "text-white/40"}`}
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
