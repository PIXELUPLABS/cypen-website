"use client";

import { type RefObject, useEffect, useState } from "react";

/** Long enough for the element to fade out before it goes back to the start. */
const RESET_DELAY = 700;

/**
 * Plays a list of moments by itself while `isPlaying`, from when `ref` is in
 * view, and returns the number of moments reached. `moments` are in
 * milliseconds from the start. Once `isPlaying` ends it goes back to 0, so the
 * next time it plays from the start.
 */
export function useTimeline(
  ref: RefObject<HTMLElement | null>,
  moments: readonly number[],
  isPlaying: boolean,
) {
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!isPlaying) {
      const reset = window.setTimeout(() => setReached(0), RESET_DELAY);
      return () => window.clearTimeout(reset);
    }

    let timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timers = moments.map((moment, index) =>
          window.setTimeout(() => setReached(index + 1), moment),
        );
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [ref, moments, isPlaying]);

  return reached;
}
