"use client";

import { useEffect, useRef } from "react";

const DURATION = 900;
const format = (value: number) => Math.round(value).toLocaleString("en-US");

/** Runs up to `value` whenever it changes. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);

  useEffect(() => {
    const element = ref.current;
    const from = shown.current;
    if (!element || from === value) return;

    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const start = performance.now();
    let frame = 0;

    const draw = (now: number) => {
      const time = isReduced ? 1 : Math.min(1, (now - start) / DURATION);
      const progress = 1 - (1 - Math.max(0, time)) ** 3;
      shown.current = from + (value - from) * progress;
      element.textContent = format(shown.current);
      if (time < 1) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  // React sets the first value only; after that the effect owns the text.
  return <span ref={ref} dangerouslySetInnerHTML={{ __html: format(value) }} />;
}
