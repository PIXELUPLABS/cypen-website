"use client";

import { Artwork } from "@/components/ui/artwork";
import { useEffect, useRef } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PlusIcon } from "@/components/ui/icons";
import { isMac, useIsMac } from "@/lib/use-is-mac";
import { createJumpGame } from "./jump-game";

const crosses = [
  "top-[99px] left-[57px] size-5",
  "top-[12px] left-[255px] size-5",
];

/** The first block is the picture in the design, the others wait off screen. */
const blocks = [
  "left-[41.25%] h-[100px] w-[14.8%]",
  ...Array<string>(8).fill("invisible"),
];

/** The picture is green. These turn it into the colour of the level. */
const tones =
  "[--tone:var(--color-green)] data-[tone=lilac]:[--tone:var(--color-lilac)] data-[tone=orange]:[--tone:var(--color-orange)] data-[tone=lilac]:[&>img]:filter-[hue-rotate(165deg)_brightness(1.5)] data-[tone=orange]:[&>img]:filter-[hue-rotate(-85deg)_brightness(1.6)]";

/** Option+C on a Mac, Control+C elsewhere, unless it is meant for typing or copying. */
function isStartShortcut(event: KeyboardEvent) {
  if (event.repeat || event.metaKey || event.shiftKey) return false;
  const { target } = event;
  if (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.matches("input, textarea, select"))
  )
    return false;
  // With Option held, the C key types another letter, so look at the key itself.
  if (isMac()) return event.altKey && !event.ctrlKey && event.code === "KeyC";
  if (!event.ctrlKey || event.altKey || event.key.toLowerCase() !== "c")
    return false;
  return !window.getSelection()?.toString();
}

/**
 * The strip above the footer links. A click, or the shortcut on the label,
 * starts a jump game: the label runs and blocks come towards it, faster and in
 * more ways the longer it lasts. Desktop only, like the label.
 */
export function FooterGame() {
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hasOptionKey = useIsMac();

  useEffect(() => {
    const root = rootRef.current;
    const button = buttonRef.current;
    if (!root || !button) return;

    const all = (part: string) =>
      Array.from(root.querySelectorAll<HTMLElement>(`[data-part=${part}]`));
    const [runner] = all("runner");
    const game = createJumpGame({
      root,
      stage: button,
      runner,
      ground: all("ground")[0],
      blocks: all("block"),
      crosses: all("cross"),
      score: all("score")[0],
      best: all("best")[0],
    });

    // The space bar belongs to the game from its start until the visitor
    // clicks somewhere else, presses Escape or scrolls away.
    let hasKeyboard = false;
    const isJumpKey = (event: KeyboardEvent) =>
      event.code === "Space" || event.code === "ArrowUp";

    const play = () => {
      hasKeyboard = true;
      if (game.getState() === "playing") return;
      game.press();
      // The top of a jump, or the ground, can be out of view.
      const { top, bottom } = button.getBoundingClientRect();
      const distance = Math.min(top, Math.max(0, bottom - window.innerHeight));
      if (distance !== 0) {
        const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollBy({
          top: distance,
          behavior: isCalm ? "instant" : "smooth",
        });
      }
    };
    // The shortcut only works while the visitor can see the label naming it.
    const isLabelInView = () => {
      const { top, bottom, height } = runner.getBoundingClientRect();
      return height > 0 && bottom > 0 && top < window.innerHeight;
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target !== button) hasKeyboard = false;
      else if (event.button === 0 && game.getState() === "playing")
        game.press();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        game.getState() !== "playing" &&
        isStartShortcut(event) &&
        isLabelInView()
      ) {
        event.preventDefault();
        play();
        return;
      }
      if (!hasKeyboard) return;
      if (event.key === "Escape") {
        hasKeyboard = false;
        game.reset();
      } else if (event.key === "Tab") {
        hasKeyboard = false;
      } else if (isJumpKey(event)) {
        event.preventDefault();
        if (!event.repeat) game.press();
      } else if (event.key === "ArrowDown" && game.getState() === "playing") {
        event.preventDefault();
        game.dive();
      }
    };
    // Some browsers click a focused button when the space bar is released.
    const onKeyUp = (event: KeyboardEvent) => {
      if (hasKeyboard && isJumpKey(event)) event.preventDefault();
    };
    const reset = () => {
      hasKeyboard = false;
      game.reset();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) reset();
    });

    observer.observe(button);
    button.addEventListener("click", play);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("resize", reset);
    return () => {
      game.reset();
      observer.disconnect();
      button.removeEventListener("click", play);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("resize", reset);
    };
  }, []);

  return (
    // Cut off at the dashed line on the right, and at the screen's left edge.
    <div
      ref={rootRef}
      data-state="idle"
      className="group/game absolute inset-x-0 top-0 hidden h-[358px] [clip-path:inset(0_36.6%_0_calc(50%-50vw))] lg:block"
    >
      <div aria-hidden="true">
        <div
          data-part="ground"
          className="absolute bottom-0 left-[calc(50%-50vw)] dash-x w-screen text-white/25"
        />
        {crosses.map((position) => (
          <span
            key={position}
            data-part="cross"
            className={`absolute text-rust ${position}`}
          >
            <PlusIcon className="size-full" />
          </span>
        ))}
        {blocks.map((position, index) => (
          <div
            key={index}
            data-part="block"
            className={`absolute bottom-0 overflow-clip after:absolute after:inset-0 after:border after:border-(--tone) after:opacity-0 group-data-[state=over]/game:after:opacity-100 group-data-[state=playing]/game:after:opacity-100 group-data-[state=over]/game:data-hit:after:border-red ${tones} ${position}`}
          >
            <Artwork
              src="/images/layout/footer-pattern-green"
              widths={[213, 426, 639]}
              width={213}
              height={100}
              className="absolute bottom-0 left-0 h-[100px] w-[213px] max-w-none"
            />
          </div>
        ))}
        <div
          data-part="runner"
          className="absolute top-[301px] left-[75px] group-data-[state=over]/game:animate-crash"
        >
          <Eyebrow className="group-data-[state=over]/game:[--eye:var(--color-red)] group-data-[state=playing]/game:group-data-[tone=lilac]/game:[--eye:var(--color-lilac-bright)] group-data-[state=playing]/game:group-data-[tone=orange]/game:[--eye:var(--color-orange)] group-data-[state=over]/game:[&_*]:text-red">
            {hasOptionKey ? "click ⌥+c" : "click ctrl+c"}
          </Eyebrow>
        </div>
        <div className="absolute inset-y-0 left-0 w-[63.4%] border-2 border-lilac opacity-0 group-data-[state=idle]/game:group-has-focus-visible/game:opacity-100" />
        {/* Sticks to the top of the screen when the strip starts above it. The background hides crosses passing behind. */}
        <div className="absolute inset-y-0 right-[calc(36.6%+24px)]">
          <p className="sticky top-0 -mr-2 flex gap-4 bg-ink px-2 pt-6 pb-2 type-label tracking-[0.13em] text-white/70 opacity-0 transition-opacity duration-300 ease-out group-data-[state=over]/game:opacity-100 group-data-[state=playing]/game:opacity-100">
            <span data-part="best" className="text-white/40" />
            <span data-part="score">00000</span>
          </p>
        </div>
      </div>
      <button
        ref={buttonRef}
        type="button"
        aria-label="Play the jump game. Press space to jump."
        aria-keyshortcuts={hasOptionKey ? "Alt+C" : "Control+C"}
        className="absolute inset-y-0 right-[36.6%] left-[calc(50%-50vw)] z-10 touch-manipulation outline-none"
      />
    </div>
  );
}
