import styles from "@/components/ui/stage.module.css";
import { at, Drawing, Light, Part as AnyPart } from "./drawing";

/** What a real attacker would do next. `x` is where the way there is. */
const steps = [
  { name: "lateral", x: 63.75 },
  { name: "data", x: 233.75 },
] as const;

const STOPS = 850;
const PERIOD = 7000;

const Part = ({ name }: { name: string }) => (
  <AnyPart of="safety-impact" name={name} />
);

/** Exploitability is confirmed, and both ways on from there are stopped. */
export function ImpactArt({ alt }: { alt: string }) {
  return (
    <Drawing
      viewBox="-0.42 -0.83 298.67 193.33"
      alt={alt}
      className="relative w-full max-md:aspect-[297/182] max-md:w-[calc(100%+2px)] max-md:shrink-0 md:mx-auto md:max-w-[298.7px]"
      svgClassName="block h-auto w-full max-md:absolute max-md:top-[-0.8px] max-md:left-[2.56%] max-md:w-[94.98%]"
    >
      <g className={styles.land}>
        <Part name="confirmed" />
      </g>
      <path
        d="M33.77 21.95L37.31 25.49L43.51 18.41"
        pathLength={1}
        stroke="#fff"
        strokeWidth={1.328}
        className={styles.draw}
        style={at(350, { "--for": "300ms" })}
      />
      {steps.map(({ name, x }, index) => {
        const route = `M${x} 43.75V88.75`;
        const time = STOPS + index * 160;
        const light = 3000 + index * 1800;

        return (
          <g key={name}>
            <path
              d={route}
              pathLength={1}
              stroke="#C0752F"
              strokeWidth={1.875}
              className={styles.draw}
              style={at(time - 300, { "--for": "350ms" })}
            />
            <Light
              route={route}
              color="#FFD9B0"
              width={1.875}
              length={0.3}
              time={light}
              period={PERIOD}
            />
            <rect
              x={x - 11.875}
              y={81.875}
              width={23.75}
              height={23.75}
              stroke="#E08A3A"
              className={styles.ring}
              style={at(light + 1200, { "--period": `${PERIOD}ms` })}
            />
            <g className={styles.pop} style={at(time)}>
              <Part name={`stop-${index + 1}`} />
            </g>
            <g className={styles.wake} style={at(time + 200)}>
              <Part name={name} />
            </g>
          </g>
        );
      })}
    </Drawing>
  );
}
