import type { CSSProperties } from "react";
import styles from "@/components/ui/stage.module.css";
import { Illustration, Layer } from "./illustration";

const size = { width: 796, height: 594 };
const mobileSize = { width: 344, height: 290 };

type Point = readonly [x: number, y: number];

/** The assets around the known ones, clockwise, and the way to each. */
const assets: readonly {
  tone: "lilac" | "orange";
  /** From the platform to the cube. */
  route: readonly Point[];
  /** The top corner of the cube. */
  cube: Point;
}[] = [
  {
    tone: "lilac",
    route: [
      [480.656, 316.483],
      [552.063, 275.681],
      [468.758, 228.078],
    ],
    cube: [468.756, 187.906],
  },
  {
    tone: "orange",
    route: [
      [540.164, 350.492],
      [665.125, 279.086],
    ],
    cube: [665.123, 240.914],
  },
  {
    tone: "lilac",
    route: [
      [540.164, 418.5],
      [677.026, 496.707],
    ],
    cube: [677.025, 456.531],
  },
  {
    tone: "lilac",
    route: [
      [480.657, 452.5],
      [403.301, 496.707],
      [492.558, 547.715],
    ],
    cube: [492.56, 507.539],
  },
  {
    tone: "orange",
    route: [
      [421.156, 418.5],
      [296.195, 489.906],
    ],
    cube: [296.193, 451.727],
  },
  {
    tone: "orange",
    route: [
      [421.153, 350.488],
      [308.094, 285.883],
    ],
    cube: [308.092, 247.711],
  },
];

const tones = {
  lilac: {
    line: "#B182C2",
    light: "#F0DBFA",
    edgeOpacity: 0.9,
    faces: ["#2A1F3A", "#1C1623", "#3C2B52"],
    /** How tall the sides of the cube are. */
    side: 28.196,
  },
  orange: {
    line: "#E8913F",
    light: "#FFD9B0",
    edgeOpacity: 1,
    faces: ["#7A4517", "#5E3410", "#9A581F"],
    side: 26.182,
  },
} as const;
const cubeEdges = { lilac: "#B182C2", orange: "#C0752F" } as const;

/**
 * The labels, as insets in percent of the drawing: top, right, bottom, left.
 * `asset` is the one it belongs to.
 */
const labels: readonly { asset?: number; inset: string; mobile: string }[] = [
  { asset: 1, inset: "33% 2% 57.5% 76%", mobile: "5% 0% 79% 63%" },
  { asset: 2, inset: "86% 0% 5% 79%", mobile: "80% 0% 7% 66%" },
  { asset: 4, inset: "82% 66% 8% 16%", mobile: "72% 60% 13% 8%" },
  { asset: 5, inset: "44% 65% 46% 16%", mobile: "16% 60% 69% 7%" },
  { inset: "76% 32% 18% 54%", mobile: "61% 22% 28% 52%" },
];

const PLATFORM_SIDE =
  "M361.648 384.492L480.658 452.498L599.666 384.492V390.868L480.658 458.874L361.648 390.868Z";

/** Time between one asset and the next. */
const STAGGER = 130;
const DRAW_TIME = 700;
/** Lights go one after the other, starting once all is there. */
const PERIOD = 9000;
const FIRST_LIGHT = 2600;

const at = (time: number, more?: Record<string, string>) =>
  ({ "--at": time, ...more }) as CSSProperties;

const toPath = (points: readonly Point[]) =>
  `M${points.map((point) => point.join(" ")).join("L")}`;

/** A dashed line that starts and ends with half a dash. */
function DashedLine({ from, to }: { from: Point; to: Point }) {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const dash = (length / Math.floor(length / 7.1) / 2).toFixed(4);
  return (
    <path
      d={toPath([from, to])}
      strokeDasharray={dash}
      strokeDashoffset={Number(dash) / 2}
    />
  );
}

/** What attackers can find around the assets that are on the list. */
export function FindIllustration({ alt }: { alt: string }) {
  return (
    <Illustration
      base={{ name: "find-base", alt, size, mobileSize, priority: true }}
      className="md:w-[99.25%]"
    >
      {/* On phones the drawing is 0.49 times as large, and moved a little. */}
      <svg
        viewBox="0 0 796 594"
        fill="none"
        aria-hidden="true"
        className="absolute top-[-13.103%] left-[-4.163%] w-[113.384%] max-w-none overflow-visible md:inset-0 md:w-full"
      >
        {assets.map(({ tone, route, cube: [x, y] }, index) => {
          const { line, light, edgeOpacity, faces, side } = tones[tone];
          const start = index * STAGGER;
          const maskId = `find-route-${index}`;
          const lightAt = FIRST_LIGHT + (index * PERIOD) / assets.length;
          const top = `M${x} ${y}l20.986 11.994l-20.986 11.993l-20.986 -11.993z`;
          const left = x - 20.986;
          const right = x + 20.986;

          return (
            <g key={index}>
              <mask
                id={maskId}
                maskUnits="userSpaceOnUse"
                x="250"
                y="180"
                width="460"
                height="400"
              >
                <path
                  d={toPath(route)}
                  pathLength={1}
                  stroke="#fff"
                  strokeWidth={8}
                  strokeLinecap="square"
                  className={styles.draw}
                  style={at(start)}
                />
                {/* The side of the platform covers where the lines begin. */}
                <path d={PLATFORM_SIDE} fill="#000" />
              </mask>
              <g
                mask={`url(#${maskId})`}
                stroke={line}
                strokeWidth={1.1901}
                strokeOpacity={0.8}
              >
                {route.slice(1).map((point, step) => (
                  <DashedLine key={step} from={route[step]} to={point} />
                ))}
              </g>
              <path
                d={toPath([...route].reverse())}
                pathLength={1}
                stroke={light}
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="0.1 3"
                className={styles.pulse}
                style={at(lightAt, {
                  "--period": `${PERIOD}ms`,
                  "--length": "0.1",
                })}
              />
              <g className={styles.land} style={at(start + DRAW_TIME - 150)}>
                <g
                  stroke={cubeEdges[tone]}
                  strokeOpacity={edgeOpacity}
                  strokeWidth={0.876098}
                >
                  <path
                    d={`M${right} ${y + 11.993 + side}l-20.986 11.993v${-side}l20.986 -11.993z`}
                    fill={faces[0]}
                  />
                  <path
                    d={`M${left} ${y + 11.993 + side}l20.986 11.993v${-side}l-20.986 -11.993z`}
                    fill={faces[1]}
                  />
                  <path d={top} fill={faces[2]} />
                </g>
                <path
                  d={top}
                  fill={light}
                  fillOpacity={0.3}
                  className={styles.sheen}
                  style={at(lightAt - 350, { "--period": `${PERIOD}ms` })}
                />
              </g>
            </g>
          );
        })}
      </svg>
      {labels.map(({ asset, inset, mobile }) => (
        <Layer
          key={inset}
          name="find-labels"
          size={size}
          mobileSize={mobileSize}
          priority
          className={`absolute inset-0 size-full max-w-none [clip-path:inset(var(--mobile-inset))] md:[clip-path:inset(var(--inset))] ${asset === undefined ? "" : styles.appear}`}
          style={at((asset ?? 0) * STAGGER + DRAW_TIME + 150, {
            "--inset": inset,
            "--mobile-inset": mobile,
          })}
        />
      ))}
    </Illustration>
  );
}
