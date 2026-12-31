import styles from "@/components/ui/stage.module.css";
import { Art } from "./art";
import { at, Drawing, Drawn, Light, Part as AnyPart } from "./drawing";

const LILAC = "#D6B4E4";

/** What Cypen sends: its line, the door it goes to and when it leaves. */
const SENDS = [
  {
    name: "assets",
    route: "M226.97 397.61L464.74 260.33",
    door: "M449.77 217.11L479.72 234.4V268.97L449.77 251.68V217.11Z",
    color: LILAC,
    glow: "#8C62A0",
    light: 0,
  },
  {
    name: "findings",
    route: "M297.42 438.29L535.19 301",
    door: "M520.22 257.79L550.17 275.07V309.65L520.22 292.36V257.79Z",
    color: "#FFB469",
    glow: "#C0752F",
    light: 700,
  },
  {
    name: "steps",
    route: "M367.87 478.96L605.65 341.68",
    door: "M590.67 298.47L620.62 315.75V350.33L590.67 333.04V298.47Z",
    color: LILAC,
    glow: "#8C62A0",
    light: 1400,
  },
  {
    name: "retest",
    route: "M438.32 519.64L676.1 382.36",
    door: "M661.13 339.14L691.07 356.43V391L661.13 373.72V339.14Z",
    color: "#82DCA0",
    glow: "#3DAA66",
    light: 2100,
  },
];

/** The agents on the other side: their line and the floor they stand on. */
const AGENTS = [
  {
    name: "claude",
    route: "M478.83 252.2L632.07 163.73",
    floor: "M591.56 140.33L672.58 93.55L753.6 140.33L672.58 187.11Z",
    light: 0,
  },
  {
    name: "codex",
    route: "M584.51 313.21L737.75 224.74",
    floor: "M697.24 201.35L778.26 154.57L859.28 201.35L778.26 248.13Z",
    light: 700,
  },
  {
    name: "cursor",
    route: "M690.19 374.22L843.43 285.75",
    floor: "M802.92 262.36L883.94 215.59L964.97 262.36L883.94 309.14Z",
    light: 1400,
  },
];

const PERIOD = 9000;
/** The first light leaves Cypen, then goes on behind the gate. */
const LEAVES = 3300;
const PASSES = LEAVES + 1600;

const Part = ({ name }: { name: string }) => <AnyPart of="mcp" name={name} />;

/** Phones have labels of their own, as the text in them is a bit smaller. */
const Label = ({ name }: { name: string }) => (
  <>
    <g className="max-md:hidden">
      <Part name={`label-${name}`} />
    </g>
    <g className="md:hidden">
      <Part name={`label-${name}-phone`} />
    </g>
  </>
);

/** What Cypen finds goes through the MCP gate to the coding agents. */
export function McpArt({ alt }: { alt: string }) {
  return (
    <div className="relative">
      <Art
        name="mcp-paper"
        alt=""
        mobile={{ width: 1035, height: 900 }}
        desktop={{
          width: 4131,
          height: 2256,
          sizes: "(min-width: 1440px) 1377px, (min-width: 768px) 96vw",
        }}
      />
      <Drawing
        viewBox="0 0 999.62 667.09"
        alt={alt}
        className="absolute top-[15.93%] left-[5.51%] w-[88.7%] md:top-[5.69%] md:left-[13.74%] md:w-[72.59%]"
        svgClassName="h-auto w-full"
      >
        {AGENTS.map(({ name, route, floor, light }, index) => (
          <g key={name}>
            <Drawn route={route} time={1350 + index * 120} duration={600}>
              <Part name={`way-${name}`} />
            </Drawn>
            <Light
              route={route}
              color={LILAC}
              width={2.4}
              length={0.22}
              time={PASSES + light}
              period={PERIOD}
            />
            <g className={styles.wake} style={at(1800 + index * 120)}>
              <Part name={`pad-${name}`} />
              <path
                d={floor}
                fill="#B182C2"
                fillOpacity={0.35}
                className={styles.sheen}
                style={at(PASSES + light + 1000, { "--period": `${PERIOD}ms` })}
              />
              <Part name={`cube-${name}`} />
            </g>
          </g>
        ))}
        <Part name="gate" />

        {SENDS.map(({ name, route, door, color, glow, light }, index) => (
          <g key={name}>
            <path
              d={door}
              fill={glow}
              fillOpacity={0.5}
              className={styles.sheen}
              style={at(LEAVES + light + 1150, { "--period": `${PERIOD}ms` })}
            />
            <Drawn route={route} time={100 + index * 120} duration={900}>
              <Part name={`way-${name}`} />
            </Drawn>
            <Light
              route={route}
              color={color}
              width={2.4}
              time={LEAVES + light}
              period={PERIOD}
            />
            {/* Along its line, from Cypen to the gate. */}
            <g
              className={styles.arrive}
              style={at(420 + index * 120, { "--from": "-95.26px 55px" })}
            >
              <Part name={`cube-${name}`} />
            </g>
          </g>
        ))}
        <Part name="cypen" />

        {AGENTS.map(({ name }, index) => (
          <g
            key={name}
            className={styles.appear}
            style={at(2000 + index * 120)}
          >
            <Label name={name} />
          </g>
        ))}
        {SENDS.map(({ name }, index) => (
          <g
            key={name}
            className={styles.appear}
            style={at(1100 + index * 120)}
          >
            <Label name={name} />
          </g>
        ))}
      </Drawing>
    </div>
  );
}
