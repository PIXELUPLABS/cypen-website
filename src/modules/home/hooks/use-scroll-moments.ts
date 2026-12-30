"use client";

import { type RefObject, useEffect, useState } from "react";

/**
 * Counts how many `moments` the visitor has scrolled past while `pinnedRef` is
 * stuck inside its taller parent. Scrolling back counts down again. Moments go
 * from 0, when it sticks, to 1, when it lets go; below 0 is on the way in.
 *
 * `scroll-margin-top` on the pinned element says where it first sticks. Its
 * `top` can then move while it is pinned without changing the count.
 *
 * It starts at 0 on the server. Anything hidden at 0 needs a `noscript:` style
 * to show without JavaScript.
 */
export function useScrollMoments(
  pinnedRef: RefObject<HTMLElement | null>,
  moments: readonly number[],
) {
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const pinned = pinnedRef.current;
    const track = pinned?.parentElement;
    if (!pinned || !track) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = track.offsetHeight - pinned.offsetHeight;
      if (distance <= 0) return;
      const pinOffset =
        parseFloat(getComputedStyle(pinned).scrollMarginTop) || 0;
      const travelled = pinOffset - track.getBoundingClientRect().top;
      const progress = travelled / distance;
      setReached(moments.filter((moment) => progress >= moment).length);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pinnedRef, moments]);

  return reached;
}
