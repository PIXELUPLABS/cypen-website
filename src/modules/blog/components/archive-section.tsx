import { TextLink } from "@/components/ui/button";
import { blogPostRoute } from "@/config/routes";
import type { ArchivedPost } from "../blog.types";
import { ArchiveRow, archiveColumns } from "./archive-row";

const line =
  "dash-x-fit flex-1 text-white/25 [--dash-length:6px] [--dash-period:8px]";

type ArchiveSectionProps = {
  posts: readonly ArchivedPost[];
  className?: string;
};

export function ArchiveSection({ posts, className }: ArchiveSectionProps) {
  return (
    <section aria-labelledby="archive-title" className={className}>
      <div className="flex items-center gap-6">
        <div className={line} />
        <h2
          id="archive-title"
          className="font-mono text-xs leading-4 text-white/70 uppercase lg:text-sm lg:leading-5"
        >
          {"{ From the archive }"}
        </h2>
        <div className={line} />
      </div>
      <div
        aria-hidden="true"
        className={`mt-12 hidden h-[117px] border-b border-white/10 pb-4 font-mono text-xs leading-4 text-white/40 uppercase ${archiveColumns}`}
      >
        <span>Date</span>
        <span>Topic</span>
        <span>Article</span>
      </div>
      <ul className="max-lg:mt-6">
        {posts.map((post) => (
          <ArchiveRow key={post.slug} post={post} />
        ))}
      </ul>
      <TextLink
        href={blogPostRoute("archive")}
        className="mt-6 lg:mx-auto lg:mt-12 lg:flex"
      >
        View full archive
      </TextLink>
    </section>
  );
}
