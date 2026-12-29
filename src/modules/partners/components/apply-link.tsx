"use client";

import type { MouseEvent } from "react";
import { ButtonLink } from "@/components/ui/button";
import { APPLY_ID } from "../partners.content";

/** Glides down to the form, and moves the keyboard focus there. */
export function ApplyLink({ children }: { children: string }) {
  function onClick(event: MouseEvent) {
    const section = document.getElementById(APPLY_ID);
    const isNewTab = event.metaKey || event.ctrlKey || event.shiftKey;
    if (!section || isNewTab) return;

    event.preventDefault();
    const isStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: isStill ? "instant" : "smooth" });
  }

  return (
    <ButtonLink href={`#${APPLY_ID}`} onClick={onClick}>
      {children}
    </ButtonLink>
  );
}
