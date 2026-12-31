"use client";

import { type ReactNode, useRef } from "react";
import { useInView } from "@/lib/use-in-view";
import styles from "./stage.module.css";

type StageProps = {
  /** Holds the motion even when the drawing is on the screen. */
  isPaused?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * Plays the motion in `stage.module.css` while a drawing is on the screen, and
 * pauses it when it is not.
 */
export function Stage({
  isPaused = false,
  className = "",
  children,
}: StageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref);

  return (
    <div
      ref={ref}
      data-playing={(isInView && !isPaused) || undefined}
      className={`${styles.stage} ${className}`}
    >
      {children}
    </div>
  );
}
