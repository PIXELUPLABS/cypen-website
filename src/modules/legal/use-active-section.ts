import { useEffect, useState } from "react";
import type { ContentsEntry } from "./legal.types";

/** The section at the top of the screen, just under its edge. */
export function useActiveSection(entries: readonly ContentsEntry[]) {
  const [activeId, setActiveId] = useState(entries[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (changes) => {
        const current = changes.find((change) => change.isIntersecting);
        if (current) setActiveId(current.target.id);
      },
      { rootMargin: "-12% 0px -88% 0px" },
    );
    for (const { id } of entries) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [entries]);

  return activeId;
}
