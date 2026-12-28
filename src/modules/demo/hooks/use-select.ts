"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

type SelectOptions = {
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  isLocked: boolean;
};

/** Opening, choosing and keyboard control of a list like the native select. */
export function useSelect({
  options,
  value,
  onChange,
  isLocked,
}: SelectOptions) {
  const listRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(0);

  // The list can reach below the screen on short windows.
  useEffect(() => {
    if (isOpen) {
      listRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [isOpen]);

  function open(index = options.indexOf(value)) {
    if (isLocked) return;
    setActive(Math.max(index, 0));
    setIsOpen(true);
  }

  function choose(index: number) {
    onChange(options[index]);
    setIsOpen(false);
  }

  function onKeyDown(event: KeyboardEvent) {
    const { key } = event;
    const last = options.length - 1;
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    if (key === "Tab") {
      if (isOpen) choose(active);
      return;
    }
    if (key === "Escape") {
      setIsOpen(false);
      return;
    }

    const isConfirm = key === "Enter" || key === " ";
    const target = {
      ArrowDown: isOpen ? Math.min(active + 1, last) : undefined,
      ArrowUp: isOpen ? Math.max(active - 1, 0) : undefined,
      Home: 0,
      End: last,
    }[key];
    const isArrow = key === "ArrowDown" || key === "ArrowUp";

    if (isConfirm || isArrow || key === "Home" || key === "End") {
      event.preventDefault();
      if (isConfirm && isOpen) choose(active);
      else open(target);
      return;
    }

    if (key.length === 1) {
      // Typing a letter goes to the next country starting with it.
      const start = isOpen ? active + 1 : 0;
      const order = options.map((_, i) => (start + i) % options.length);
      const match = order.find((i) =>
        options[i].toLowerCase().startsWith(key.toLowerCase()),
      );
      if (match !== undefined) open(match);
    }
  }

  function onClick(event: MouseEvent<HTMLElement>) {
    // Safari does not focus a button when it is clicked.
    event.currentTarget.focus();
    if (isOpen) setIsOpen(false);
    else open();
  }

  return {
    listRef,
    isOpen: isOpen && !isLocked,
    active,
    setActive,
    choose,
    onKeyDown,
    onClick,
    close: () => setIsOpen(false),
  };
}
