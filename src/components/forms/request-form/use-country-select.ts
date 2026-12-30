"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import { findCountries, matchCountry } from "@/lib/countries";

/** About how long a phone takes to show its keyboard. */
const KEYBOARD_DELAY = 300;

const isTouch = () => matchMedia("(pointer: coarse)").matches;

type CountrySelectOptions = {
  value: string;
  onChange: (value: string) => void;
  isLocked: boolean;
};

/** Opening, searching and choosing in the list of countries. */
export function useCountrySelect({
  value,
  onChange,
  isLocked,
}: CountrySelectOptions) {
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  /** What is being typed. Without it the box shows the chosen country. */
  const [query, setQuery] = useState<string>();
  /** The highlighted country, or -1. */
  const [active, setActive] = useState(-1);
  const options = findCountries(query ?? "");

  // Brings the list on the screen, with the chosen country in view.
  useEffect(() => {
    const list = listRef.current;
    if (!isOpen || !list) return;
    list
      .querySelector<HTMLElement>("[aria-selected=true]")
      ?.scrollIntoView({ block: "nearest" });
    if (!isTouch()) {
      list.scrollIntoView({ block: "nearest", behavior: "smooth" });
      return;
    }
    // The keyboard covers half of a phone, so the box moves to the top there,
    // after the browser's own scrolling to it.
    const timer = setTimeout(
      () =>
        inputRef.current?.scrollIntoView({
          block: "start",
          behavior: "smooth",
        }),
      KEYBOARD_DELAY,
    );
    return () => clearTimeout(timer);
  }, [isOpen]);

  /** Keeps the highlighted country in view, without moving the page. */
  function highlight(index: number) {
    setActive(index);
    requestAnimationFrame(() => {
      const list = listRef.current;
      const option = list?.children[index];
      if (!list || !(option instanceof HTMLElement)) return;
      const top = option.offsetTop;
      const bottom = top + option.offsetHeight;
      if (top < list.scrollTop) list.scrollTop = top;
      else if (bottom > list.scrollTop + list.clientHeight)
        list.scrollTop = bottom - list.clientHeight;
    });
  }

  function open() {
    if (isLocked || isOpen) return;
    setIsOpen(true);
    setActive(options.indexOf(value));
    inputRef.current?.select();
  }

  function close() {
    setIsOpen(false);
    setQuery(undefined);
  }

  function choose(index: number) {
    onChange(options[index]);
    close();
    // Puts the phone's keyboard away.
    if (isTouch()) inputRef.current?.blur();
  }

  function onType(event: ChangeEvent<HTMLInputElement>) {
    const text = event.target.value;
    setQuery(text);
    setIsOpen(true);
    onChange(matchCountry(text));
    highlight(text.trim() ? 0 : -1);
    if (listRef.current) listRef.current.scrollTop = 0;
  }

  function onKeyDown(event: KeyboardEvent) {
    const { key } = event;
    const last = options.length - 1;

    if (key === "Tab") {
      if (isOpen && options[active]) choose(active);
    } else if (key === "Escape") {
      close();
    } else if (key === "Enter") {
      event.preventDefault();
      if (!isOpen) open();
      else if (options[active]) choose(active);
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) open();
      else if (key === "ArrowDown") highlight(Math.min(active + 1, last));
      else highlight(Math.max(active - 1, 0));
    }
  }

  return {
    inputRef,
    listRef,
    options,
    text: query ?? value,
    isOpen: isOpen && !isLocked,
    active,
    setActive,
    open,
    close,
    choose,
    onType,
    onKeyDown,
  };
}
