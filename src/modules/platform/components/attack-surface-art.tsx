import type { CSSProperties } from "react";
import { Stage } from "@/components/ui/stage";
import styles from "@/components/ui/stage.module.css";

const IMAGES = "/images/platform";

/** The middle of the platform with the servers. */
const CENTRE = { x: 295.5, y: 227.707 };

/** The systems around the servers, clockwise. `x` and `y` are their middle. */
const systems = [
  { name: "demo", x: 140.797, y: 125.156, tone: "lilac" },
  { name: "staging", x: 450.203, y: 118.199, tone: "orange" },
  { name: "www", x: 450.203, y: 325.048, tone: "grey" },
  { name: "files", x: 140.797, y: 316.363, tone: "orange" },
] as const;

/** Where the texture on the orange platforms goes. */
const textures: Partial<Record<string, { x: number; y: number }>> = {
  staging: { x: 373.979, y: 74.093 },
  files: { x: 64.574, y: 272.253 },
};

const lights = {
  lilac: "#F0DBFA",
  orange: "#FFD9B0",
  grey: "#FFFFFF",
} as const;

/** Time between one system and the next. */
const STAGGER = 170;
const DRAW_TIME = 650;
/** Lights go to one system after the other, starting once all is there. */
const PERIOD = 10000;
const FIRST_LIGHT = 2700;

const at = (time: number, more?: Record<string, string>) =>
  ({ "--at": time, ...more }) as CSSProperties;

function Part({ name }: { name: string }) {
  return <use href={`${IMAGES}/attack-surface-parts.svg#${name}`} />;
}

/** The part of the way to a system that no platform covers. */
function getRoute(x: number, y: number) {
  const side = Math.sign(x - CENTRE.x) * 154.703;
  const height = Math.sign(y - CENTRE.y) * 97.341;
  const point = (along: number) =>
    `${(CENTRE.x + side * along).toFixed(2)} ${(CENTRE.y + height * along).toFixed(2)}`;
  return `M${point(0.22)}L${point(0.78)}`;
}

/** Servers linked to all that attackers can reach from outside. */
export function AttackSurfaceArt({ alt }: { alt: string }) {
  return (
    <Stage className="relative mt-4 aspect-[1029/868] max-md:mb-[-7.2px] md:mx-auto md:mt-8 md:aspect-[591/452] md:w-[87.17%] lg:mt-[33px]">
      {/* On phones the drawing is wider than the card, which cuts it off. */}
      <svg
        viewBox="0 0 591 452"
        fill="none"
        role="img"
        aria-label={alt}
        className="absolute top-0 left-[-4.843%] w-[110.27%] max-w-none md:left-0 md:w-full"
      >
        {systems.map(({ name, x, y, tone }, index) => {
          const route = getRoute(x, y);
          const maskId = `surface-link-${name}`;

          return (
            <g key={name}>
              <mask
                id={maskId}
                maskUnits="userSpaceOnUse"
                width="591"
                height="452"
              >
                <path
                  d={route}
                  pathLength={1}
                  stroke="#fff"
                  strokeWidth={8}
                  className={styles.draw}
                  style={at(index * STAGGER, { "--for": `${DRAW_TIME}ms` })}
                />
              </mask>
              <g mask={`url(#${maskId})`}>
                <Part name={`link-${name}`} />
              </g>
              <path
                d={route}
                pathLength={1}
                stroke={lights[tone]}
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeDasharray="0.16 3"
                className={styles.pulse}
                style={at(FIRST_LIGHT + (index * PERIOD) / systems.length, {
                  "--period": `${PERIOD}ms`,
                  "--length": "0.16",
                })}
              />
            </g>
          );
        })}

        <Part name="zone-server" />
        <Part name="asset-server" />
        {[3700, 5300, 4500].map((period, index) => (
          <g
            key={period}
            className={styles.blink}
            style={at(index * 600, { "--period": `${period}ms` })}
          >
            <Part name={`lights-${index + 1}`} />
          </g>
        ))}

        {systems.map(({ name, x, y, tone }, index) => {
          const landing = index * STAGGER + DRAW_TIME - 200;
          const texture = textures[name];

          return (
            <g key={name}>
              <g className={styles.land} style={at(landing)}>
                <Part name={`zone-${name}`} />
                {texture && (
                  <>
                    <image
                      href={`${IMAGES}/platform-glyphs-${name}.webp`}
                      {...texture}
                      width={153}
                      height={89}
                    />
                    <Part name={`edge-${name}`} />
                  </>
                )}
                <path
                  d={`M${x} ${y - 44.325}l76.77 44.325l-76.77 44.325l-76.77 -44.325z`}
                  fill={lights[tone]}
                  fillOpacity={tone === "orange" ? 0.28 : 0.14}
                  className={styles.sheen}
                  style={at(
                    FIRST_LIGHT + (index * PERIOD) / systems.length + 1500,
                    { "--period": `${PERIOD}ms` },
                  )}
                />
              </g>
              <g className={styles.land} style={at(landing + 140)}>
                <Part name={`asset-${name}`} />
              </g>
              <g className={styles.appear} style={at(landing + 450)}>
                <Part name={`label-${name}`} />
              </g>
            </g>
          );
        })}
      </svg>
    </Stage>
  );
}
