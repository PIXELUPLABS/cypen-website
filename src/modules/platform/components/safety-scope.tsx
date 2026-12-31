import styles from "@/components/ui/stage.module.css";
import { at, Drawing, Drawn, Light, Part as AnyPart } from "./drawing";

/** From a system in the scope to where its request is stopped. */
const EGRESS = "M379.02 207.68L432.96 238.82L448 247.5";
const LEAVING = 1500;
const LIGHT = { time: 3600, period: 6500 };

const Part = ({ name }: { name: string }) => (
  <AnyPart of="safety-scope" name={name} />
);

/** Two systems in a box. A request from one of them can't leave it. */
export function ScopeArt({ alt }: { alt: string }) {
  return (
    <Drawing
      viewBox="0 0 698 353"
      alt={alt}
      className="relative w-full max-md:-ml-3 max-md:aspect-[321/113] max-md:w-[calc(100%+26px)] max-md:shrink-0 md:mx-auto md:max-w-[698px]"
      /* On phones there is no space above and under the box. */
      svgClassName="h-auto w-full max-md:absolute max-md:top-[-22.17%]"
    >
      <Part name="box" />
      <Drawn route={EGRESS} time={LEAVING} duration={400}>
        <Part name="egress" />
      </Drawn>
      <g className={styles.wake} style={at(LEAVING)}>
        <Part name="blocked" />
      </g>
      <Light route={EGRESS} color="#FFB469" width={2.4} {...LIGHT} />
      <g className={styles.land} style={at(100)}>
        <Part name="system-1" />
      </g>
      <g className={styles.land} style={at(260)}>
        <Part name="system-2" />
      </g>
      <Part name="front" />
      <Part name="vendor" />

      <rect
        width={22.65}
        height={22.65}
        transform="matrix(0.866025 -0.5 0 1 443.52 239.375)"
        stroke="#E08A3A"
        strokeWidth={1.2}
        className={styles.ring}
        style={at(LIGHT.time + 1150, { "--period": `${LIGHT.period}ms` })}
      />
      <g className={styles.pop} style={at(LEAVING + 280)}>
        <Part name="block" />
      </g>

      <g stroke="#8320C5" strokeWidth={1.132}>
        <path
          d="M303.5 129.2H139.29"
          pathLength={1}
          className={styles.draw}
          style={at(600, { "--for": "500ms" })}
        />
        <path
          d="M379.02 172.8H558.31"
          pathLength={1}
          className={styles.draw}
          style={at(760, { "--for": "500ms" })}
        />
      </g>
      <g className={styles.pop} style={at(520)}>
        <Part name="pin-1" />
      </g>
      <g className={styles.pop} style={at(680)}>
        <Part name="pin-2" />
      </g>
      <g className={styles.appear} style={at(980)}>
        <Part name="chip-1" />
      </g>
      <g className={styles.appear} style={at(1140)}>
        <Part name="chip-2" />
      </g>
      <Part name="chip-vendor" />
    </Drawing>
  );
}
