import type { CSSProperties, ReactNode } from "react";
import type { SolutionIllustrationName } from "../home.types";
import { waves } from "./solution-illustration.data";
import styles from "./solution-motion.module.css";

const orange = "#d56700";
const green = "#208717";
const violet = "#8a45c4";

/** When an element starts to move, in milliseconds. */
function at(moment: number, more?: Record<`--${string}`, string | number>) {
  return { "--at": moment, ...more } as CSSProperties;
}

/** Squares that follow each other along a line, each one fainter. */
function Pulse({
  className,
  start,
  period,
  color,
}: {
  className: string;
  start: number;
  period: number;
  color: string;
}) {
  return [0, 1, 2, 3].map((index) => (
    <g
      key={index}
      className={`${styles.extra} ${className}`}
      style={at(start + index * 45, { "--period": `${period}ms` })}
    >
      <path
        d="M-3-3h6v6h-6z"
        fill={color}
        fillOpacity={1 - index * 0.25}
        stroke="#fff"
        strokeOpacity={index === 0 ? 1 : 0}
        strokeWidth="1.5"
        paintOrder="stroke"
        transform={`scale(${1 - index * 0.15})`}
      />
    </g>
  ));
}

/** Squares that spread from a cell, inside the window. */
function Rings({
  name,
  color,
}: {
  name: "depth" | "remediate";
  color: string;
}) {
  const { at: start, period, center } = waves[name]!;
  const { x, y } = center!;
  return (
    <svg x="1" y="17" width="250.5" height="250" viewBox="1 17 250.5 250">
      {[0, 130].map((delay) => (
        <path
          key={delay}
          className={`${styles.extra} ${styles.ring}`}
          style={at(start + delay, {
            "--period": `${period}ms`,
            "--from": 0.2,
          })}
          d={`M${x - 170} ${y - 170}h340v340h-340z`}
          stroke={color}
          strokeWidth="3"
        />
      ))}
    </svg>
  );
}

export function WarningSign() {
  return (
    <path
      d="M201.467 202.747l13.496 23.375a1.417 1.417 0 0 1-1.227 2.125h-26.991a1.417 1.417 0 0 1-1.227-2.125l13.495-23.375a1.417 1.417 0 0 1 2.454 0ZM189.199 225.414h22.083L200.24 206.289 189.199 225.414ZM198.824 221.164h2.833v2.833h-2.833v-2.833ZM198.824 211.247h2.833v7.084h-2.833v-7.084Z"
      fill="#000"
      fillOpacity="0.47"
    />
  );
}

/** A scan finds hidden assets. A frame visits them and keeps one in view. */
function InView() {
  return (
    <>
      <g
        className={`${styles.extra} ${styles.scan}`}
        style={at(0, { "--period": `${waves.visibility!.period}ms` })}
      >
        <path d="M2 24h248.5v2H2z" fill={orange} />
        {[0.2, 0.13, 0.08, 0.04].map((opacity, index) => (
          <path
            key={opacity}
            d={`M2 ${18 - index * 6}h248.5v6H2z`}
            fill="#ff7100"
            fillOpacity={opacity}
          />
        ))}
      </g>
      <g stroke={orange}>
        <g className={styles.hunt} style={at(1250)}>
          <path
            className={styles.hold}
            style={at(2750)}
            d="M156.75 182v-10h10M206.75 182v-10h-10M206.75 212v10h-10M156.75 212v10h10"
            strokeWidth="2"
          />
        </g>
        <g className={styles.eye} style={at(2600)}>
          <path
            d="M173.8 197c2.2-3.6 4.9-5.3 8-5.3s5.8 1.7 8 5.3c-2.2 3.6-4.9 5.3-8 5.3s-5.8-1.7-8-5.3Z"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle
            className={styles.pupil}
            style={at(3000)}
            cx="181.8"
            cy="197"
            r="2.4"
            fill={orange}
            stroke="none"
          />
        </g>
      </g>
    </>
  );
}

/** Three weaknesses are joined, one after the other, into one way in. */
function ExploitPath() {
  const { at: impact, period } = waves.depth!;
  return (
    <>
      <Rings name="depth" color="#ff7100" />
      <g className={styles.slam} style={at(1500)}>
        <WarningSign />
      </g>
      <path
        className={styles.draw}
        style={at(0, { "--for": "1400ms" })}
        pathLength="1"
        d="M33.8 49v37h74v74h92.5v14"
        stroke={orange}
        strokeWidth="1.5"
      />
      <g fill={orange}>
        <path className={styles.pop} style={at(0)} d="M29.8 45h8v8h-8z" />
        <path className={styles.pop} style={at(540)} d="M102.8 81h10v10h-10z" />
        <path
          className={styles.pop}
          style={at(1080)}
          d="M138.8 154h12v12h-12z"
        />
        <path
          className={styles.appear}
          style={at(1330)}
          d="M196.3 173.5h8l-4 6.5z"
        />
      </g>
      <Pulse
        className={styles.exploit}
        // Arrives together with the next wave.
        start={impact + period * 0.72}
        period={period}
        color="#ff7100"
      />
    </>
  );
}

