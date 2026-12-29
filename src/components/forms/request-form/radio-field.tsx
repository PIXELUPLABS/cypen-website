import { FieldMessage } from "./field";

type RadioFieldProps = {
  id: string;
  name: string;
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  /** Keeps the choice while the form is sending. */
  isLocked?: boolean;
};

/** A choice between a few options, all of them on screen. */
export function RadioField({
  id,
  name,
  label,
  options,
  value,
  onChange,
  error,
  isLocked = false,
}: RadioFieldProps) {
  return (
    <fieldset
      className="min-w-0"
      aria-describedby={error ? `${id}-error` : undefined}
    >
      <legend
        className={`font-paper text-xs leading-6 tracking-[-0.02em] uppercase transition-colors duration-200 ${error ? "text-red" : "text-white/40"}`}
      >
        {label}
      </legend>
      <div className="mt-2 grid gap-2 md:grid-cols-2 md:gap-2.5">
        {options.map((option) => (
          <label
            key={option}
            className="relative flex h-10 cursor-pointer items-center gap-3 border border-transparent bg-control px-[11px] font-paper text-lg leading-6 tracking-[-0.02em] text-white/80 uppercase transition-colors duration-200 hover:border-white/20 hover:bg-control-hover has-focus-visible:border-lilac"
          >
            <input
              type="radio"
              name={name}
              data-field={name}
              value={option}
              checked={option === value}
              onChange={() => {
                if (!isLocked) onChange(option);
              }}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className="grid size-4 shrink-0 place-items-center rounded-full border border-white/40 transition-colors duration-200 peer-checked:border-lilac peer-checked:*:scale-100"
            >
              <span className="size-2 scale-0 rounded-full bg-lilac transition-[scale] duration-200 ease-out" />
            </span>
            {option}
          </label>
        ))}
      </div>
      <FieldMessage id={`${id}-error`}>{error}</FieldMessage>
    </fieldset>
  );
}
