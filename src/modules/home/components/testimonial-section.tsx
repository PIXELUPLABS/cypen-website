import { Artwork } from "@/components/ui/artwork";
import { CrossDotsIcon } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { testimonialContent } from "../home.content";
import { TestimonialQuotes } from "./testimonial-quotes";

const ACCENT = "/images/home/testimonial-accent-pattern";

export function TestimonialSection() {
  const { eyebrow, items } = testimonialContent;

  return (
    <section
      aria-label="Testimonial"
      className="relative overflow-x-clip bg-ink-mobile lg:bg-ink"
    >
      <div className="relative h-[200px] overflow-clip max-lg:z-10 lg:absolute lg:inset-x-0 lg:top-0 lg:h-[348px]">
        <Artwork
          src="/images/home/testimonial-pattern-mobile"
          widths={[1179]}
          className="absolute inset-0 size-full object-cover lg:hidden"
        />
        <Artwork
          src="/images/home/testimonial-pattern"
          widths={[1440, 2160, 2880, 4320]}
          sizes="(min-width: 1440px) 100vw, 1440px"
          className="absolute inset-0 hidden size-full object-cover object-top lg:block"
        />
      </div>

      <div className="relative mx-auto flex max-w-[1440px] flex-col px-6 pt-16 pb-16 md:px-8 lg:block lg:h-[795px] lg:p-0">
        <Artwork
          src="/images/home/code-texture"
          widths={[352, 704, 1056]}
          width={352}
          height={436}
          className="absolute top-[569px] left-0 hidden lg:block"
        />
        <Artwork
          src={ACCENT}
          widths={[364, 728, 1092]}
          width={139}
          height={117}
          className="absolute -top-[39px] -right-[26px] h-[117px] max-w-none lg:hidden"
        />
        <Eyebrow className="lg:absolute lg:top-[559px] lg:left-8">
          {eyebrow}
        </Eyebrow>

        <TestimonialQuotes items={items}>
          <div aria-hidden="true" className="absolute inset-0 max-lg:hidden">
            <Artwork
              src={ACCENT}
              widths={[364, 728, 1092]}
              width={364}
              height={307}
              className="absolute -top-[66px] -left-[163px] max-w-none"
            />
            <Artwork
              src={ACCENT}
              widths={[364, 728, 1092]}
              width={320}
              height={270}
              className="absolute top-12 -right-[135px] max-w-none max-xl:hidden"
            />
            <svg
              viewBox="0 0 252.102 201"
              fill="white"
              fillOpacity="0.03"
              className="absolute -top-[53px] right-[38px] w-[252px] -scale-y-100 rotate-180"
            >
              <path d="M103.192 113.774V201H0v-83.434L49.637 0l41.799 5.689-15.675 108.085h27.431Zm148.91 0V201H148.91v-83.434L198.546 0l41.8 5.689-15.675 108.085h27.431Z" />
            </svg>
            <CrossDotsIcon className="absolute right-[5px] bottom-2 h-[9px] text-white/60" />
          </div>
        </TestimonialQuotes>
      </div>
    </section>
  );
}
