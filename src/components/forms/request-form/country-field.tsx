"use client";

import { ChevronDownIcon } from "@/components/ui/icons";
import { Field, getControlStyles, hintLooks } from "./field";
import type { FieldLook } from "./request-form.types";
import { useCountrySelect } from "./use-country-select";

type CountryFieldProps = {
  id: string;
  name: string;
  label: string;
  look: FieldLook;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  /** Keeps it closed while the form is sending. */
  isLocked?: boolean;
};

/** A list of all countries that narrows down as the visitor types. */
export function CountryField({
  id,
  name,
  label,
  look,
  value,
  onChange,
  error,
  isLocked = false,
}: CountryFieldProps) {
  const {
    inputRef,
    listRef,
    options,
    text,
    isOpen,
    active,
    setActive,
    open,
    close,
    choose,
    onType,
    onKeyDown,
  } = useCountrySelect({ value, onChange, isLocked });

  return (
    <Field id={id} label={label} look={look} error={error}>
      <input type="hidden" name={name} value={value} />
      <input
        ref={inputRef}
        id={id}
        type="text"
        role="combobox"
        data-field={name}
        value={text}
        placeholder=" "
        readOnly={isLocked}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        aria-autocomplete="list"
        aria-expanded={isOpen}
        aria-controls={`${id}-list`}
        aria-activedescendant={
          isOpen && active >= 0 ? `${id}-option-${active}` : undefined
        }
        aria-required="true"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onClick={open}
        onChange={onType}
        onKeyDown={onKeyDown}
        onBlur={close}
        className={`peer scroll-mt-28 truncate caret-lilac placeholder-shown:caret-transparent ${getControlStyles(look)} pr-9 focus:bg-control focus:not-aria-invalid:border-lilac`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 hidden items-center gap-(--gap) font-paper leading-6 tracking-[-0.02em] uppercase peer-placeholder-shown:flex ${hintLooks[look]} ${look === "lined" ? "lg:[--gap:9px]!" : ""}`}
      >
        <span className="text-white/40">{"{"}</span>
        <span className="-mr-(--gap) h-5 w-0 bg-lilac transition-[width,margin] duration-150 ease-out group-focus-within:mr-0 group-focus-within:w-0.5 group-focus-within:animate-caret" />
        <span className={look === "lined" ? "text-white/60" : "text-white/80"}>
          {label}
        </span>
        <span className="text-white/50">{"}"}</span>
      </span>
      <span
        className={`pointer-events-none absolute inset-y-0 right-3 flex items-center text-white/60 ${look === "lined" ? "max-lg:-translate-y-px" : ""}`}
      >
        <ChevronDownIcon
          className={`size-3 transition-transform duration-200 ease-out ${isOpen ? "rotate-180" : ""}`}
        />
      </span>
      <div
        ref={listRef}
        id={`${id}-list`}
        role="listbox"
        aria-labelledby={`${id}-label`}
        // Keeps the focus on the box, so the list stays open.
        onMouseDown={(event) => event.preventDefault()}
        className={`absolute inset-x-0 top-full z-10 mt-2 max-h-[198px] scroll-my-4 [scrollbar-width:thin] [scrollbar-color:rgb(255_255_255/0.25)_transparent] overflow-y-auto overscroll-contain border border-white/15 bg-control-hover transition-[opacity,clip-path,display] transition-discrete duration-200 ease-out lg:max-h-[234px] ${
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
            // Scrolling under a resting pointer also counts as moving.
            onMouseMove={({ movementX, movementY }) => {
              if (movementX || movementY) setActive(index);
            }}
            onClick={() => choose(index)}
            className={`cursor-pointer px-4 py-2 font-paper text-sm leading-5 tracking-[-0.02em] uppercase transition-colors duration-150 ${
              index === active ? "bg-lilac/18 text-white" : "text-white/70"
            }`}
          >
            {option}
          </div>
        ))}
        {options.length === 0 && (
          <p className="px-4 py-2 font-paper text-sm leading-5 tracking-[-0.02em] text-white/50 uppercase">
            No country found
          </p>
        )}
      </div>
    </Field>
  );
}
