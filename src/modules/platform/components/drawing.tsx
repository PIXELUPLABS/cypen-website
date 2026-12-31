import { type CSSProperties, type ReactNode, useId } from "react";
import { Stage } from "@/components/ui/stage";
import styles from "@/components/ui/stage.module.css";

/** When an element of a drawing starts to move, in milliseconds. */
export const at = (time: number, more?: Record<`--${string}`, string>) =>
  ({ "--at": time, ...more }) as CSSProperties;

type DrawingProps = {
  viewBox: string;
  alt: string;
  /** Holds the motion, for a drawing that is on the screen but hidden. */
  isPaused?: boolean;
  /** Of the box that gives the drawing its place and size. */
  className: string;
  svgClassName?: string;
  children: ReactNode;
};

/** An illustration that moves while it is on the screen. */
export function Drawing({
  viewBox,
  alt,
  isPaused,
  className,
  svgClassName = "size-full",
  children,
}: DrawingProps) {
  return (
    <Stage isPaused={isPaused} className={className}>
      <svg
        viewBox={viewBox}
        preserveAspectRatio="xMidYMin"
        fill="none"
        role="img"
        aria-label={alt}
        className={svgClassName}
      >
        {children}
      </svg>
    </Stage>
  );
}

type PartProps = { of: string; name: string };

/** One piece of a drawing, from its file in `public/images/platform`. */
export function Part({ of, name }: PartProps) {
  return <use href={`/images/platform/${of}-parts.svg#${name}`} />;
}

type DrawnProps = {
  /** The way along which `children`, a dashed line, comes into view. */
  route: string;
  time: number;
  duration: number;
  children: ReactNode;
};

/** Draws a line that can't be drawn by its own dashes, as they are its look. */
export function Drawn({ route, time, duration, children }: DrawnProps) {
  const maskId = useId();

  return (
    <>
      <mask
        id={maskId}
        maskUnits="userSpaceOnUse"
        x={0}
        y={-80}
        width={1000}
        height={760}
      >
        <path
          d={route}
          pathLength={1}
          stroke="#fff"
          strokeWidth={8}
          className={styles.draw}
          style={at(time, { "--for": `${duration}ms` })}
        />
      </mask>
      <g mask={`url(#${maskId})`}>{children}</g>
    </>
  );
}

type LightProps = {
  route: string;
  color: string;
  time: number;
  period: number;
  /** How much of the way it covers. */
  length?: number;
  width?: number;
};

/** A light that goes along a line every now and then. */
export function Light({
  route,
  color,
  time,
  period,
  length = 0.16,
  width = 1.5,
}: LightProps) {
  return (
    <path
      d={route}
      pathLength={1}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray={`${length} 3`}
      className={styles.pulse}
      style={at(time, { "--period": `${period}ms`, "--length": `${length}` })}
    />
  );
}
