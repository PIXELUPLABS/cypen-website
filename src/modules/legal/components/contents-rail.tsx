"use client";

import { useEffect, useRef } from "react";
import type { ContentsEntry } from "../legal.types";
import { useActiveSection } from "../use-active-section";
import { ContentsList } from "./contents-list";

/** The table of contents on desktop. It stays in view and marks the section. */
export function ContentsRail({
  entries,
}: {
  entries: readonly ContentsEntry[];
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const activeId = useActiveSection(entries);

  // On low screens the list scrolls by itself, so the marked entry shows.
  useEffect(() => {
    const scroller = scrollerRef.current;
    const link = scroller?.querySelector<HTMLElement>("[aria-current]");
    if (!scroller || !link) return;
    const room = scroller.clientHeight - link.offsetHeight;
    scroller.scrollTo({ top: link.offsetTop - room / 2, behavior: "smooth" });
  }, [activeId]);

  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-8 flex max-h-[calc(100svh-64px)] flex-col gap-5 max-lg:hidden"
    >
      <p className="flex h-[19px] w-fit shrink-0 items-center bg-white/10 pr-[calc(5px-0.13em)] pl-[5px] font-paper text-xs leading-none font-medium tracking-[0.13em] text-white/70 uppercase">
        Table of contents
      </p>
      <div
        ref={scrollerRef}
        className="relative min-h-0 [scrollbar-width:thin] [scrollbar-color:var(--color-line)_transparent] overflow-y-auto"
      >
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 dash-y text-white/25"
          />
          <ContentsList entries={entries} activeId={activeId} />
        </div>
      </div>
    </nav>
  );
}
