import type { Accent, Topic } from "../blog.types";

const accents = {
  lilac: "border-lilac/15 bg-violet-surface text-lilac",
  orange: "border-orange-muted/15 bg-orange-surface text-orange-muted",
  green: "border-green/15 bg-green-surface text-green",
} as const;

type TopicChipProps = { topic: Topic; accent: Accent; className?: string };

export function TopicChip({ topic, accent, className = "" }: TopicChipProps) {
  return (
    <span
      className={`w-fit border type-tag whitespace-nowrap ${accents[accent]} ${className}`}
    >
      {topic}
    </span>
  );
}
