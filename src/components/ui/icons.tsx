import type { ComponentProps } from "react";

type IconProps = ComponentProps<"svg">;

/** Shared by every icon: decorative, coloured by the text colour around it. */
function Icon(props: IconProps) {
  return <svg fill="currentColor" aria-hidden="true" {...props} />;
}

export function DotsIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 20 20" {...props}>
      <circle cx="3.82" cy="5.9" r="1.6" />
      <circle cx="12.03" cy="5.9" r="1.6" />
      <circle cx="3.82" cy="10.01" r="1.6" />
      <circle cx="7.91" cy="10.01" r="1.6" />
      <circle cx="12.03" cy="10.01" r="1.6" />
      <circle cx="16.12" cy="10.01" r="1.6" />
      <circle cx="7.91" cy="14.1" r="1.6" />
      <circle cx="16.12" cy="14.1" r="1.6" />
    </Icon>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 10 10" {...props}>
      <path d="M4.5 0h1v4.5H10v1H5.5V10h-1V5.5H0v-1h4.5z" />
    </Icon>
  );
}

/**
 * A plus whose upright bar turns until it lies flat, leaving a minus. Goes in
 * a button with `aria-expanded`, or a `details` element, with class `group`.
 */
export function PlusMinusIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 10 10" {...props}>
      <path d="M0 4.5h10v1H0z" />
      <path
        d="M4.5 0h1v10h-1z"
        className="origin-center transition-transform duration-300 ease-out group-open:rotate-90 group-aria-expanded:rotate-90"
      />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 24 28" fill="none" stroke="currentColor" {...props}>
      <path d="M4 6l16 16M20 6L4 22" strokeWidth="2" strokeLinecap="square" />
    </Icon>
  );
}

export function WarningIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 24.5 24.5" {...props}>
      <path d="M13.13 3.08 22.85 19.92a1.02 1.02 0 0 1-.88 1.53H2.52a1.02 1.02 0 0 1-.89-1.53L11.36 3.08a1.02 1.02 0 0 1 1.77 0ZM4.29 19.41H20.2L12.24 5.63 4.29 19.41Zm6.93-3.06h2.04v2.04h-2.04v-2.04Zm0-7.15h2.04v5.11h-2.04V9.2Z" />
    </Icon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 16 16" fill="none" stroke="currentColor" {...props}>
      <path d="m2 8.6 3.9 3.9L14 4" strokeWidth="2" />
    </Icon>
  );
}

/** A bolder check, for lists. */
export function TickIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 16 16" {...props}>
      <path d="m6.66 10.1 6.13-6.12.94.94-7.07 7.07-4.24-4.24.94-.95 3.3 3.3Z" />
    </Icon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 12 12" fill="none" stroke="currentColor" {...props}>
      <path d="m2 4.5 4 4 4-4" strokeWidth="1.2" />
    </Icon>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 16 16" fill="none" stroke="currentColor" {...props}>
      <path d="M1.5 8h13M9 2.5 14.5 8 9 13.5" strokeWidth="1.5" />
    </Icon>
  );
}

/** The small cross and three dots used as a corner detail. */
export function CrossDotsIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 17.07 9" {...props}>
      <path d="M7.42 8.11 5.18 5.87a1.17 1.17 0 0 0-1.66 0L1.28 8.11.51 7.35 2.76 5.1c.45-.45.45-1.2 0-1.65L.51 1.21l.77-.77 2.24 2.24c.46.46 1.2.46 1.66 0L7.42.44l.77.77-2.24 2.24c-.46.45-.46 1.2 0 1.65l2.24 2.25-.77.76Z" />
      <circle cx="11.47" cy="2.03" r="1.5" />
      <circle cx="15.57" cy="6.41" r="1.5" />
      <circle cx="15.57" cy="2.03" r="1.5" />
    </Icon>
  );
}

/** The three window controls at the top of the illustrated cards. */
export function WindowDotsIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 52.284 12.456" {...props}>
      <circle
        cx="6.228"
        cy="6.228"
        r="5.525"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.407"
      />
      <circle cx="26.142" cy="6.228" r="6.228" />
      <circle cx="46.056" cy="6.228" r="6.228" />
    </Icon>
  );
}
