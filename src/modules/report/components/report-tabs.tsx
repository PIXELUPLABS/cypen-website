"use client";

import { type KeyboardEvent, useEffect, useRef } from "react";
import { reportSections } from "../report.content";
import { TabTile } from "./tab-tile";

export const tabId = (index: number) => `report-tab-${index + 1}`;

type ReportTabsProps = {
  active: number;
  panelId: string;
  onSelect: (index: number) => void;
};

/** A row that scrolls sideways when it does not fit. */
export function ReportTabs({ active, panelId, onSelect }: ReportTabsProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const shown = useRef(active);

  // Keep the selected tab in sight. Only the row moves, never the page.
  useEffect(() => {
    if (shown.current === active) return;
    shown.current = active;
    const row = rowRef.current;
    const tab = row?.children[active] as HTMLElement | undefined;
    if (!row || !tab) return;
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    row.scrollTo({
      left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
      behavior: isReduced ? "instant" : "smooth",
    });
  }, [active]);

  function onKeyDown(event: KeyboardEvent) {
    const last = reportSections.length - 1;
    const target = {
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowRight: active === last ? 0 : active + 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    onSelect(target);
    document.getElementById(tabId(target))?.focus({ preventScroll: true });
  }

  return (
    <div className="relative mt-8 -mr-6 -ml-6 lg:mt-[68px] lg:mr-0 lg:ml-0">
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 left-0 h-px bg-white/10 lg:right-[calc(50%-50vw)] lg:left-8"
      />
      <div
        ref={rowRef}
        role="tablist"
        aria-label="Sections of the sample report"
        onKeyDown={onKeyDown}
        className="relative flex [scrollbar-width:none] gap-1 overflow-x-auto px-4 md:max-lg:px-8 lg:gap-2 lg:px-0"
      >
        {reportSections.map(({ title }, index) => {
          const isSelected = index === active;

          return (
            <button
              key={title}
              id={tabId(index)}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onSelect(index)}
              className="group relative isolate h-46 w-[145px] shrink-0 text-left focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-lilac/60"
            >
              <span
                className={`absolute inset-0 -z-10 border-t-2 border-lilac bg-linear-to-b from-violet/12 to-transparent transition-opacity duration-400 ease-out max-lg:bg-[linear-gradient(rgb(131_32_197/0.12),rgb(2_2_2/0.12)_123%)] ${isSelected ? "" : "opacity-0"}`}
              />
              <TabTile index={index} isSelected={isSelected} />
              <span
                className={`absolute top-28 left-2.5 font-paper text-xs leading-[14px] transition-colors duration-400 ${isSelected ? "text-lilac" : "text-[#6e6e6a] lg:text-[#8a8a85]"}`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className={`absolute top-33 left-2.5 text-sm leading-[18px] tracking-[-0.02em] whitespace-nowrap transition-colors duration-400 ${isSelected ? "text-white" : "text-[#8a8a85] group-hover:text-white/80"}`}
              >
                {title}
              </span>
            </button>
          );
        })}
      </div>
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 left-0 h-px bg-white/10 lg:right-[calc(50%-50vw)] lg:-bottom-10 lg:left-8"
      />
    </div>
  );
}
