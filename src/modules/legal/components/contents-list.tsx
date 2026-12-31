import type { MouseEvent } from "react";
import type { ContentsEntry } from "../legal.types";

type ContentsListProps = {
  entries: readonly ContentsEntry[];
  activeId?: string;
  /** Runs before the page moves to the section. */
  onSelect?: () => void;
};

/** Glides to a section, and moves the keyboard there with it. */
function goToSection(id: string) {
  const section = document.getElementById(id);
  if (!section) return;
  const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  history.pushState(null, "", `#${id}`);
  section.scrollIntoView({ behavior: isCalm ? "instant" : "smooth" });
  section.focus({ preventScroll: true });
}

export function ContentsList({
  entries,
  activeId,
  onSelect,
}: ContentsListProps) {
  const handleClick = (event: MouseEvent, id: string) => {
    // Leaves "open in a new tab" and the like to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    onSelect?.();
    goToSection(id);
  };

  return (
    <ol className="flex flex-col text-sm leading-5 tracking-[-0.02em]">
      {entries.map(({ id, title }) => {
        const isActive = id === activeId;
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={isActive ? "location" : undefined}
              onClick={(event) => handleClick(event, id)}
              className={`relative block py-3 transition-colors duration-200 ease-out before:absolute before:inset-y-[3px] before:left-0 before:w-px before:bg-lilac-bright before:transition-opacity before:duration-200 hover:text-white max-lg:before:hidden lg:py-[5px] lg:pl-4 ${
                isActive
                  ? "text-white"
                  : "text-white/60 before:opacity-0 lg:text-white/50"
              }`}
            >
              {title}
            </a>
          </li>
        );
      })}
    </ol>
  );
}
