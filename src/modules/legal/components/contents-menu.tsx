"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { ToggleIcon } from "@/components/ui/toggle-icon";
import type { ContentsEntry } from "../legal.types";
import { ContentsList } from "./contents-list";

const PANEL_ID = "contents-menu";

type MenuState = "closed" | "open" | "closed-at-once";

/** The table of contents on phones and tablets: a row that folds open. */
export function ContentsMenu({
  entries,
}: {
  entries: readonly ContentsEntry[];
}) {
  const [state, setState] = useState<MenuState>("closed");
  const isOpen = state === "open";

  // Folding slowly would move the section while the page travels to it.
  const closeAtOnce = () => flushSync(() => setState("closed-at-once"));

  return (
    <nav
      aria-label="Table of contents"
      className="border-y border-white/10 [overflow-anchor:none] lg:hidden"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={PANEL_ID}
        onClick={() => setState(isOpen ? "closed" : "open")}
        className="flex w-full items-center justify-between gap-4 py-4 text-left type-title text-base leading-6"
      >
        Table of contents
        <ToggleIcon isOpen={isOpen} />
      </button>
      <div
        id={PANEL_ID}
        className={`grid ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"} ${
          state === "closed-at-once"
            ? ""
            : "transition-[grid-template-rows] duration-450 ease-glide"
        }`}
      >
        <div
          className={`min-h-0 overflow-hidden transition-[opacity,visibility] motion-reduce:delay-0 ${
            isOpen
              ? "delay-120 duration-300"
              : "invisible opacity-0 duration-200"
          }`}
        >
          <div className="pb-3">
            <ContentsList entries={entries} onSelect={closeAtOnce} />
          </div>
        </div>
      </div>
    </nav>
  );
}
