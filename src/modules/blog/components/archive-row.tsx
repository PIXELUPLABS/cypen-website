import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { blogPostRoute } from "@/config/routes";
import type { ArchivedPost } from "../blog.types";
import { formatDate } from "../blog.utils";
import { TopicChip } from "./topic-chip";

/** Column widths, shared with the headings above the rows. */
export const archiveColumns =
  "lg:grid lg:grid-cols-[232fr_232fr_488fr_376fr] lg:items-center lg:px-6";

type ArchiveRowProps = {
  post: ArchivedPost;
  isLit: boolean;
  onLight: () => void;
};

/** The whole row is one link. `ArchiveHighlight` draws what is behind it. */
export function ArchiveRow({ post, isLit, onLight }: ArchiveRowProps) {
  const colors = "transition-colors duration-400 ease-soft";

  return (
    <li className="border-white/10 not-last:border-b lg:border-b">
      <Link
        href={blogPostRoute(post.slug)}
        prefetch={false}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") onLight();
        }}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) onLight();
        }}
        className={`flex flex-col gap-2 py-6 focus-visible:-outline-offset-2 lg:h-[134px] lg:gap-0 lg:py-0 ${archiveColumns}`}
      >
        <div className="flex items-center gap-2 lg:contents">
          <time
            dateTime={post.date}
            className="order-3 font-mono text-xs leading-4 text-white/40 uppercase lg:order-none lg:text-sm lg:leading-5 lg:text-white/70"
          >
            {formatDate(post.date)}
          </time>
          <span
            aria-hidden="true"
            className="order-2 w-2 font-mono text-xs leading-4 text-white/40 lg:hidden"
          >
            ·
          </span>
          <TopicChip
            topic={post.topic}
            accent={post.accent}
            className="px-[8.25px] py-0.5 lg:px-3 lg:py-1"
          />
        </div>
        <div className="flex items-start gap-4 lg:contents">
          <h3
            className={`flex-1 font-sans text-lg leading-6 tracking-[-0.02em] text-white/90 lg:max-w-[342px] lg:text-base lg:leading-8 ${colors} ${isLit ? "lg:text-white" : "lg:text-white/80"}`}
          >
            {post.title}
          </h3>
          <span
            aria-hidden="true"
            className={`flex h-6 items-center gap-2 font-mono text-sm leading-5 text-white/40 uppercase lg:h-5 lg:justify-self-end ${colors} ${isLit ? "lg:text-orange-muted" : ""}`}
          >
            <span
              className={`transition-[opacity,translate] duration-400 ease-soft max-lg:hidden ${isLit ? "" : "translate-x-4 opacity-0"}`}
            >
              Read
            </span>
            <ArrowRightIcon className="size-[9px] max-lg:relative max-lg:top-px max-lg:right-[0.5px] max-lg:scale-112" />
          </span>
        </div>
      </Link>
    </li>
  );
}
