import styles from "@/components/ui/stage.module.css";
import { at, Drawn, Light, Part as AnyPart } from "./drawing";

const EDGE =
  "M228.83 132.59C280.05 79.11 358.45 56.45 419.19 53.73C479.93 51.01 531.13 98.15 593.23 116.27C655.33 134.4 755.95 123.07 791.75 162.5C827.55 201.94 832.09 306.63 808.07 352.86C784.04 399.09 691.13 402.72 647.62 439.88C604.11 477.05 606.83 561.81 547 575.86C487.18 589.9 361.17 557.73 288.66 524.19C216.15 490.64 121.86 439.88 111.9 374.62C101.93 309.35 177.61 186.07 228.83 132.59Z";
const EDGE_TIME = 1500;

/** The systems on the edge, and how much of its time the line takes to them. */
const systems = [
  { name: "system-1", reached: 0.866 },
  { name: "system-2", reached: 0.295 },
  { name: "system-3", reached: 0.462 },
  { name: "system-4", reached: 0.162 },
  { name: "system-5", reached: 0.505 },
  { name: "system-6", reached: 0.555 },
  { name: "system-7", reached: 0.637 },
  { name: "system-8", reached: 0.73 },
] as const;

/** The two ways in. `entry` is the square on the edge that gives way. */
const novel = {
  route: "M298.6 -22.7L312.86 178.78",
  entry: "M299.29 73.49L311.53 73.21L311.8 85.45L299.57 85.72Z",
  time: 1350,
};
const cve = {
  route: "M768.72 36.18L687.3 251.92",
  entry: "M730.13 125.85L741.44 130.53L736.76 141.84L725.45 137.16Z",
  time: 1700,
};
const WAY_TIME = 650;
const RING_PERIOD = 5200;

const Part = ({ name }: { name: string }) => (
  <AnyPart of="step-find" name={name} />
);

/** The attack surface of a system, with two ways through its edge. */
export function FindDrawing() {
  return (
    <>
      <Part name="land" />
      <g className={styles.wake} style={at(500)}>
        <Part name="known" />
      </g>
      <Part name="core" />
      <path
        d={EDGE}
        pathLength={1}
        stroke="#B182C2"
        strokeWidth={2.72}
        className={styles.draw}
        style={at(0, {
          "--for": `${EDGE_TIME}ms`,
          "--ease": "cubic-bezier(0.45, 0, 0.55, 1)",
        })}
      />
      <Light
        route={EDGE}
        color="#F0DBFA"
        time={3200}
        period={16000}
        length={0.07}
        width={2.72}
      />
      {systems.map(({ name, reached }) => (
        <g
          key={name}
          className={styles.pop}
          style={at(Math.round(reached * EDGE_TIME) - 60)}
        >
          <Part name={name} />
        </g>
      ))}
      <g className={styles.wake} style={at(500)}>
        <Part name="systems-known" />
      </g>
      <g className={styles.appear} style={at(950)}>
        <Part name="tag" />
      </g>

      {[novel, cve].map(({ entry, time }) => (
        <path
          key={time}
          d={entry}
          stroke="#E8964C"
          strokeWidth={1}
          className={styles.ring}
          style={at(time + 1500, { "--period": `${RING_PERIOD}ms` })}
        />
      ))}

      <g className={styles.appear} style={at(novel.time + WAY_TIME - 100)}>
        <Part name="novel" />
      </g>
      <g className={styles.appear} style={at(cve.time + WAY_TIME - 100)}>
        <Part name="cve" />
      </g>
      <Drawn route={novel.route} time={novel.time} duration={WAY_TIME}>
        <Part name="way-novel" />
      </Drawn>
      <Drawn route={cve.route} time={cve.time} duration={WAY_TIME}>
        <Part name="way-cve" />
      </Drawn>
      <g className={styles.pop} style={at(cve.time - 200)}>
        <Part name="outside" />
      </g>
      <g className={styles.pop} style={at(cve.time + 240)}>
        <Part name="entry-cve" />
      </g>
    </>
  );
}
