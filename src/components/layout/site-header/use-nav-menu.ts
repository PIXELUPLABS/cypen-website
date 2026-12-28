"use client";

import { useEffect, useRef, useState } from "react";

const CLOSE_DELAY = 150;

/** Tracks which menu is open. Escape and clicks outside close it. */
export function useNavMenu() {
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [openLabel, setOpenLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!openLabel) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenLabel(null);
      navRef.current
        ?.querySelector<HTMLElement>('[aria-expanded="true"]')
        ?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpenLabel(null);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openLabel]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  function show(label: string | null) {
    clearTimeout(closeTimer.current);
    setOpenLabel(label);
  }

  return {
    navRef,
    openLabel,
    open: show,
    close: () => show(null),
    /** Waits a moment, so a mouse that slips off the menu can come back. */
    closeSoon: () => {
      clearTimeout(closeTimer.current);
      closeTimer.current = setTimeout(() => setOpenLabel(null), CLOSE_DELAY);
    },
  };
}
