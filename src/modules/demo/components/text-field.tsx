import type { ComponentProps } from "react";
import { controlStyles, Field } from "./field";

type TextFieldProps = ComponentProps<"input"> & {
  id: string;
  name: string;
  label: string;
  error?: string;
  /** Applied to the whole field, not the input. */
  className?: string;
};

/** While empty it shows its name in braces, with the caret drawn before it. */
export function TextField({
  id,
  name,
  label,
  error,
  className,
  ...props
}: TextFieldProps) {
  return (
    <Field id={id} label={label} error={error} className={className}>
      <input
        id={id}
        name={name}
        data-field={name}
        placeholder=" "
        aria-required="true"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`peer ${controlStyles} caret-lilac placeholder-shown:caret-transparent autofill:shadow-[inset_0_0_0_40px_var(--color-control)] autofill:[-webkit-text-fill-color:white] focus:bg-control focus:not-aria-invalid:border-lilac`}
        {...props}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden items-center gap-2 overflow-hidden pr-3 pl-2 font-paper text-lg leading-6 tracking-[-0.02em] whitespace-nowrap text-white/50 uppercase peer-placeholder-shown:flex"
      >
        <span className="text-white/40">{"{"}</span>
        <span className="-mr-2 h-5 w-0 bg-lilac transition-[width,margin] duration-150 ease-out group-focus-within:mr-0 group-focus-within:w-0.5 group-focus-within:animate-caret" />
        <span className="text-white/80 transition-colors duration-200 group-focus-within:text-white/50">
          {label}
        </span>
        <span>{"}"}</span>
      </span>
    </Field>
  );
}
