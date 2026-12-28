import { type RefObject, useEffect } from "react";

/** Matches the media query in `founder-card.module.css`. */
const PINNED = "(min-width: 64rem) and (prefers-reduced-motion: no-preference)";

/** Lines above this part of the window are sharp. */
const CLEAR_LINE = 0.52;

/**
 * Moves the story up as the visitor scrolls through the track, until its last
 * line is clear, and lights each highlight when its line is reached. Below
 * `lg` nothing moves and highlights light as they come on screen.
 */
export function useStoryScroll(
  trackRef: RefObject<HTMLElement | null>,
  windowRef: RefObject<HTMLElement | null>,
  storyRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const track = trackRef.current;
    const pinned = track?.firstElementChild;
    const frameElement = windowRef.current;
    const story = storyRef.current;
    if (!track || !pinned || !frameElement || !story) return;

    const query = window.matchMedia(PINNED);
    const marks = story.querySelectorAll<HTMLElement>("[data-mark]");
    let frame = 0;

    function update() {
      frame = 0;
      if (!track || !pinned || !frameElement || !story) return;

      let clearLine = window.innerHeight * 0.85;
      if (query.matches) {
        const windowBox = frameElement.getBoundingClientRect();
        const clearHeight = windowBox.height * CLEAR_LINE;
        const distance = track.offsetHeight - pinned.clientHeight;
        const scrolled =
          pinned.getBoundingClientRect().top -
          track.getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, scrolled / distance));
        const travel = Math.max(0, story.offsetHeight - clearHeight);

        story.style.transform = `translate3d(0, ${-progress * travel}px, 0)`;
        clearLine = Math.min(clearLine, windowBox.top + clearHeight);
      } else {
        story.style.transform = "";
      }

      for (const mark of marks) {
        mark.toggleAttribute(
          "data-lit",
          mark.getBoundingClientRect().top < clearLine,
        );
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    schedule();
    const events = new AbortController();
    const options = { passive: true, signal: events.signal };
    window.addEventListener("scroll", schedule, options);
    window.addEventListener("resize", schedule, options);
    query.addEventListener("change", schedule, options);

    return () => {
      cancelAnimationFrame(frame);
      events.abort();
    };
  }, [trackRef, windowRef, storyRef]);
}
