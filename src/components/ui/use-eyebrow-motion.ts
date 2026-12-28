import { useEffect, type RefObject } from "react";

const CRAWL_TIME = 1500;
/** The text starts to decode just before the label arrives. */
const DECODE_AT = 1350;
const DECODE_STEP = 40;
/** Each letter settles this many steps after the one before it. */
const STEPS_PER_LETTER = 3;
const GLYPHS = "#%&$@*+=<>/[]{}01";

const pickGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
const seconds = (min: number, max: number) =>
  `${(min + Math.random() * (max - min)).toFixed(2)}s`;

/** Shows random characters that settle into the text from left to right. */
function decode(node: Text) {
  const text = node.data;
  let step = 0;
  const finish = () => {
    clearInterval(timer);
    node.data = text;
  };
  const timer = setInterval(() => {
    step += 1;
    const settled = Math.floor(step / STEPS_PER_LETTER);
    if (settled >= text.length) return finish();
    node.data = Array.from(text, (letter, index) =>
      index < settled || letter === " " ? letter : pickGlyph(),
    ).join("");
  }, DECODE_STEP);
  return finish;
}

/** Walks an eyebrow in the first time it is scrolled to, then lets it idle. */
export function useEyebrowMotion(
  rootRef: RefObject<HTMLElement | null>,
  labelRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const root = rootRef.current;
    const text = labelRef.current?.firstChild;
    if (!root || !(text instanceof Text)) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Random, so the labels on a page don't blink together.
    root.style.setProperty("--blink", seconds(2.8, 5.2));
    root.style.setProperty("--eye-delay", seconds(-4, 0));
    root.style.setProperty("--look", seconds(5.5, 10));

    const timers: ReturnType<typeof setTimeout>[] = [];
    let stopDecoding = () => {};
    const enter = () => {
      root.dataset.phase = "entering";
      timers.push(
        setTimeout(() => (stopDecoding = decode(text)), DECODE_AT),
        setTimeout(() => (root.dataset.phase = "idle"), CRAWL_TIME),
      );
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        root.toggleAttribute("data-offscreen", !entry.isIntersecting);
        if (root.dataset.phase !== "waiting") return;
        if (entry.isIntersecting) enter();
        // Already scrolled past, so there is no entrance to show.
        else if (entry.boundingClientRect.bottom < 0)
          root.dataset.phase = "idle";
      },
      { threshold: 0.6, rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      stopDecoding();
      root.dataset.phase = "waiting";
    };
  }, [rootRef, labelRef]);
}
