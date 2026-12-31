import { Container } from "@/components/ui/container";
import { blogIntro } from "./blog.content";
import { BlogBrowser } from "./components/blog-browser";

const { desktop, mobile } = blogIntro;

export function BlogPage() {
  return (
    <Container className="pt-28 pb-[55.5px] lg:pt-[211px] lg:pb-[120px]">
      <div className="mb-10 flex flex-col gap-4 lg:mb-[83px] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:pr-[3px]">
        {/* Phones have their own title and intro in the design. */}
        <h1 className="type-page-title font-sans">
          <span className="max-lg:hidden">{desktop.title}</span>
          <span className="lg:hidden">{mobile.title}</span>
        </h1>
        <p className="relative type-body-lg text-white/60 max-lg:top-px lg:w-[559px]">
          <span className="max-lg:hidden">{desktop.text}</span>
          <span className="lg:hidden">{mobile.text}</span>
        </p>
      </div>
      <BlogBrowser />
    </Container>
  );
}
