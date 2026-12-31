import styles from "@/components/ui/stage.module.css";
import { at, Drawn, Light, Part as AnyPart } from "./drawing";

/** The assets around the organisation. Each `route` starts at its platform. */
const assets = [
  { name: "www", route: "M356 250.6L262.4 196.6", light: "#FFFFFF" },
  { name: "ip", route: "M356 322.3L262.4 376.4", light: "#FFFFFF" },
  { name: "orange", route: "M480 322.3L573.8 376.4", light: "#FFD9B0" },
  { name: "lilac", route: "M480 250.6L608.9 176.3", light: "#F0DBFA" },
] as const;

/** What is found inside the last asset. */
const details = [
  { name: "permissions", branch: "M707.81 144.57V107.41H728.09" },
  { name: "auth-flows", branch: "M707.81 144.57H728.09" },
  { name: "features", branch: "M707.81 144.57V181.73H728.09" },
] as const;

const STAGGER = 140;
const DRAW_TIME = 600;
/** When the last asset is there and opens up. */
const EXPLORE = 1250;
const FIRST_LIGHT = 2700;
const PERIOD = 10000;

const Part = ({ name }: { name: string }) => (
  <AnyPart of="step-discover" name={name} />
);

/** An organisation, and links from it to all it has on the internet. */
export function DiscoverDrawing() {
  return (
    <>
      <Part name="grid" />

      {assets.map(({ name, route, light }, index) => (
        <g key={name}>
          <Drawn route={route} time={index * STAGGER} duration={DRAW_TIME}>
            <Part name={`link-${name}`} />
          </Drawn>
          <Light
            route={route}
            color={light}
            time={FIRST_LIGHT + (index * PERIOD) / assets.length}
            period={PERIOD}
          />
        </g>
      ))}

      <image
        href="/images/platform/step-platform.webp"
        x={297}
        y={217}
        width={242}
        height={146}
      />

      {assets.map(({ name }, index) => {
        const landing = index * STAGGER + DRAW_TIME - 180;

        return (
          <g key={name}>
            <g className={styles.land} style={at(landing)}>
              <Part name={`cube-${name}`} />
            </g>
            {name !== "lilac" && (
              <g className={styles.appear} style={at(landing + 280)}>
                <Part name={`label-${name}`} />
              </g>
            )}
          </g>
        );
      })}

      <g stroke="#B182C2" strokeWidth={0.845}>
        <path
          d="M661.36 144.57H707.81"
          pathLength={1}
          className={styles.draw}
          style={at(EXPLORE, { "--for": "260ms", "--ease": "ease-in" })}
        />
        {details.map(({ name, branch }) => (
          <path
            key={name}
            d={branch}
            pathLength={1}
            className={styles.draw}
            style={at(EXPLORE + 260, {
              "--for": "360ms",
              "--ease": "ease-out",
            })}
          />
        ))}
      </g>
      {details.map(({ name }, index) => (
        <g
          key={name}
          className={styles.appear}
          style={at(EXPLORE + 480 + index * 110)}
        >
          <Part name={name} />
        </g>
      ))}
    </>
  );
}
