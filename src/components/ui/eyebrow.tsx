"use client";

import { useRef } from "react";
import styles from "./eyebrow.module.css";
import { useEyebrowMotion } from "./use-eyebrow-motion";

const BRACE =
  "M5.69 15.7c-.56-.02-1.04-.14-1.46-.36a2.96 2.96 0 0 1-1.02-.89 4.07 4.07 0 0 1-.79-2.47v-1.35c0-.77-.2-1.33-.6-1.67-.4-.35-1-.53-1.82-.53V7.27c.82 0 1.42-.17 1.82-.51.4-.35.6-.91.6-1.68V3.72c0-.43.06-.87.18-1.32.13-.45.33-.86.6-1.22.25-.34.59-.61 1-.83.41-.22.91-.33 1.49-.35l.19.92c-.42.01-.75.1-1 .27-.25.17-.43.39-.55.65-.13.27-.21.56-.24.89-.04.33-.06.66-.06.99v1.36c0 .64-.16 1.2-.48 1.68-.32.48-.82.85-1.49 1.1.67.24 1.17.61 1.49 1.1.32.47.48 1.03.48 1.67v1.35c0 .33.03.66.09.98.06.33.16.63.31.89.13.26.32.48.55.65.24.17.54.27.9.28l-.19.92Z";

const DOTS = [
  [1.06, 6.49],
  [3.78, 6.49],
  [3.78, 3.78],
  [6.49, 6.49],
  [6.49, 3.78],
  [9.19, 6.49],
  [9.19, 3.78],
  [11.92, 3.78],
  [14.62, 6.49],
  [14.62, 3.78],
  [17.34, 6.49],
] as const;

const EYES = [
  [6.49, 1.06],
  [11.92, 1.06],
] as const;

type BraceProps = { className: string; isMirrored?: boolean };

function Brace({ className, isMirrored }: BraceProps) {
  return (
    <svg
      viewBox="0 0 5.877 15.695"
      fill="currentColor"
      aria-hidden="true"
      className={`absolute h-[15.695px] w-[5.877px] overflow-visible ${styles.foot} ${className}`}
    >
      <path
        d={BRACE}
        transform={isMirrored ? "matrix(-1 0 0 1 5.877 0)" : undefined}
      />
    </svg>
  );
}

type EyebrowProps = {
  children: string;
  /** `light` is for sections on the light surface. */
  tone?: "dark" | "light";
  className?: string;
};

/**
 * Section label with the dot pattern above it and braces below. It walks in
 * when scrolled to, see `eyebrow.module.css`.
 */
export function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: EyebrowProps) {
  const rootRef = useRef<HTMLParagraphElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  useEyebrowMotion(rootRef, labelRef);

  return (
    <p
      ref={rootRef}
      data-phase="waiting"
      className={`relative w-fit text-dots ${tone === "light" ? "[--eye:var(--color-violet)]" : "[--eye:var(--color-white)]"} ${styles.root} ${className}`}
    >
      <span
        className={`relative block pt-[11.42px] pb-[17.7px] ${styles.body}`}
      >
        <svg
          viewBox="0 0 18.404 7.547"
          fill="currentColor"
          aria-hidden="true"
          className={`absolute top-0 left-1/2 h-[7.547px] w-[18.404px] -translate-x-1/2 overflow-visible ${styles.head}`}
        >
          {DOTS.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.06" />
          ))}
          {EYES.map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="1.06" className={styles.eye} />
          ))}
        </svg>
        <span
          ref={labelRef}
          className={`flex h-[19px] items-center pr-[calc(5px-0.13em)] pl-[5px] font-paper text-sm leading-none font-medium tracking-[0.13em] whitespace-nowrap text-white/70 uppercase ${styles.label} ${
            tone === "light" ? "bg-chip-inverse" : "bg-white/10"
          }`}
        >
          {children}
        </span>
        <Brace className="top-[32.42px] left-[2.37px]" />
        <Brace
          className="top-[31.66px] right-[var(--brace-end,2.45px)]"
          isMirrored
        />
      </span>
    </p>
  );
}
