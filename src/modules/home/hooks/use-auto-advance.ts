import { useEffect, useEffectEvent, type RefObject } from "react";

type AutoAdvanceOptions = {
  /** Time each item stays, in milliseconds. */
  interval: number;
  /** The item shown now. The time starts over whenever it changes. */
  current: number;
  onAdvance: () => void;
  /** Also runs below `lg`. Only for changes that keep the page's height. */
  runsOnPhones?: boolean;
};

/**
 * Moves on by itself while the element is on screen. Waits while the pointer
 * or keyboard focus is inside, so nothing changes as someone reads or clicks.
 * Off for visitors who prefer reduced motion and, unless `runsOnPhones`, below
 * `lg`, where a change could push the page around.
 */
export function useAutoAdvance(
  ref: RefObject<HTMLElement | null>,
  { interval, current, onAdvance, runsOnPhones = false }: AutoAdvanceOptions,
) {
  const advance = useEffectEvent(onAdvance);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const allowed = window.matchMedia(
      `${runsOnPhones ? "" : "(min-width: 64rem) and "}(prefers-reduced-motion: no-preference)`,
    );
    let timer: ReturnType<typeof setTimeout> | undefined;
    let isOnScreen = false;
    let isHovered = element.matches(":hover");
    // Only focus from the keyboard counts, as a click leaves focus behind.
    let hasFocus = element.querySelector(":focus-visible") !== null;

    const update = () => {
      clearTimeout(timer);
      const isWaiting = !isOnScreen || isHovered || hasFocus || document.hidden;
      if (allowed.matches && !isWaiting) timer = setTimeout(advance, interval);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isOnScreen = entry.isIntersecting;
        update();
      },
      { threshold: 0.5 },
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
    document.addEventListener("visibilitychange", update, { signal });
    allowed.addEventListener("change", update, { signal });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      events.abort();
    };
  }, [ref, interval, current, runsOnPhones]);
}
