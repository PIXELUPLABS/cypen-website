"use client";

import { ChevronDownIcon } from "@/components/ui/icons";
import { useSelect } from "./use-select";
import { Field, getControlStyles } from "./field";
import type { FieldLook } from "./request-form.types";

type SelectFieldProps = {
  id: string;
  name: string;
  label: string;
  look: FieldLook;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  /** Keeps it closed while the form is sending. */
  isLocked?: boolean;
  disabled?: boolean;
  className?: string;
};

export function SelectField({
  id,
  name,
  label,
  look,
  options,
  value,
  onChange,
  error,
  isLocked = false,
  disabled,
  className,
}: SelectFieldProps) {
  const {
    listRef,
    isOpen,
    active,
    setActive,
    choose,
    onKeyDown,
    onClick,
    close,
  } = useSelect({ options, value, onChange, isLocked });

  return (
    <Field
      id={id}
      label={label}
      look={look}
      error={error}
      className={className}
    >
      <input type="hidden" name={name} value={value} />
      <button
        id={id}
        type="button"
        role="combobox"
        data-field={name}
        disabled={disabled}
        aria-labelledby={`${id}-label`}
        aria-expanded={isOpen}
        aria-controls={`${id}-list`}
        aria-activedescendant={isOpen ? `${id}-option-${active}` : undefined}
        aria-required="true"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onClick={onClick}
        onKeyDown={onKeyDown}
        onBlur={close}
        className={`${getControlStyles(look)} flex items-center gap-2 focus-visible:not-aria-invalid:border-lilac aria-expanded:border-lilac aria-expanded:bg-control`}
      >
        {value || (
          <span
            aria-hidden="true"
            className="flex gap-[8.6px] uppercase lg:gap-2"
          >
            <span className="text-white/40">{"{"}</span>
            <span
              className={look === "lined" ? "text-white/60" : "text-white/80"}
            >
              {label}
            </span>
            <span className="text-white/50">{"}"}</span>
          </span>
        )}
        <ChevronDownIcon
          className={`ml-auto size-3 text-white/60 transition-transform duration-200 ease-out ${look === "lined" ? "max-lg:-translate-y-px" : ""} ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <div
        ref={listRef}
        id={`${id}-list`}
        role="listbox"
        aria-labelledby={`${id}-label`}
        className={`absolute inset-x-0 top-full z-10 mt-2 scroll-my-4 border border-white/15 bg-control-hover transition-[opacity,clip-path,display] transition-discrete duration-200 ease-out ${
          isOpen
            ? "[clip-path:inset(0)] starting:opacity-0 starting:[clip-path:inset(0_0_100%)]"
            : "hidden opacity-0 [clip-path:inset(0_0_100%)]"
        }`}
      >
        {options.map((option, index) => (
          <div
            key={option}
            id={`${id}-option-${index}`}
            role="option"
            aria-selected={option === value}
            // Keeps the focus on the button, so the list stays open.
            onMouseDown={(event) => event.preventDefault()}
            onMouseMove={() => setActive(index)}
            onClick={() => choose(index)}
            className={`cursor-pointer py-2 pl-4 font-paper text-sm leading-5 tracking-[-0.02em] uppercase transition-colors duration-150 ${
              index === active ? "bg-lilac/18 text-white" : "text-white/70"
            }`}
          >
            {option}
          </div>
        ))}
      </div>
    </Field>
  );
}
