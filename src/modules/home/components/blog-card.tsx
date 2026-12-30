import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import type { BlogPost } from "../home.types";

type BlogCardProps = { post: BlogPost };

const chipAccents = {
  lilac: "border-lilac bg-violet-surface text-[#be89d2] lg:border-lilac/15",
  orange: "border-[#c0752f] bg-[#421f02] text-[#d0853f] lg:border-[#c0752f]/15",
  green: "border-green bg-[#062916] text-green lg:border-green/15",
} as const;

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="flex gap-[11px] lg:gap-3">
      <div className="dash-y shrink-0 text-white/25" />
      <div className="flex w-full max-w-[308px] min-w-0 flex-col gap-6 lg:w-[269px] lg:gap-[46px]">
        <div className="flex flex-col gap-4 lg:gap-8">
          <div className="flex flex-col gap-4 lg:gap-3">
            <p
              className={`w-fit border px-2 py-1 font-paper text-xs leading-4 tracking-[-0.02em] uppercase ${chipAccents[post.accent]}`}
            >
              {post.category}
            </p>
            <p className="type-label text-white/70">{post.meta}</p>
          </div>
          <h3 className="relative w-[321px] max-w-[calc(100%+13px)] type-title text-2xl leading-[29px] text-white/80 max-lg:top-[0.5px] max-lg:tracking-[-0.011em] lg:w-auto lg:pt-px">
            {post.title}
          </h3>
        </div>
        <Image
          src={post.image.src}
          alt=""
          width={post.image.width * 3}
          height={post.image.height * 3}
          sizes="(min-width: 1024px) 269px, 1px"
          className="w-full max-lg:hidden"
        />
        <Image
          src={post.mobileImage}
          alt=""
          width={924}
          height={858}
          sizes="(min-width: 1024px) 1px, 308px"
          className="w-full lg:hidden"
        />
        <ButtonLink
          href={post.href}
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
