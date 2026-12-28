import type { ReactNode } from "react";

const BRACE =
  "M5.69 15.7c-.56-.02-1.04-.14-1.46-.36a2.96 2.96 0 0 1-1.02-.89 4.07 4.07 0 0 1-.79-2.47v-1.35c0-.77-.2-1.33-.6-1.67-.4-.35-1-.53-1.82-.53V7.27c.82 0 1.42-.17 1.82-.51.4-.35.6-.91.6-1.68V3.72c0-.43.06-.87.18-1.32.13-.45.33-.86.6-1.22.25-.34.59-.61 1-.83.41-.22.91-.33 1.49-.35l.19.92c-.42.01-.75.1-1 .27-.25.17-.43.39-.55.65-.13.27-.21.56-.24.89-.04.33-.06.66-.06.99v1.36c0 .64-.16 1.2-.48 1.68-.32.48-.82.85-1.49 1.1.67.24 1.17.61 1.49 1.1.32.47.48 1.03.48 1.67v1.35c0 .33.03.66.09.98.06.33.16.63.31.89.13.26.32.48.55.65.24.17.54.27.9.28l-.19.92Z";

const DOTS = [
  [1.06, 6.49],
  [3.78, 6.49],
  [3.78, 3.78],
  [6.49, 6.49],
  [6.49, 3.78],
  [6.49, 1.06],
  [9.19, 6.49],
  [9.19, 3.78],
  [11.92, 3.78],
  [11.92, 1.06],
  [14.62, 6.49],
  [14.62, 3.78],
  [17.34, 6.49],
] as const;

function Brace({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 5.877 15.695"
      fill="currentColor"
      aria-hidden="true"
      className={`absolute h-[15.695px] w-[5.877px] ${className}`}
    >
      <path d={BRACE} />
    </svg>
  );
}

type EyebrowProps = {
  children: ReactNode;
  /** `light` is for sections on the light surface. */
  tone?: "dark" | "light";
  className?: string;
};

/** Section label with the dot pattern above it and braces below. */
export function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: EyebrowProps) {
  return (
    <p
      className={`relative w-fit pt-[11.42px] pb-[17.7px] text-dots ${className}`}
    >
      <svg
        viewBox="0 0 18.404 7.547"
        fill="currentColor"
        aria-hidden="true"
        className="absolute top-0 left-1/2 h-[7.547px] w-[18.404px] -translate-x-1/2"
      >
        {DOTS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.06" />
        ))}
      </svg>
      <span
        className={`flex h-[19px] items-center px-[5px] font-paper text-sm leading-none font-medium tracking-[0.13em] whitespace-nowrap text-white/70 uppercase ${
          tone === "light" ? "bg-chip-inverse" : "bg-white/10"
        }`}
      >
        {children}
      </span>
      <Brace className="top-[32.42px] left-[2.37px]" />
      <Brace className="top-[31.66px] right-[2.45px] -scale-x-100" />
    </p>
  );
}
