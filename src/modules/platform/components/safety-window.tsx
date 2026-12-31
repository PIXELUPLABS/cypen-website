import type { ReactNode } from "react";
import styles from "@/components/ui/stage.module.css";
import { at, Drawing, Part } from "./drawing";

type WindowArtProps = {
  of: "safety-trace" | "safety-review";
  alt: string;
  children: ReactNode;
};

/** A window with rows, one of which stands out. */
function WindowArt({ of, alt, children }: WindowArtProps) {
  return (
    <Drawing
      viewBox="0 0 316 218.67"
      alt={alt}
      className="w-[316px] max-md:-mr-0.5 max-md:w-[calc(100%+2px)] max-md:shrink-0"
      svgClassName="block h-auto w-full"
    >
      <Part of={of} name="window" />
      <image
        href="/images/platform/safety-strip.webp"
        y={17.28}
        width={4}
        height={201}
      />
      <Part of={of} name="title" />
      {children}
      <Part of={of} name="frame" />
    </Drawing>
  );
}

type AlertProps = {
  of: WindowArtProps["of"];
  time: number;
};

/** The orange row, with a light over it every now and then. */
function Alert({ of, time }: AlertProps) {
  return (
    <>
      <g className={styles.appear} style={at(time)}>
        <image
          href="/images/platform/safety-alert.webp"
          x={3}
          y={131.5}
          width={310}
          height={50}
        />
        <Part of={of} name="alert" />
      </g>
      <g className={styles.pop} style={at(time + 260)}>
        <Part of={of} name="sign" />
      </g>
      <rect
        x={15.7}
        y={144.1}
        width={284.5}
        height={24.8}
        fill="#fff"
        fillOpacity={0.35}
        className={styles.sheen}
        style={at(time + 2600, { "--period": "7000ms" })}
      />
    </>
  );
}

/** A request, to which the header of Cypen is added. */
export function TraceArt({ alt }: { alt: string }) {
  return (
    <WindowArt of="safety-trace" alt={alt}>
      {["row-1", "row-2", "row-4"].map((name, index) => (
        <g key={name} className={styles.appear} style={at(index * 160)}>
          <Part of="safety-trace" name={name} />
        </g>
      ))}
      <Alert of="safety-trace" time={950} />
    </WindowArt>
  );
}

/** When each action is reviewed. The third one is blocked. */
const REVIEWS = [400, 800, 1200, 1850];

/** Actions that are reviewed one after the other. */
export function ReviewArt({ alt }: { alt: string }) {
  return (
    <WindowArt of="safety-review" alt={alt}>
      {[1, 2, 4].map((row) => (
        <g key={row}>
          <Part of="safety-review" name={`row-${row}`} />
          <g className={styles.pop} style={at(REVIEWS[row - 1])}>
            <Part of="safety-review" name={`tick-${row}`} />
          </g>
        </g>
      ))}
      {/* It looks like the others until its review. */}
      <g className={styles["stand-in"]} style={at(REVIEWS[2])}>
        <Part of="safety-review" name="row-3" />
      </g>
      <Alert of="safety-review" time={REVIEWS[2]} />
    </WindowArt>
  );
}
