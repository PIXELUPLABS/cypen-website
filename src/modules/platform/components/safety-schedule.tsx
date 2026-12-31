import styles from "@/components/ui/stage.module.css";
import { at, Drawing, Part } from "./drawing";

const DAY = { width: 49.2, height: 33.6 };
const STAGGER = 90;
const PERIOD = 9000;

/** The days with testing: Monday to Friday, two weeks long. */
const testDays = Array.from({ length: 10 }, (_, index) => ({
  x: (index % 5) * DAY.width,
  y: Math.floor(index / 5) * DAY.height,
}));

/** A calendar that fills with the days of testing. */
export function ScheduleArt({ alt }: { alt: string }) {
  return (
    <Drawing
      viewBox="0 0 339.67 221.67"
      alt={alt}
      className="w-[339.7px] max-md:-mr-0.5 max-md:w-[calc(100%+2px)] max-md:shrink-0 lg:-translate-y-[43px]"
      svgClassName="block h-auto w-full"
    >
      <Part of="safety-schedule" name="days" />
      <Part of="safety-schedule" name="free" />
      {testDays.map(({ x, y }, index) => (
        <g key={index} transform={`translate(${x} ${y})`}>
          <g className={styles["stand-in"]} style={at(index * STAGGER + 500)}>
            {/* The free day in the file is in the third week. */}
            <g transform={`translate(0 ${-2 * DAY.height})`}>
              <Part of="safety-schedule" name="cell" />
            </g>
          </g>
          <g className={styles.appear} style={at(index * STAGGER)}>
            <image
              href="/images/platform/safety-cell.webp"
              x={0.6}
              y={26.4}
              width={43.2}
              height={26.4}
            />
          </g>
          <rect
            x={0.6}
            y={26.4}
            width={43.2}
            height={26.4}
            fill="#fff"
            fillOpacity={0.3}
            className={styles.sheen}
            style={at(3000 + index * 130, { "--period": `${PERIOD}ms` })}
          />
        </g>
      ))}
    </Drawing>
  );
}
