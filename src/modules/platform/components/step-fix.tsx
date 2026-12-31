import { useId } from "react";
import styles from "@/components/ui/stage.module.css";
import { at, Drawn, Light, Part as AnyPart } from "./drawing";

/** How far each finding is from the first cube, which stands in for it. */
const findings = [
  { x: 0, y: 38.4 },
  { x: 99.76, y: 57.6 },
  { x: -33.256, y: 96 },
  { x: 33.256, y: 134.4 },
] as const;

/** The ranked findings. `x` and `y` are the lowest corner of the bar. */
const bars = [
  { x: 595.2, y: 296.8, height: 156.8 },
  { x: 656.17, y: 332, height: 115.2 },
  { x: 717.14, y: 367.2, height: 75.2 },
  { x: 778.1, y: 402.4, height: 36.8 },
] as const;

const ROUTE = "M358.4 275.2H526.4";
const PROOF = 850;
const RANKING = 1400;

const Part = ({ name }: { name: string }) => (
  <AnyPart of="step-fix" name={name} />
);

/** Of many findings, the four that matter are lined up by importance. */
export function FixDrawing() {
  const id = useId();

  return (
    <>
      <Part name="floor" />
      {findings.map((_, index) => (
        <g key={index} className={styles.appear} style={at(150 + index * 130)}>
          <Part name={`tile-${index + 1}`} />
        </g>
      ))}
      {/* From back to front, as each cube covers some of the one behind it. */}
      {findings.map(({ x, y }, index) => (
        <g key={index}>
          <Part name={`cubes-${index + 1}`} />
          <g className={styles["stand-in"]} style={at(700 + index * 130)}>
            <g transform={`translate(${x} ${y})`}>
              <Part name="cube" />
            </g>
          </g>
          <g className={styles.appear} style={at(150 + index * 130)}>
            <Part name={`found-${index + 1}`} />
          </g>
        </g>
      ))}
      <Part name="cubes-5" />

      <Part name="ranking" />
      {bars.map(({ x, y, height }, index) => (
        <g key={height}>
          <clipPath id={`${id}-${index}`}>
            <path
              d={`M${x - 39} ${y - 20.6}L${x} ${y + 1.9}L${x + 39} ${y - 20.6}V-80H${x - 39}Z`}
            />
          </clipPath>
          <g clipPath={`url(#${id}-${index})`}>
            <g
              className={styles.rise}
              style={at(RANKING + index * 120, { "--height": `${height}px` })}
            >
              <Part name={`bar-${index + 1}`} />
            </g>
          </g>
        </g>
      ))}

      <Drawn route={ROUTE} time={PROOF} duration={600}>
        <Part name="path" />
      </Drawn>
      <Light route={ROUTE} color="#F0DBFA" time={3400} period={7000} />
      <g className={styles.appear} style={at(PROOF + 450)}>
        <Part name="arrow" />
      </g>
      <Drawn route="M440 270.4V227.2" time={PROOF + 260} duration={300}>
        <Part name="stem" />
      </Drawn>
      <g className={styles.pop} style={at(PROOF + 200)}>
        <Part name="node" />
      </g>
      {bars.map(({ height }, index) => (
        <g
          key={height}
          className={styles.appear}
          style={at(RANKING + 700 + index * 120)}
        >
          <Part name={`stem-${index + 1}`} />
        </g>
      ))}
      <g className={styles.appear} style={at(PROOF + 420)}>
        <Part name="impact" />
      </g>
      {bars.map(({ height }, index) => (
        <g
          key={height}
          className={styles.land}
          style={at(RANKING + 640 + index * 120)}
        >
          <Part name={`rank-${index + 1}`} />
        </g>
      ))}
    </>
  );
}
