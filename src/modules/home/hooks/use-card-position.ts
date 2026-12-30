import { type RefObject, useEffect } from "react";

/**
 * Keeps `--card-top` and `--card-bottom` on `pinnedRef`: where the card inside
 * it starts and ends, in pixels from the top of the pinned element.
 */
export function useCardPosition(
  pinnedRef: RefObject<HTMLElement | null>,
  cardRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const pinned = pinnedRef.current;
    const card = cardRef.current;
    if (!pinned || !card) return;

    // The offsets leave out transforms, so a card on the move measures right.
    const observer = new ResizeObserver(() => {
      let top = 0;
      let element: HTMLElement | null = card;
      while (element && element !== pinned) {
        top += element.offsetTop;
        element = element.offsetParent as HTMLElement | null;
      }
      pinned.style.setProperty("--card-top", `${top}px`);
      pinned.style.setProperty("--card-bottom", `${top + card.offsetHeight}px`);
    });

    observer.observe(pinned);
    observer.observe(card);
    return () => observer.disconnect();
  }, [pinnedRef, cardRef]);
}
