import { codingAgentsContent } from "../platform.content";
import { McpArt } from "./mcp-art";
import { SectionHeading } from "./section-heading";

const srcSet = (name: string, widths: readonly number[]) =>
  widths
    .map((width) => `/images/platform/${name}-${width}.webp ${width}w`)
    .join(", ");

export function CodingAgentsSection() {
  const { eyebrow, title, text, imageAlt } = codingAgentsContent;

  return (
    <section
      aria-labelledby="agents-title"
      className="relative isolate overflow-x-clip pt-16 pb-16 lg:pt-[121px] lg:pb-[59px]"
    >
      {/* Past the width of the design, one longer piece of art covers the sides. */}
      <picture>
        <source
          media="(min-width: 1441px)"
          srcSet={srcSet("mcp-pattern-wide", [1813, 2720, 3626, 5439])}
          sizes="max(100vw, 1813px)"
        />
        <source
          media="(min-width: 768px)"
          srcSet={srcSet("mcp-pattern", [1439, 2159, 2878, 4317])}
          sizes="1439px"
        />
        <img
          src="/images/platform/mcp-pattern-phone-1179.webp"
          srcSet={srcSet("mcp-pattern-phone", [786, 1179, 1572])}
          sizes="max(100vw, 393px)"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-x-0 bottom-0 -z-10 h-[240px] w-full object-cover object-left-top md:h-[45%] lg:h-[min(610px,42.36vw)]"
        />
      </picture>
      <div className="px-6 md:px-8">
        <SectionHeading
          id="agents-title"
          eyebrow={eyebrow}
          title={
            <>
              {title[0]} <br className="max-md:hidden" />
              {title[1]}
            </>
          }
          titleClassName="tracking-[-0.02em] max-md:leading-[1.11]"
          text={text}
          textClassName="max-w-[492px] lg:mt-[19px]"
        />
        <div className="mx-auto mt-8 max-w-[1377px] lg:mt-20">
          <McpArt alt={imageAlt} />
        </div>
      </div>
    </section>
  );
}
