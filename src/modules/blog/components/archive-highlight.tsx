import Image from "next/image";
import { useRef } from "react";
import { useIsNear } from "@/lib/use-is-near";
import type { ArchivedPost } from "../blog.types";

const motion = "duration-400 ease-soft";

/** Every row is 134px high, with a 1px line under it. */
const ROW_HEIGHT = 135;

type ArchiveHighlightProps = {
  posts: readonly ArchivedPost[];
  /** The lit row. Stays after leaving, so the highlight can close there. */
  row: number;
  isOpen: boolean;
  /** Going straight from one row to another. */
  isSwitching: boolean;
};

/**
 * The lit look of all rows, seen through a window one row high. The window
 * opens from the left, then slides from row to row.
 */
export function ArchiveHighlight({
  posts,
  row,
  isOpen,
  isSwitching,
}: ArchiveHighlightProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Not `loading="lazy"`: the covers are clipped, so they would come too late.
  // Never true on phones, where the highlight is hidden.
  const isNear = useIsNear(ref, 800);

  // Ends halfway into the lines around the row, so its own edges stay sharp.
  const top = row * ROW_HEIGHT - 0.5;
  const bottom = (posts.length - 1 - row) * ROW_HEIGHT + 0.5;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 max-lg:hidden ${isSwitching ? `transition-[clip-path] ${motion}` : ""}`}
      style={{ clipPath: `inset(${top}px 0 ${bottom}px)` }}
    >
      <div
        className={`absolute inset-0 transition-[clip-path] ${motion} ${isOpen ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)]"}`}
      >
        {posts.map((post, index) => (
          <div
            key={post.slug}
            className="absolute inset-x-0 h-[134px] bg-control"
            style={{ top: index * ROW_HEIGHT }}
          >
            <span className="absolute top-0 bottom-0.5 left-0 w-1.5 bg-orange-muted" />
            <span className="absolute inset-y-0 right-[136px] hidden w-[232px] border border-orange-muted/50 xl:block">
              {isNear && (
                <Image
                  src={`/images/blog/preview-${post.accent}.webp`}
                  alt=""
                  width={690}
                  height={396}
                  sizes="230px"
                  loading="eager"
                  fetchPriority="low"
                  className="size-full object-cover"
                />
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
