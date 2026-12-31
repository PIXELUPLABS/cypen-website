import { topics } from "../blog.content";
import type { Topic } from "../blog.types";

type TopicFiltersProps = {
  /** `null` shows every topic. */
  selected: Topic | null;
  onSelect: (topic: Topic | null) => void;
  count: number;
};

export function TopicFilters({ selected, onSelect, count }: TopicFiltersProps) {
  return (
    <div className="flex items-end justify-between gap-6 max-lg:border-b max-lg:border-white/10 max-lg:pb-4">
      {/* Phones swipe the row, which runs to the edge of the screen. */}
      <div
        role="group"
        aria-label="Filter by topic"
        className="flex [scrollbar-width:none] gap-2 max-lg:-mx-6 max-lg:overflow-x-auto max-lg:px-6 md:max-lg:-mx-8 md:max-lg:px-8 lg:gap-3"
      >
        {[null, ...topics].map((topic) => {
          const isSelected = topic === selected;

          return (
            <button
              key={topic ?? "all"}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(topic)}
              className={`shrink-0 border px-[16.4px] py-2 type-tag whitespace-nowrap transition-colors duration-200 ease-out first:-mx-px first:-mt-px first:mb-px focus-visible:-outline-offset-2 lg:px-[12.35px] lg:py-1 ${
                isSelected
                  ? "border-transparent bg-chip-inverse bg-clip-padding text-white"
                  : "border-white/25 text-white/60 hover:border-white/60 hover:text-white"
              }`}
            >
              {topic ?? "All"}
            </button>
          );
        })}
      </div>
      <p
        aria-live="polite"
        className="shrink-0 font-mono text-xs leading-4 text-white/40 uppercase max-lg:sr-only"
      >
        {count} {count === 1 ? "article" : "articles"}
      </p>
    </div>
  );
}
