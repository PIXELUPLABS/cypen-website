import styles from "@/components/ui/stage.module.css";
import { at, Drawn, Light, Part as AnyPart } from "./drawing";

const DEPLOY = "M435.71 129.65V313.6";
const TRIGGER = "M465.38 313.6H610.45V384.81";

/** The progress of the run: how many of its ticks are filled. */
const TICKS = 20;
const FILLED = 7;
const RUN = 1950;

const Part = ({ name }: { name: string }) => (
  <AnyPart of="step-test" name={name} />
);

/** The design has taller labels in this drawing on phones. */
function Label({ name }: { name: string }) {
  return (
    <>
      <g className="max-md:hidden">
        <Part name={name} />
      </g>
      <g className="md:hidden">
        <Part name={`${name}-phone`} />
      </g>
    </>
  );
}

function Tick({ index, isFilled }: { index: number; isFilled?: boolean }) {
  return (
    <rect
      x={590.396 + index * 11.8679}
      y={435.247}
      width={7.417}
      height={23.736}
      fill={isFilled ? "#B182C2" : "#fff"}
      fillOpacity={isFilled ? 1 : 0.14}
    />
  );
}

/** A new endpoint lands among the known systems, and that starts a run. */
export function RetestDrawing() {
  return (
    <>
      <Part name="map" />
      <g className={styles.appear} style={at(800)}>
        <Part name="footprint" />
      </g>
      <Drawn route={DEPLOY} time={350} duration={550}>
        <Part name="deploy" />
      </Drawn>
      <Light route={DEPLOY} color="#FFD9B0" time={4200} period={7000} />
      <g className={styles.land} style={at(780)}>
        <Part name="cube" />
      </g>
      <Drawn route={TRIGGER} time={1250} duration={550}>
        <Part name="trigger" />
      </Drawn>
      <Light route={TRIGGER} color="#F0DBFA" time={5400} period={7000} />

      {Array.from({ length: TICKS }, (_, index) => {
        if (index >= FILLED) return <Tick key={index} index={index} />;
        const time = RUN + index * 110;

        return (
          <g key={index}>
            <g className={styles["stand-in"]} style={at(time + 300)}>
              <Tick index={index} />
            </g>
            <g className={styles.appear} style={at(time)}>
              <Tick index={index} isFilled />
            </g>
          </g>
        );
      })}

      <g className={styles.appear}>
        <Label name="endpoint" />
      </g>
      <g className={styles.appear} style={at(1650)}>
        <Label name="started" />
      </g>
    </>
  );
}