/** A prompt is pasted into an assistant, and every weakness is fixed. */
function FixPrompt() {
  return (
    <>
      <Rings name="remediate" color="#65cc5c" />
      <g stroke={green} strokeWidth="1.414">
        {[
          { moment: 2150, d: "M28.25 48.25l4 4 7-7" },
          { moment: 1950, d: "M102.25 85.25l4 4 7-7" },
          { moment: 1750, d: "M139.25 159.25l4 4 7-7" },
        ].map(({ moment, d }) => (
          <path
            key={d}
            className={styles.draw}
            style={at(moment)}
            pathLength="1"
            d={d}
          />
        ))}
        <path
          className={styles.draw}
          style={at(1500, { "--for": "420ms", "--ease": "var(--glide)" })}
          pathLength="1"
          d="M185.583 213.5l10.667 10.667 18.667-18.667"
          strokeWidth="3.771"
        />
      </g>
      <path
        className={styles.paste}
        style={at(900)}
        d="M200.3 108v66"
        stroke={orange}
        strokeWidth="1.5"
        strokeDasharray="3"
        strokeDashoffset="1.5"
      />
      <path
        className={styles.appear}
        style={at(1330)}
        d="M196.3 173.5h8l-4 6.5z"
        fill={orange}
      />
      <g className={styles.card} style={at(0)}>
        <path d="M174.5 108h98v2.425h-98z" fill="#d76801" />
        <path
          d="M175.125 58.625h96.75v48.75h-96.75z"
          fill="#fdd3ae"
          stroke={orange}
          strokeWidth="1.25"
        />
        <path d="M187.5 73h14v14h-14z" stroke={orange} strokeWidth="2" />
        <path
          className={styles.copy}
          style={at(350)}
          d="M193.5 79h14v14h-14z"
          fill="#fdd3ae"
          stroke={orange}
          strokeWidth="2"
        />
        <g fill={orange} fillOpacity="0.7">
          <path
            className={styles.type}
            style={at(400)}
            d="M220.5 72h38v3h-38z"
          />
          <path
            className={styles.type}
            style={at(530)}
            d="M220.5 81h28v3h-28z"
          />
          <path
            className={styles.type}
            style={at(660)}
            d="M220.5 90h34v3h-34z"
          />
        </g>
      </g>
    </>
  );
}

const LAP_START = 1800;
const LAP_PERIOD = 5000;

/** Something changes, it is tested, fixed and tested again. */
function TestingLoop() {
  return (
    <>
      <g stroke="#313131" strokeWidth="1.5">
        <path
          className={styles.draw}
          style={at(450)}
          pathLength="1"
          d="M86.8 86H161"
        />
        <path
          className={styles.draw}
          style={at(950)}
          pathLength="1"
          d="M181.8 102v74"
        />
        <path
          className={styles.draw}
          style={at(1450, { "--for": "500ms" })}
          pathLength="1"
          d="M165.8 197h-95v-90"
        />
      </g>
      <g fill="#313131">
        <path className={styles.appear} style={at(700)} d="M160 82v8l5.8-4z" />
        <path
          className={styles.appear}
          style={at(1200)}
          d="M177.8 175h8l-4 6z"
        />
        <path
          className={styles.appear}
          style={at(1900)}
          d="M66.8 108h8l-4-6z"
        />
      </g>
      <Pulse
        className={styles.lap}
        start={LAP_START}
        period={LAP_PERIOD}
        color="#ff7100"
      />
      {/* A cell answers when the pulse reaches it. */}
      {[
        { moment: 0.27, x: 165.8, y: 70, color: orange },
        { moment: 0.6, x: 165.8, y: 181, color: green },
        { moment: 0.97, x: 54.8, y: 70, color: violet },
      ].map(({ moment, x, y, color }) => (
        <path
          key={color}
          className={`${styles.extra} ${styles.ring}`}
          style={at(LAP_START + LAP_PERIOD * moment, {
            "--period": `${LAP_PERIOD}ms`,
            "--from": 0.62,
          })}
          d={`M${x - 10} ${y - 10}h52v52h-52z`}
          stroke={color}
          strokeWidth="2"
        />
      ))}
      <path
        className={styles.pop}
        style={at(350)}
        d="M70.8 80v12M64.8 86h12"
        stroke={violet}
        strokeWidth="1.8"
      />
      <g
        className={styles.pop}
        style={at(850)}
        stroke={orange}
        strokeWidth="1.4"
      >
        <path d="M181.8 79.5l7.2 12.5h-14.4z" strokeLinejoin="round" />
        <path d="M181.8 84v4M181.8 89.3v1.2" />
      </g>
      <path
        className={styles.draw}
        style={at(1350)}
        pathLength="1"
        d="M175.8 197.2l4.2 4 7.8-8.2"
        stroke={green}
        strokeWidth="1.8"
      />
      <g className={styles.pop} style={at(100)}>
        <path
          className={styles.turn}
          style={at(300, { "--period": `${LAP_PERIOD}ms` })}
          d="M141.301 137C140.461 134.08 138.782 131.471 136.472 129.498C134.161 127.525 131.322 126.274 128.307 125.901C125.292 125.528 122.233 126.049 119.512 127.4C116.791 128.751 114.527 130.872 113.001 133.5M111.301 146C112.14 148.92 113.82 151.528 116.13 153.502C118.44 155.475 121.279 156.726 124.295 157.099C127.31 157.472 130.368 156.95 133.089 155.599C135.811 154.248 138.075 152.127 139.601 149.5M112.602 125.5V134H121.002M140.002 157.5V149H131.602"
          stroke="#fff"
          strokeWidth="2.4"
        />
      </g>
    </>
  );
}

/** What is drawn on top of the cells. */
export const solutionDetails = {
  visibility: InView,
  depth: ExploitPath,
  remediate: FixPrompt,
  continuous: TestingLoop,
} satisfies Record<SolutionIllustrationName, () => ReactNode>;
