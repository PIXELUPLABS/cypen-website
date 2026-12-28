"use client";

import { useEffect, useRef, useState } from "react";

const DESKTOP = "(min-width: 64rem)";

/**
 * Turns scrolling through a tall track into a step number. On desktop the
 * track pins its content; on smaller screens nothing is pinned and steps only
 * change when `goTo` is called.
 */
export function useScrollSteps(count: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  /** The step `goTo` is scrolling to. The ones it passes are not shown. */
  const targetRef = useRef<number | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const pinned = pinnedRef.current;
    if (!track || !pinned) return;

    const desktop = window.matchMedia(DESKTOP);
    let frame = 0;

    function update() {
      frame = 0;
      if (!track || !pinned || !desktop.matches) return;
      const distance = track.offsetHeight - pinned.offsetHeight;
      if (distance <= 0) return;
      const travelled =
        pinned.getBoundingClientRect().top - track.getBoundingClientRect().top;
      const step = Math.min(
        count - 1,
        Math.max(0, Math.floor((travelled / distance) * count)),
      );
      if (targetRef.current !== null && targetRef.current !== step) return;
      targetRef.current = null;
      setActive(step);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    // The user took over, so follow the scroll position again.
    function release() {
      targetRef.current = null;
    }

    const takeOvers = ["wheel", "touchstart", "pointerdown", "keydown"];

    schedule();
    for (const type of takeOvers) {
      window.addEventListener(type, release, { passive: true });
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      for (const type of takeOvers) window.removeEventListener(type, release);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [count]);

  function goTo(step: number) {
    const track = trackRef.current;
    const pinned = pinnedRef.current;

    setActive(step);
    if (!track || !pinned || !window.matchMedia(DESKTOP).matches) return;

    targetRef.current = step;
    // Scroll to the middle of the step's share of the track.
    const distance = track.offsetHeight - pinned.offsetHeight;
    const pinOffset = parseFloat(getComputedStyle(pinned).top) || 0;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: trackTop - pinOffset + ((step + 0.5) / count) * distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return { trackRef, pinnedRef, active, goTo };
}
