import Image from "next/image";
import { Artwork } from "@/components/ui/artwork";
import { partnerTypesContent } from "../partners.content";

const art = [
  {
    name: "green-pattern-mobile",
    widths: [54, 108, 162],
    width: 54,
    height: 172,
    className: "top-[77.8px] right-0 lg:hidden",
  },
  {
    name: "green-pattern-right",
    widths: [160, 320, 480],
    width: 160,
    height: 429,
    className: "top-[104px] right-0 max-lg:hidden",
  },
  {
    name: "green-pattern-left",
    widths: [230, 460, 690],
    width: 230,
    height: 437,
    className: "top-[343px] left-0 max-lg:hidden",
  },
];

export function PartnerTypesSection() {
  const { title, types } = partnerTypesContent;

  return (
    <section
      aria-labelledby="types-title"
      className="relative isolate px-6 pt-[115.2px] pb-16 md:px-8 md:pt-[116.2px] lg:pt-[208.7px] lg:pb-[120px]"
    >
      {art.map(({ name, widths, width, height, className }) => (
        <Artwork
          key={name}
          src={`/images/partners/${name}`}
          widths={widths}
          width={width}
          height={height}
          className={`absolute -z-10 ${className}`}
        />
      ))}
      <h2
        id="types-title"
        className="relative text-center type-heading tracking-[-0.02em] max-md:text-2xl max-md:leading-8"
      >
        {title}
      </h2>
      <ul className="mx-auto mt-8 grid max-w-[914px] gap-4 md:mt-[32.4px] md:grid-cols-2 lg:mt-[83.7px] lg:grid-cols-[repeat(2,447px)] lg:gap-[18px]">
        {types.map(({ icon, title: name, text }, index) => (
          <li
            key={icon}
            className="relative isolate flex min-h-60 flex-col justify-between overflow-hidden bg-[#101010] p-6 pb-[23px] lg:min-h-[324px] lg:p-[22px] lg:pb-[21px]"
          >
            {index === 0 && (
              <picture className="contents">
                <source
                  media="(min-width: 768px)"
                  srcSet="/images/partners/grain.webp"
                  className="hidden"
                />
                <img
                  src="/images/partners/grain-phone.webp"
                  alt=""
                  decoding="async"
                  className="absolute top-0 left-0 -z-10 h-[300px] w-[720px] max-w-none mix-blend-multiply md:size-full md:object-cover md:object-left-top md:opacity-10 md:mix-blend-color-burn"
                />
              </picture>
            )}
            <div
              aria-hidden="true"
              className={`absolute inset-y-0 w-1.5 bg-[url(/images/partners/edge-pattern.webp)] bg-size-[6px_141px] bg-repeat-y ${index === 0 ? "right-0 lg:top-[3px]" : "right-0 lg:right-px lg:bg-position-[0_-45px]"}`}
            />
            <Image
              src={`/images/partners/${icon}.svg`}
              alt=""
              width={50}
              height={47}
            />
            <div>
              <h3 className="type-title text-2xl leading-[1.4]">{name}</h3>
              <p className="mt-2.5 max-w-[304px] leading-[22px] tracking-[-0.02em] text-white/64">
                {text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
