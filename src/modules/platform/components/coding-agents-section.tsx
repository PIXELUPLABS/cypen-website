import { codingAgentsContent } from "../platform.content";
import { Art } from "./art";
import { SectionHeading } from "./section-heading";

export function CodingAgentsSection() {
  const { eyebrow, title, text, imageAlt } = codingAgentsContent;

  return (
    <section
      aria-labelledby="agents-title"
      className="relative isolate overflow-x-clip pt-16 pb-16 lg:pt-[121px] lg:pb-[57px]"
    >
      {/* Past the width of the design, one longer piece of art covers the sides. */}
      <picture>
        <source
          media="(min-width: 1441px)"
          srcSet="/images/platform/mcp-band-wide.webp"
        />
        <source
          media="(min-width: 768px)"
          srcSet="/images/platform/mcp-band.webp"
        />
        <img
          src="/images/platform/mcp-band-mobile.webp"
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
          titleClassName="max-md:leading-[26.86px] max-md:tracking-[-0.003em]"
          text={text}
          textClassName="max-w-[492px] lg:mt-[19px]"
        />
        <div className="mx-auto mt-8 max-w-[1377px] lg:mt-20">
          <Art
            name="mcp"
            alt={imageAlt}
            mobile={{ width: 1035, height: 900 }}
            desktop={{
              width: 3994,
              height: 2180,
              sizes: "(min-width: 1440px) 1377px, (min-width: 768px) 96vw",
            }}
          />
        </div>
      </div>
    </section>
  );
}
