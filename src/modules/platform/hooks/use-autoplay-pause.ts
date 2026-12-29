import { type RefObject, useEffect, useState } from "react";

/**
 * Whether something that plays by itself should wait: while it is off screen,
 * or while the pointer or keyboard focus is inside it.
 */
export function useAutoplayPause(ref: RefObject<HTMLElement | null>) {
  const [isOnScreen, setIsOnScreen] = useState(false);
  const [isInUse, setIsInUse] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let isHovered = element.matches(":hover");
    // Only focus from the keyboard counts, as a click leaves focus behind.
    let hasFocus = element.querySelector(":focus-visible") !== null;
    const update = () => setIsInUse(isHovered || hasFocus);

    const observer = new IntersectionObserver(
      ([entry]) => setIsOnScreen(entry.isIntersecting),
      { threshold: 0.4 },
    );
    observer.observe(element);

    const events = new AbortController();
    const { signal } = events;
    const onHover = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      isHovered = event.type === "pointerenter";
      update();
    };
    element.addEventListener("pointerenter", onHover, { signal });
    element.addEventListener("pointerleave", onHover, { signal });
    element.addEventListener(
      "focusin",
      (event) => {
        hasFocus = (event.target as HTMLElement).matches(":focus-visible");
        update();
      },
      { signal },
    );
    element.addEventListener(
      "focusout",
      () => {
        hasFocus = false;
        update();
      },
      { signal },
    );

    return () => {
      observer.disconnect();
      events.abort();
    };
  }, [ref]);

  return !isOnScreen || isInUse;
}
