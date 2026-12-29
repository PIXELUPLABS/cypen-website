import Image from "next/image";
import { reasonsContent } from "../partners.content";

/** Beside the card, and on past the design on screens wider than it. */
const bands = [
  { side: "left", position: "max-lg:left-0 lg:right-full object-right" },
  { side: "right", position: "max-lg:right-0 lg:left-full object-left" },
];

export function ReasonsSection() {
  const { title, reasons } = reasonsContent;

  return (
    <section
      aria-labelledby="reasons-title"
      className="overflow-x-clip pt-[61.9px] pb-16 lg:pt-[96.2px] lg:pb-[100px]"
    >
      <h2 id="reasons-title" className="px-6 text-center type-heading">
        {title}
      </h2>
      <div className="relative isolate mt-[58px] px-6 md:px-8 lg:mt-[93.2px]">
        <div className="mx-auto max-w-[1224px] lg:relative">
          {bands.map(({ side, position }) => (
            <picture key={side}>
              <source
                media="(min-width: 1441px)"
                srcSet={`/images/partners/veins-${side}-wide.webp`}
              />
              <source
                media="(min-width: 1024px)"
                srcSet={`/images/partners/veins-${side}.webp`}
              />
              <img
                src={`/images/partners/band-${side}-mobile.webp`}
                alt=""
                loading="lazy"
                decoding="async"
                className={`absolute top-[420.7px] -z-10 h-16 w-8 max-w-none object-cover lg:top-3 lg:h-[271px] lg:w-auto ${position}`}
              />
            </picture>
          ))}
          <ul className="relative grid bg-hero p-px after:pointer-events-none after:absolute after:inset-0 after:border after:border-white/14 md:grid-cols-2 xl:h-[400px] xl:grid-cols-[305.25fr_306.25fr_306.25fr_306.25fr] xl:p-0">
            {reasons.map(({ icon, title: name, text }, index) => (
              <li
                key={icon}
                className={`relative flex flex-col gap-10 p-6 pb-[23px] xl:justify-between ${index > 0 ? "max-md:pt-[25px] xl:pl-[25px]" : ""}`}
              >
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 dash-x text-white/12 xl:hidden ${index === 1 ? "md:hidden" : ""}`}
                  />
                )}
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 dash-y text-white/12 max-md:hidden ${index === 2 ? "max-xl:hidden" : ""}`}
                  />
                )}
                <Image
                  src={`/images/partners/${icon}.svg`}
                  alt=""
                  width={50}
                  height={47}
                  className="h-[47px] w-[50.2px]"
                />
                <div className="xl:min-h-36">
                  <h3 className="type-title text-xl leading-[22.5px]">
                    {name}
                  </h3>
                  <p className="mt-[13px] leading-[21px] tracking-[-0.02em] text-white/64">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
