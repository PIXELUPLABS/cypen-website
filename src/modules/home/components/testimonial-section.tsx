import Image from "next/image";
import { CrossDotsIcon } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { testimonialContent } from "../home.content";

const ACCENT = "/images/home/testimonial-accent.webp";

export function TestimonialSection() {
  const { eyebrow, quote, author } = testimonialContent;

  return (
    <section
      aria-label="Testimonial"
      className="relative overflow-x-clip bg-ink-mobile lg:bg-ink"
    >
      <div className="relative h-[200px] overflow-clip max-lg:z-10 lg:absolute lg:inset-x-0 lg:top-0 lg:h-[348px]">
        <Image
          src="/images/home/testimonial-art-mobile.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 1px, 100vw"
          className="object-cover lg:hidden"
        />
        <Image
          src="/images/home/testimonial-art.webp"
          alt=""
          fill
          sizes="(min-width: 1440px) 100vw, (min-width: 1024px) 1440px, 1px"
          className="hidden object-cover object-top lg:block"
        />
      </div>

      <div className="relative mx-auto flex max-w-[1440px] flex-col px-6 pt-16 pb-16 md:px-8 lg:block lg:h-[795px] lg:p-0">
        <Image
          src="/images/home/code-texture.webp"
          alt=""
          width={352}
          height={436}
          sizes="(min-width: 1024px) 352px, 1px"
          className="absolute top-[569px] left-0 hidden lg:block"
        />
        <Image
          src={ACCENT}
          alt=""
          width={139}
          height={117}
          sizes="(min-width: 1024px) 1px, 139px"
          className="absolute -top-[39px] -right-[26px] h-[117px] max-w-none lg:hidden"
        />
        <Eyebrow className="lg:absolute lg:top-[559px] lg:left-8">
          {eyebrow}
        </Eyebrow>

        <figure className="relative mt-6 flex min-h-[307px] flex-col justify-between gap-6 overflow-clip bg-panel p-6 lg:absolute lg:top-[123px] lg:right-1.5 lg:left-[29.13%] lg:mt-0 lg:h-[445px] lg:bg-panel-raised lg:px-[18px] lg:pt-[168px] lg:pb-[18px]">
          <div aria-hidden="true" className="absolute inset-0 max-lg:hidden">
            <Image
              src={ACCENT}
              alt=""
              width={364}
              height={307}
              sizes="(min-width: 1024px) 364px, 1px"
              className="absolute -top-[66px] -left-[163px] max-w-none"
            />
            <Image
              src={ACCENT}
              alt=""
              width={320}
              height={270}
              sizes="(min-width: 1280px) 320px, 1px"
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
          <blockquote className="relative max-w-[718px] text-lg leading-7 tracking-[-0.01em] text-white/80 max-md:max-w-[294px] lg:text-2xl lg:leading-[31px]">
            <p>{quote}</p>
          </blockquote>
          <figcaption className="relative font-paper text-xs tracking-[-0.02em] text-white/40 uppercase lg:text-lg lg:leading-[22px]">
            {author}
          </figcaption>
        </figure>

        {/* Shows the position in the design. It becomes a control once there is more than one quote. */}
        <div
          aria-hidden="true"
          className="mt-6 flex gap-1.5 lg:absolute lg:top-[600px] lg:left-[29.13%] lg:mt-0"
        >
          <span className="h-[7px] w-[49.6px] bg-rust" />
          <span className="h-[7px] w-[21px] bg-[#2d2d2d]" />
          <span className="h-[7px] w-[21px] bg-[#2d2d2d]" />
        </div>
      </div>
    </section>
  );
}
