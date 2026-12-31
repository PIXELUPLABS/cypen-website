import type { CSSProperties } from "react";
import styles from "@/components/ui/stage.module.css";
import { Illustration, Layer } from "./illustration";

const size = { width: 562, height: 446 };
const mobileSize = { width: 344, height: 286 };

/** The part of the attack surface's edge that is in the card, from below. */
const EDGE =
  "M134.93 487.32C136.53 478.12 139.43 469.02 142.23 460.32C144.93 451.62 148.83 443.22 151.43 435.02C153.93 426.92 156.63 419.22 157.53 411.42C158.33 403.62 158.13 396.12 156.53 388.12C154.93 380.12 151.43 372.02 148.03 363.32C144.53 354.52 139.43 345.32 135.83 335.72C132.23 326.22 128.13 315.92 126.43 305.92C124.83 296.02 124.13 285.62 125.83 276.12C127.43 266.52 131.33 257.12 136.33 248.62C141.43 240.02 148.83 232.22 156.23 224.82C163.73 217.42 172.73 210.82 181.23 204.12C189.73 197.42 198.63 191.22 207.23 184.62C215.73 178.02 223.93 171.32 232.43 164.62C240.83 157.82 248.93 150.62 257.83 143.92C266.73 137.32 275.73 130.42 285.73 124.72C295.63 118.92 306.23 113.62 317.43 109.42C328.53 105.22 340.53 102.12 352.53 99.72C364.43 97.32 377.03 96.22 389.23 95.02C401.43 93.82 413.83 93.52 425.93 92.82C438.03 92.02 449.93 91.42 461.93 90.62C473.93 89.72 485.83 88.52 497.93 87.82C510.03 87.12 522.23 86.02 534.43 86.42C546.53 86.82 558.93 87.62 570.53 90.22";

/** The assets on the edge. `along` is how far along the line they are. */
const assets = [
  { x: 152.03, y: 383.62, tone: "lilac", along: 0.14 },
  { x: 121.33, y: 271.58, tone: "orange", along: 0.3 },
  { x: 202.68, y: 180.14, tone: "lilac", along: 0.471 },
  { x: 312.88, y: 104.92, tone: "lilac", along: 0.653 },
  { x: 457.44, y: 86.09, tone: "orange", along: 0.852 },
] as const;

const tones = {
  lilac: { fill: "#9B6FD6", edge: "#DBABF2" },
  orange: { fill: "#E08A3A", edge: "#F6C08F" },
} as const;

/** Lines from what is known out to the edge. */
const probes = [
  { d: "M245.23 339.723L147.83 312.02", cx: 147.83, cy: 312.02 },
  { d: "M447.33 187.42L429.73 109.82", cx: 429.73, cy: 109.82 },
];

const DRAW_TIME = 1700;
const PROBES_AT = 1500;
/** A light follows the edge, and each asset answers as it passes. */
const PERIOD = 8000;
const FIRST_LIGHT = 3400;
/** The light takes this much of the period, see `travel` in the styles. */
const LIGHT_TIME = PERIOD * 0.22;

const at = (time: number, more?: Record<string, string>) =>
  ({ "--at": Math.round(time), ...more }) as CSSProperties;

/** The whole attack surface, with its edge kept in view. */
export function ViewIllustration({ alt }: { alt: string }) {
  return (
    <Illustration
      base={{ name: "edge-base", alt, size, mobileSize }}
      className="mt-1 md:mt-0 md:w-[calc(100%+2px)]"
    >
      <Layer
        name="edge-glow"
        size={size}
        mobileSize={mobileSize}
        className={`absolute inset-0 size-full max-w-none ${styles.appear}`}
        style={at(DRAW_TIME - 200)}
      />
      {/* On phones the drawing is 0.62 times as large. */}
      <svg
        viewBox="0 0 562 446"
        fill="none"
        aria-hidden="true"
        className="absolute top-0 left-[0.183%] w-[101.291%] max-w-none overflow-visible md:inset-0 md:w-full"
      >
        <path
          d={EDGE}
          pathLength={1}
          stroke="#B182C2"
          strokeWidth={2}
          className={styles.outline}
          style={at(0, { "--for": `${DRAW_TIME}ms` })}
        />
        <path
          d={EDGE}
          pathLength={1}
          stroke="#F3E3FB"
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray="0.07 3"
          className={styles.pulse}
          style={at(FIRST_LIGHT, {
            "--period": `${PERIOD}ms`,
            "--length": "0.07",
          })}
        />
        {probes.map(({ d, cx, cy }, index) => (
          <g key={d}>
            <path
              d={d}
              pathLength={1}
              stroke="#DBABF2"
              strokeOpacity={0.55}
              className={styles.draw}
              style={at(PROBES_AT + index * 150, { "--for": "500ms" })}
            />
            <circle
              cx={cx}
              cy={cy}
              r={2.5}
              fill="#DBABF2"
              className={styles.pop}
              style={at(PROBES_AT + index * 150 + 400)}
            />
          </g>
        ))}
        {assets.map(({ x, y, tone, along }) => (
          <g key={x}>
            <rect
              x={x}
              y={y}
              width={9}
              height={9}
              rx={1.5}
              stroke={tones[tone].edge}
              strokeWidth={0.75}
              className={styles.ring}
              style={at(FIRST_LIGHT + along * LIGHT_TIME, {
                "--period": `${PERIOD}ms`,
              })}
            />
            <g className={styles.pop} style={at(along * DRAW_TIME)}>
              <rect
                x={x}
                y={y}
                width={9}
                height={9}
                rx={1.5}
                fill={tones[tone].fill}
              />
              <rect
                x={x + 0.5}
                y={y + 0.5}
                width={8}
                height={8}
                rx={1}
                stroke={tones[tone].edge}
                strokeOpacity={0.9}
              />
            </g>
          </g>
        ))}
      </svg>
    </Illustration>
  );
}
