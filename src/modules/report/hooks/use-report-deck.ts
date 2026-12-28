import { useState } from "react";

/**
 * The pages as a stack of sheets. Each move is one step along the stack, and
 * the target page is put on the sheet about to be shown. So a jump from page 2
 * to page 8 plays as a single slide, not six.
 */
export function useReportDeck(initial: number, count: number) {
  const [active, setActive] = useState(initial);
  const [step, setStep] = useState(0);
  const [placed, setPlaced] = useState<Record<number, number>>({ 0: initial });

  function show(page: number) {
    if (page === active || page < 0 || page >= count) return;
    const next = step + (page > active ? 1 : -1);
    setActive(page);
    setStep(next);
    setPlaced({ [step]: active, [next]: page });
  }

  /** Two sheets on each side: one in sight and one entering or leaving. */
  const sheets = [-2, -1, 0, 1, 2].map((offset) => ({
    key: step + offset,
    offset,
    page: placed[step + offset] ?? active + offset,
    isVisible:
      offset === 0 ||
      (offset === -1 && active > 0) ||
      (offset === 1 && active < count - 1),
  }));

  return { active, show, sheets };
}
