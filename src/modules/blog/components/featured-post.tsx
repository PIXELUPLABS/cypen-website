import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { blogPostRoute } from "@/config/routes";
import type { Post } from "../blog.types";
import { TopicChip } from "./topic-chip";

export function FeaturedPost({ post }: { post: Post }) {
  return (
    <article className="flex flex-col gap-6 lg:flex-row lg:gap-[31px]">
      {/* Keeps its height on small laptops and crops at the right. */}
      <div className="lg:h-[448px] lg:min-w-0 lg:flex-[0_1_894px]">
        <Image
          src="/images/blog/featured.webp"
          alt=""
          width={2682}
          height={1344}
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 894px, 1px"
          className="hidden size-full object-cover object-left lg:block"
        />
        <Image
          src="/images/blog/featured-mobile.webp"
          alt=""
          width={1380}
          height={960}
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 1px, 92vw"
          className="w-full lg:hidden"
        />
      </div>
      <div className="flex flex-col justify-between gap-6 lg:min-w-0 lg:flex-[0_1_433px]">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="type-label leading-[17px] text-white/70">
              {post.meta}
            </p>
            <TopicChip
              topic={post.topic}
              accent="orange"
              className="border-orange-muted! px-3 py-1 max-lg:hidden"
            />
          </div>
          <h2 className="relative type-heading text-white/80 max-lg:top-px max-lg:leading-[33.8px] max-lg:tracking-[-0.0105em]">
            {post.title}
          </h2>
        </div>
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
