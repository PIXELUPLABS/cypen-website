import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TextLink } from "@/components/ui/button";
import { CrossDotsIcon, PlusIcon } from "@/components/ui/icons";
import { routes } from "@/config/routes";
import { blogContent } from "../home.content";
import { BlogCard } from "./blog-card";

export function BlogSection() {
  return (
    <section
      aria-labelledby="blog-title"
      className="relative overflow-x-clip bg-panel-raised"
    >
      <Container className="relative py-16 lg:py-[120px]">
        <h2 id="blog-title">
          <Eyebrow>{blogContent.eyebrow}</Eyebrow>
        </h2>
        {/* A swipeable row until the three cards fit side by side. The space below
            holds the tap areas of the links, which could be scrolled to otherwise. */}
        <ul className="-mx-6 mt-10 -mb-2 flex snap-x snap-mandatory scroll-px-6 [scrollbar-width:none] gap-1.5 overflow-x-auto overflow-y-hidden px-6 pb-2 md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:mt-[68px] lg:mb-0 lg:grid lg:grid-cols-[repeat(3,281px)] lg:gap-[clamp(40px,calc((100%-843px)/2),180px)] lg:overflow-visible lg:px-0 lg:pb-0">
          {blogContent.posts.map((post) => (
            <li
              key={post.accent}
              className="w-[345px] max-w-[88vw] shrink-0 snap-start lg:w-auto lg:max-w-none"
            >
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
        <div className="mt-[39px] flex items-center justify-between max-lg:-mb-0.5 lg:mt-[38.7px]">
          <CrossDotsIcon className="hidden h-[9px] text-white/60 lg:block" />
          <TextLink href={routes.blog}>View all blogs</TextLink>
        </div>
        <PlusIcon className="absolute right-[55px] bottom-[52px] hidden size-[11px] text-rust lg:block" />
      </Container>
    </section>
  );
}
