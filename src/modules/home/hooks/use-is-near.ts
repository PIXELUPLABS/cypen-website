"use client";

import { type RefObject, useEffect, useState } from "react";

/** True once `ref` has come within `distance` pixels of the screen. */
export function useIsNear(
  ref: RefObject<HTMLElement | null>,
  distance: number,
) {
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setIsNear(true);
      },
      { rootMargin: `${distance}px 0px` },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, distance]);

  return isNear;
}
