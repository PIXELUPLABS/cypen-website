"use client";

import { useEffect, useRef } from "react";

/** Full-screen menu built on `<dialog>`: focus is trapped and Escape closes it. */
export function useMenuDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function close() {
    dialogRef.current?.close();
  }

  function open() {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const unlockScroll = () => {
      document.documentElement.style.overflow = "";
    };
    const closeOnDesktop = () => {
      if (desktop.matches) dialog?.close();
    };

    dialog?.addEventListener("close", unlockScroll);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      dialog?.removeEventListener("close", unlockScroll);
      desktop.removeEventListener("change", closeOnDesktop);
      unlockScroll();
    };
  }, []);

  return { dialogRef, open, close };
}
