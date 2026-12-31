import Image from "next/image";
import Link from "next/link";
import { Artwork } from "@/components/ui/artwork";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";
import { integrationsContent } from "../platform.content";

const card =
  "relative flex gap-4 border p-4 md:min-h-[264px] md:flex-col md:justify-between md:p-5";
const tile = "relative size-12 shrink-0 border";

/** Where the pattern on each card's edge starts. */
const edgeOffsets = ["-39px", "-46px", "-64px"];

/** The five dots of the empty tile. */
const dots = [
  [21, 15],
  [21, 21],
  [21, 27],
  [15, 21],
  [27, 21],
] as const;

/** A frame of 4px dashes. The dashes of a CSS border can't be sized. */
function DashedFrame() {
  return (
    <svg
      aria-hidden="true"
      className="absolute -inset-px size-[calc(100%+2px)] fill-none stroke-white/16"
    >
      <rect
        width="100%"
        height="100%"
        strokeWidth="2"
        strokeDasharray="4"
        strokeDashoffset="2"
      />
    </svg>
  );
}

export function IntegrationsSection() {
  const { title, text, integrations, comingSoon, request } =
    integrationsContent;

  return (
    <section id="integrations" aria-labelledby="integrations-title">
      <Container className="py-16 lg:pt-[120px] lg:pb-[200px]">
        <h2
          id="integrations-title"
          className="relative max-w-[457px] type-heading tracking-[-0.02em] max-md:text-2xl max-md:leading-[26.86px]"
        >
          {title[0]} <br className="max-[360px]:hidden" />
          {title[1]}
        </h2>
        <p className="mt-3 leading-[21px] tracking-[-0.03em] text-white/60 md:max-lg:tracking-[-0.02em]">
          {text}
        </p>
        <ul className="mt-8 grid gap-3 md:grid-cols-2 md:gap-4 lg:mt-20 xl:grid-cols-4">
          {integrations.map(({ logo, name, text: use }, index) => (
            <li
              key={logo}
              className={`${card} overflow-hidden border-white/12 bg-[#101010]`}
            >
              <span
                className={`${tile} border-white/6 bg-white/4 md:border-white/3 md:bg-white/2`}
              >
                <Image
                  src={`/images/platform/${logo}.svg`}
                  alt=""
                  width={24}
                  height={24}
                  className={`absolute ${logo === "sentinel" ? "top-[5.95px] left-1 h-[34px] w-[36.92px] max-md:hidden" : "top-[11px] left-[11px]"}`}
                />
                {logo === "sentinel" && (
                  <Image
                    src="/images/platform/sentinel-mobile.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="absolute top-[11px] left-[11px] md:hidden"
                  />
                )}
              </span>
              <div className="tracking-[-0.02em]">
                <h3 className="text-lg leading-[23px] tracking-[-0.02em] md:text-xl md:leading-[26px]">
                  {name}
                </h3>
                <p
                  className={`mt-1 leading-[21px] text-white/70 md:mt-2 md:text-white/50 ${index === 0 ? "xl:max-w-[252px]" : "xl:max-w-[285px]"}`}
                >
                  {use}
                </p>
              </div>
              <span
                aria-hidden="true"
                style={{ backgroundPositionY: edgeOffsets[index] }}
                className="absolute inset-y-0 right-0 w-1.5 bg-[url(/images/partners/edge-pattern.webp)] bg-size-[6px_141px] bg-repeat-y"
              />
            </li>
          ))}
          <li
            className={`${card} items-center border-transparent md:items-start`}
          >
            <DashedFrame />
            <span className={`${tile} border-transparent`}>
              <DashedFrame />
              {dots.map(([left, top]) => (
                <span
                  key={`${left}-${top}`}
                  style={{ left, top }}
                  className="absolute size-1 bg-white/32"
                />
              ))}
            </span>
            <h3 className="text-lg leading-[23px] tracking-[-0.02em] text-white/40 md:text-xl md:leading-[26px]">
              {comingSoon}
            </h3>
          </li>
        </ul>
        <Link
          href={routes.bookDemo}
          prefetch={false}
          className="group relative isolate mt-3 flex flex-col gap-1 overflow-hidden border border-lilac/30 bg-violet-surface px-4 pt-[88px] pb-4 tracking-[-0.02em] transition-[border-color,background-color] duration-200 hover:border-lilac hover:bg-[#291b32] md:mt-4 md:min-h-[60px] md:flex-row md:items-center md:gap-6 md:border-lilac/40 md:px-6 md:py-3"
        >
          <Artwork
            src="/images/platform/glyphs-pattern"
            widths={[284, 568, 948, 1422]}
            width={1500}
            height={735}
            sizes="474px"
            className="absolute top-[-126px] left-[95px] -z-10 h-[232px] w-[474px] max-w-none opacity-40 md:hidden"
          />
          <span className="text-lg leading-[23px] tracking-[-0.02em] md:shrink-0 md:font-display md:leading-[30px] md:tracking-normal">
            {request.title}
          </span>
          <span className="leading-[21px] text-pretty text-white/70 md:flex-1 md:text-lg md:leading-[25px] md:tracking-normal md:text-white/50">
            {request.text}
          </span>
          <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            className="size-5 shrink-0 fill-none stroke-lilac transition-[translate] duration-200 ease-out group-hover:translate-x-1 max-md:hidden"
          >
            <path d="M3 10h13M11 15l5-5-5-5" strokeWidth="1.5" />
          </svg>
        </Link>
      </Container>
    </section>
  );
}
