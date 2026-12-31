import type { ComponentProps, ReactNode } from "react";
import { Field, getControlStyles, hintLooks } from "./field";
import type { FieldLook } from "./request-form.types";

type FieldProps = {
  id: string;
  name: string;
  label: string;
  look: FieldLook;
  error?: string;
  /** Applied to the whole field, not the input. */
  className?: string;
};

const inputStyles =
  "peer caret-lilac placeholder-shown:caret-transparent autofill:shadow-[inset_0_0_0_120px_var(--color-control)] autofill:[-webkit-text-fill-color:white] focus:bg-control focus:not-aria-invalid:border-lilac";

const getInputProps = ({ id, name, error }: FieldProps) => ({
  id,
  name,
  "data-field": name,
  placeholder: " ",
  "aria-required": true,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
});

type HintProps = {
  look: keyof typeof hintLooks;
  className?: string;
  children: ReactNode;
};

/** Shown in braces while the field is empty, with the caret drawn before it. */
function Hint({ look, className = "inset-0", children }: HintProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute hidden items-center gap-(--gap) overflow-hidden pr-3 font-paper leading-6 tracking-[-0.02em] whitespace-nowrap text-white/50 uppercase peer-placeholder-shown:flex ${hintLooks[look]} ${className}`}
    >
      <span className="text-white/40">{"{"}</span>
      <span className="-mr-(--gap) h-5 w-0 bg-lilac transition-[width,margin] duration-150 ease-out group-focus-within:mr-0 group-focus-within:w-0.5 group-focus-within:animate-caret" />
      <span
        className={`transition-colors duration-200 group-focus-within:text-white/50 ${look === "lined" ? "text-white/60 lg:text-white/80" : "text-white/80"}`}
      >
        {children}
      </span>
      <span>{"}"}</span>
    </span>
  );
}

type TextFieldProps = Omit<ComponentProps<"input">, keyof FieldProps> &
  FieldProps & {
    /** Shown while the field is empty, in place of the label. */
    hint?: ReactNode;
  };

export function TextField({
  id,
  name,
  label,
  look,
  error,
  className,
  hint = label,
  ...props
}: TextFieldProps) {
  const field = { id, name, label, look, error, className };

  return (
    <Field {...field}>
      <input
        {...getInputProps(field)}
        className={`${inputStyles} ${getControlStyles(look)}`}
        {...props}
      />
      <Hint look={look}>{hint}</Hint>
    </Field>
  );
}

type TextAreaFieldProps = Omit<ComponentProps<"textarea">, keyof FieldProps> &
  FieldProps & { hint: string };

export function TextAreaField({
  id,
  name,
  label,
  look,
  error,
  className,
  hint,
  ...props
}: TextAreaFieldProps) {
  const field = { id, name, label, look, error, className };

  return (
    <Field {...field}>
      <textarea
        {...getInputProps(field)}
        className={`${inputStyles} block h-[120px] resize-none py-[7px] ${getControlStyles("area")}`}
        {...props}
      />
      <Hint look="area" className="inset-x-0 top-2 lg:top-[7.5px]">
        {hint}
      </Hint>
    </Field>
  );
}
