import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { blogPostRoute } from "@/config/routes";
import type { PostWithImage } from "../blog.types";
import { TopicChip } from "./topic-chip";

const chipText = {
  lilac: "text-[#be89d2]",
  orange: "text-[#d0853f]",
  green: "",
} as const;

export function PostCard({ post }: { post: PostWithImage }) {
  return (
    <article className="flex gap-[11px]">
      <div className="dash-y-fit shrink-0 text-white/25 [--dash-length:6px] [--dash-period:8px]" />
      <div className="flex min-w-0 flex-1 flex-col gap-8 lg:gap-[46px]">
        <div className="flex flex-col gap-4 lg:gap-8">
          <div className="flex flex-col gap-3">
            <TopicChip
              topic={post.topic}
              accent={post.accent}
              className={`px-2 py-1 max-lg:hidden ${chipText[post.accent]}`}
            />
            <p className="type-label leading-[17px] text-white/70">
              {post.meta}
            </p>
          </div>
          <h2 className="relative type-title text-2xl leading-[29px] text-balance text-white/80 max-lg:top-[0.5px] max-lg:tracking-[-0.009em] lg:leading-[1.2]">
            {post.title}
          </h2>
        </div>
        <Image
          {...post.image}
          alt=""
          sizes="(min-width: 1024px) 269px, (min-width: 768px) 30vw, 85vw"
          className="w-full"
        />
        <ButtonLink
          href={blogPostRoute(post.slug)}
          variant="secondary"
          accent={post.accent}
          aria-label={`Read: ${post.title}`}
        >
          Read
        </ButtonLink>
      </div>
    </article>
  );
}
