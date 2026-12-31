import type { CSSProperties } from "react";
import { Stage } from "@/components/ui/stage";
import styles from "@/components/ui/stage.module.css";

const IMAGES = "/images/platform";

/** The rows of the signed-in side, from top to bottom. */
const ROWS = [136.719, 175.781, 214.844, 253.906, 292.969];
const FINDING = 3;

/** The line from the button to the signed-in side. */
const LINK = { from: 250, to: 304.687, y: 277.344 };

/** Every time, a light signs in and then all rows are checked. */
const PERIOD = 9000;
const SIGN_IN = 200;
const OPEN = 850;
const FIRST_LIGHT = 900;
/** When the light is through the line. */
const FIRST_CHECK = FIRST_LIGHT + 1300;
const ROW_GAP = 150;
const FOUND = FIRST_CHECK + FINDING * ROW_GAP + 350;

const at = (time: number, more?: Record<string, string>) =>
  ({ "--at": time, ...more }) as CSSProperties;
const again = { "--period": `${PERIOD}ms` };

function Part({ name }: { name: string }) {
  return <use href={`${IMAGES}/web-application-parts.svg#${name}`} />;
}

/** An application tested without and with an account. */
export function WebApplicationArt({ alt }: { alt: string }) {
  return (
    <Stage className="mx-auto mt-6 w-[86.6%] max-md:mb-[0.9px] md:mt-10 md:w-[86.42%] lg:mt-[81px]">
      <svg
        viewBox="0 0 585.938 375"
        fill="none"
        role="img"
        aria-label={alt}
        className="block h-auto w-full"
      >
        <Part name="window" />
        <image
          href={`${IMAGES}/window-glyphs.webp`}
          y={36.133}
          width={5}
          height={339}
        />
        <Part name="before" />
        <g className={styles.press} style={at(SIGN_IN)}>
          <Part name="button" />
        </g>

        <g className={styles.wake} style={at(OPEN)}>
          <Part name="after" />
        </g>
        <g className={styles.appear} style={at(OPEN + 150)}>
          <Part name="heading" />
        </g>
        {ROWS.map((y, index) => {
          const isFinding = index === FINDING;

          return (
            <g
              key={y}
              className={styles.land}
              style={at(OPEN + 250 + index * 90)}
            >
              {isFinding ? (
                <>
                  <g className={styles["stand-in"]} style={at(FOUND)}>
                    <g transform={`translate(0 ${y - ROWS[1]})`}>
                      <Part name="row-2" />
                    </g>
                  </g>
                  <g className={styles.appear} style={at(FOUND)}>
                    <Part name="finding" />
                  </g>
                  <rect
                    x={332.031}
                    y={266.602}
                    width={5.859}
                    height={5.859}
                    stroke="#E8A25F"
                    strokeWidth={0.75}
                    className={styles.ring}
                    style={at(FOUND + 300, again)}
                  />
                </>
              ) : (
                <Part name={`row-${index + 1}`} />
              )}
              <rect
                x={320.312}
                y={y}
                width={226.562}
                height={31.25}
                fill={isFinding ? "#E8A25F" : "#DBABF2"}
                fillOpacity={isFinding ? 0.14 : 0.08}
                className={styles.sheen}
                style={at(FIRST_CHECK + index * ROW_GAP, again)}
              />
            </g>
          );
        })}

        <mask
          id="sign-in-link"
          maskUnits="userSpaceOnUse"
          x="240"
          y="270"
          width="70"
          height="15"
        >
          <path
            d={`M${LINK.from} ${LINK.y}H${LINK.to}`}
            pathLength={1}
            stroke="#fff"
            strokeWidth={8}
            className={styles.draw}
            style={at(SIGN_IN + 250, { "--for": "450ms" })}
          />
        </mask>
        <g mask="url(#sign-in-link)">
          <Part name="link" />
        </g>
        {/* Its path is longer than the line, so the light crosses it faster. */}
        <clipPath id="sign-in-light">
          <rect x={LINK.from} y="270" width={LINK.to - LINK.from} height="15" />
        </clipPath>
        <g clipPath="url(#sign-in-light)">
          <path
            d={`M196 ${LINK.y}H359`}
            pathLength={1}
            stroke="#F6E9FC"
            strokeWidth={1.953}
            strokeDasharray="0.09 3"
            className={styles.pulse}
            style={at(FIRST_LIGHT, { ...again, "--length": "0.09" })}
          />
        </g>
        <rect
          x={299.805}
          y={272.461}
          width={9.766}
          height={9.766}
          stroke="#DBABF2"
          strokeWidth={0.977}
          className={styles.ring}
          style={at(FIRST_CHECK - 50, again)}
        />
        <g className={styles.pop} style={at(SIGN_IN + 600)}>
          <Part name="entry" />
        </g>
        <Part name="frame" />
      </svg>
    </Stage>
  );
}
