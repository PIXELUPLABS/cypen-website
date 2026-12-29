"use client";

import { useEffect, useRef, useState } from "react";

const CLOSE_DELAY = 150;

/** How far a menu starts to the left of its header item, in pixels. */
const MENU_OUTDENT = 3.5;

type MenuState = {
  openLabel: string | null;
  /** The menu on show. Stays after closing, so it can fade out. */
  shownLabel: string | null;
  /** Going straight from one open menu to another. */
  isSwitching: boolean;
  /** Where the menu starts, in pixels from the left of the nav. */
  x: number;
};

function getMenuX(item: Element) {
  const nav = item.closest("nav");
  if (!nav) return 0;
  // On a whole pixel, or its thin lines would blur.
  const left = Math.round(item.getBoundingClientRect().x - MENU_OUTDENT);
  return left - nav.getBoundingClientRect().x;
}

/** Tracks which menu is open. Escape and clicks outside close it. */
export function useNavMenu() {
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [{ openLabel, shownLabel, isSwitching, x }, setMenu] =
    useState<MenuState>({
      openLabel: null,
      shownLabel: null,
      isSwitching: false,
      x: 0,
    });

  function open(label: string, item: Element) {
    clearTimeout(closeTimer.current);
    const x = getMenuX(item);
    setMenu((menu) => {
      if (label === menu.openLabel) return menu;
      const isSwitching = menu.openLabel !== null;
      return { openLabel: label, shownLabel: label, isSwitching, x };
    });
  }

  function close() {
    clearTimeout(closeTimer.current);
    setMenu((menu) => ({ ...menu, openLabel: null, isSwitching: false }));
  }

  // The items move closer together on narrower screens.
  useEffect(() => {
    const nav = navRef.current;
    if (!openLabel || !nav) return;

    const observer = new ResizeObserver(() => {
      const item = nav.querySelector('[aria-expanded="true"]')?.closest("li");
      if (item) setMenu((menu) => ({ ...menu, x: getMenuX(item) }));
    });
    observer.observe(nav);
    return () => observer.disconnect();
  }, [openLabel]);

  useEffect(() => {
    if (!openLabel) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      close();
      navRef.current
        ?.querySelector<HTMLElement>('[aria-expanded="true"]')
        ?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) close();
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openLabel]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return {
    navRef,
    openLabel,
    shownLabel,
    isSwitching,
    x,
    open,
    close,
    /** Waits a moment, so a mouse that slips off the menu can come back. */
    closeSoon: () => {
      clearTimeout(closeTimer.current);
      closeTimer.current = setTimeout(close, CLOSE_DELAY);
    },
  };
}
