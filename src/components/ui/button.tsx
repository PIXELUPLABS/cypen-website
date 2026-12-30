import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { DotsIcon } from "./icons";

const accents = {
  lilac: "text-lilac",
  orange: "text-orange",
  green: "text-green",
} as const;

/**
 * `responsive` is the small size on phones and the large one from `lg`.
 * `fit` is the small size, shrinking so a long label fits a card on narrow phones.
 */
const labelSizes = {
  sm: "px-2 py-1 text-sm leading-[17px]",
  lg: "px-2.5 py-[5px] text-base leading-[19px]",
  responsive:
    "px-2 py-1 text-sm leading-[17px] max-[345px]:px-1 max-[345px]:text-[13px] lg:px-2.5 lg:py-[5px] lg:text-base lg:leading-[19px]",
  fit: "px-2 py-1 text-[min(14px,calc((100vw-138px)/18.2))] leading-[17px]",
} as const;

const iconSizes = {
  sm: "size-5",
  lg: "size-[22.857px]",
  responsive: "size-5 lg:size-[22.857px]",
  fit: "size-5",
} as const;

type ButtonStyle = {
  variant?: "primary" | "secondary";
  size?: keyof typeof labelSizes;
  /** Dot colour of the secondary button. */
  accent?: keyof typeof accents;
};

/** With a mouse, only the button itself reacts, not the tap area around it. */
const target = "tap-area pointer-fine:after:hidden";

const colorFade = "transition-colors duration-200 ease-out";

const shell = `${target} group/button inline-flex w-fit shrink-0 items-center gap-0.5 rounded-[2px] p-0.5 transition-[background-color,opacity] duration-200 ease-out disabled:pointer-events-none disabled:opacity-60`;

const shellVariants = {
  primary: "bg-lilac hover:bg-violet",
  secondary: "bg-control-border hover:bg-control-border-hover",
} as const;

function ButtonContent({
  variant = "primary",
  size = "sm",
  accent = "lilac",
  children,
}: ButtonStyle & { children: ReactNode }) {
  const isPrimary = variant === "primary";

  return (
    <>
      <span
        className={`font-paper font-semibold tracking-[-0.02em] whitespace-nowrap uppercase ${colorFade} ${labelSizes[size]} ${
          isPrimary
            ? "bg-violet text-white group-hover/button:bg-lilac group-hover/button:text-violet"
            : "bg-control text-white/90 group-hover/button:bg-control-inverse group-hover/button:text-control"
        }`}
      >
        {children}
      </span>
      <DotsIcon
        className={`${colorFade} group-hover/button:text-white ${iconSizes[size]} ${isPrimary ? "text-violet" : accents[accent]}`}
      />
    </>
  );
}

type ButtonProps = ComponentProps<"button"> & ButtonStyle;

export function Button({
  variant = "primary",
  size,
  accent,
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${shell} ${shellVariants[variant]} ${className}`}
      {...props}
    >
      <ButtonContent variant={variant} size={size} accent={accent}>
        {children}
      </ButtonContent>
    </button>
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "children"> &
  ButtonStyle & { children: ReactNode };

export function ButtonLink({
  variant = "primary",
  size,
  accent,
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      prefetch={false}
      className={`${shell} ${shellVariants[variant]} ${className}`}
      {...props}
    >
      <ButtonContent variant={variant} size={size} accent={accent}>
        {children}
      </ButtonContent>
    </Link>
  );
}

/** Text with the dots icon and no box, e.g. "View all blogs". */
export function TextLink({
  className = "",
  children,
  ...props
}: Omit<ComponentProps<typeof Link>, "children"> & { children: ReactNode }) {
  return (
    <Link
      prefetch={false}
      className={`${target} ${colorFade} group/link inline-flex w-fit items-center gap-1.5 py-1.5 font-paper text-sm leading-[1.2] font-semibold tracking-[-0.02em] text-white/70 uppercase hover:text-white ${className}`}
      {...props}
    >
      {children}
      <DotsIcon className={`size-5 group-hover/link:text-lilac ${colorFade}`} />
    </Link>
  );
}
