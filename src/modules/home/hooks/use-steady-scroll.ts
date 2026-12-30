import { useEffect, useRef } from "react";

/** As long as the accordion's own transition. */
const DURATION = 500;

/** Space kept between the opened item and the edges of the screen. */
const MARGIN = 24;

function easeInOut(progress: number) {
  return progress * progress * (3 - 2 * progress);
}

/**
 * For an accordion whose items open and close at the same time. An item closing
 * above the tapped one would pull it up the screen, so the page scrolls along:
 * the tapped title stays put, or glides up if its panel would not fit below it.
 */
export function useSteadyScroll() {
  const stop = useRef<() => void>(undefined);

  useEffect(() => () => stop.current?.(), []);

  /** Call this before the change. `openHeight` is the item's height once open. */
  return function steadyScroll(title: HTMLElement, openHeight: number) {
    stop.current?.();

    const start = title.getBoundingClientRect().top;
    const highest = window.innerHeight - openHeight - MARGIN;
    const end = Math.min(start, Math.max(MARGIN * 2, highest));
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const startTime = performance.now();
    const events = new AbortController();
    let frame = 0;

    stop.current = () => {
      cancelAnimationFrame(frame);
      events.abort();
    };

    const follow = (now: number) => {
      const progress = isReduced
        ? 1
        : Math.min(1, Math.max(0, now - startTime) / DURATION);
      const target = start + (end - start) * easeInOut(progress);
      window.scrollBy({
        top: title.getBoundingClientRect().top - target,
        behavior: "instant",
      });
      // A little longer than the transition, to catch its last frame.
      if (now - startTime < DURATION + 60)
        frame = requestAnimationFrame(follow);
      else events.abort();
    };
    frame = requestAnimationFrame(follow);

    // Scrolling by hand always wins.
    for (const type of ["touchstart", "wheel", "keydown"]) {
      window.addEventListener(type, stop.current, {
        signal: events.signal,
        passive: true,
      });
    }
  };
}
