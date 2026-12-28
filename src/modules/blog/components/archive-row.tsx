import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { blogPostRoute } from "@/config/routes";
import type { ArchivedPost } from "../blog.types";
import { formatDate } from "../blog.utils";
import { TopicChip } from "./topic-chip";

/** Column widths, shared with the headings above the rows. */
export const archiveColumns =
  "lg:grid lg:grid-cols-[232fr_232fr_488fr_376fr] lg:items-center lg:px-6";

const fadeIn =
  "opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 group-focus-visible:opacity-100";

/** The whole row is one link. Pointing at it or focusing it shows the cover. */
export function ArchiveRow({ post }: { post: ArchivedPost }) {
  return (
    <li className="border-white/10 not-last:border-b lg:border-b">
      <Link
        href={blogPostRoute(post.slug)}
        prefetch={false}
        className={`group relative flex flex-col gap-2 py-6 transition-colors duration-200 ease-out focus-visible:-outline-offset-2 lg:h-[134px] lg:gap-0 lg:py-0 lg:hover:bg-control lg:focus-visible:bg-control ${archiveColumns}`}
      >
        <span
          className={`absolute top-0 bottom-0.5 left-0 w-1.5 bg-orange-muted max-lg:hidden ${fadeIn}`}
        />
        <div className="flex items-center gap-2 lg:contents">
          <time
            dateTime={post.date}
            className="order-3 font-mono text-xs leading-4 text-white/40 uppercase lg:order-none lg:text-sm lg:leading-5 lg:text-white/70"
          >
            {formatDate(post.date)}
          </time>
          <span
            aria-hidden="true"
            className="order-2 font-mono text-xs leading-4 text-white/40 lg:hidden"
          >
            ·
          </span>
          <TopicChip
            topic={post.topic}
            accent={post.accent}
            className="px-2 py-0.5 lg:px-3 lg:py-1"
          />
        </div>
        <div className="flex items-start gap-4 lg:contents">
          <h3 className="flex-1 font-sans text-lg leading-6 tracking-[-0.02em] text-white/90 transition-colors duration-200 ease-out group-focus-visible:text-white lg:max-w-[342px] lg:text-base lg:leading-8 lg:text-white/80 lg:group-hover:text-white">
            {post.title}
          </h3>
          <span
            aria-hidden="true"
            className="flex h-6 items-center gap-2 font-mono text-sm leading-5 text-white/40 uppercase transition-colors duration-200 ease-out lg:h-5 lg:justify-self-end lg:group-hover:text-orange-muted lg:group-focus-visible:text-orange-muted"
          >
            <span className={`max-lg:hidden ${fadeIn}`}>Read</span>
            <ArrowRightIcon className="size-[9px]" />
          </span>
        </div>
        <span
          className={`absolute inset-y-0 right-[136px] hidden w-[232px] border border-orange-muted/50 xl:block ${fadeIn}`}
        >
          <Image
            src={`/images/blog/preview-${post.accent}.webp`}
            alt=""
            width={690}
            height={396}
            sizes="230px"
            className="size-full object-cover"
          />
        </span>
      </Link>
    </li>
  );
}
