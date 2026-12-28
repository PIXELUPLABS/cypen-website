"use client";

import { type RefObject, useEffect, useState } from "react";

type TimelineOptions = {
  /** Waits until this is true. */
  isEnabled?: boolean;
  /** With reduced motion, keeps the timing instead of going to the end. */
  keepsPaceWhenReduced?: boolean;
};

/**
 * Plays a list of moments once per page load, when `ref` is in view, and
 * returns the number of moments reached. `moments` are in milliseconds from the
 * start. With reduced motion it goes straight to the end.
 *
 * It starts at 0 on the server too, so a reload never flashes the finished
 * state. Anything hidden at 0 needs a `noscript:` style to show without
 * JavaScript.
 */
export function useTimeline(
  ref: RefObject<HTMLElement | null>,
  moments: readonly number[],
  { isEnabled = true, keepsPaceWhenReduced = false }: TimelineOptions = {},
) {
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element || !isEnabled) return;

    const isSkipped =
      !keepsPaceWhenReduced &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timers: number[] = [];

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (isSkipped) setReached(moments.length);
        else if (!entry.isIntersecting) return;
        else {
          timers = moments.map((moment, index) =>
            window.setTimeout(() => setReached(index + 1), moment),
          );
        }
        observer.disconnect();
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [ref, moments, isEnabled, keepsPaceWhenReduced]);

  return reached;
}
