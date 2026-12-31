import Image from "next/image";
import { Fragment } from "react";
import { Artwork } from "@/components/ui/artwork";
import { Container } from "@/components/ui/container";
import { beliefsContent } from "../about.content";

/** Column and title widths on desktop, in the design's proportions. */
const columns = [
  {
    column: "lg:basis-[333px]",
    title: "lg:max-w-[250px]",
    text: "xl:w-[368px]",
  },
  {
    column: "lg:basis-[380px]",
    icon: "max-lg:-my-px",
    title: "max-w-[215px] lg:max-w-[359px]",
  },
  {
    column: "lg:basis-[364px]",
    title: "max-w-[240px] lg:max-w-[342px]",
    text: "xl:w-[371px]",
  },
];

export function BeliefsSection() {
  return (
    <section
      aria-labelledby="beliefs-title"
      className="overflow-clip bg-panel-raised pt-16 pb-10 lg:py-[120px]"
    >
      <Container className="relative z-10">
        <h2 id="beliefs-title" className="type-heading max-lg:leading-[31px]">
          {beliefsContent.title}
        </h2>
      </Container>
      <Artwork
        src="/images/about/belief-pattern-mobile"
        widths={[1179, 1572]}
        width={393}
        height={200}
        sizes="100vw"
        className="mt-8 aspect-[393/200] w-full lg:hidden"
      />
      <Artwork
        src="/images/about/belief-pattern"
        widths={[1440, 2880, 4305]}
        width={1440}
        height={528}
        sizes="100vw"
        className="-mt-[16.6px] w-full max-lg:hidden"
      />
      <Container className="pt-6 lg:flex lg:justify-between lg:gap-6 lg:pt-0.5 xl:pl-[33px]">
        {beliefsContent.items.map(({ icon, title, text }, index) => (
          <Fragment key={title}>
            {index > 0 && (
              <div className="dash-y-fit shrink-0 text-white/25 [--dash-length:7.03px] [--dash-period:10.048px] max-lg:hidden" />
            )}
            <div
              className={`flex flex-col gap-3 border-white/10 py-7 not-last:border-b lg:min-w-0 lg:gap-0 lg:border-0! lg:py-0 ${columns[index].column}`}
            >
              <Image
                src={icon.src}
                alt=""
                width={icon.width}
                height={47}
                unoptimized
                className={`h-[47px] w-auto self-start ${columns[index].icon ?? ""}`}
              />
              <h3
                className={`text-xl leading-6 font-medium tracking-[-0.02em] lg:mt-5 lg:text-2xl lg:leading-[34px] ${columns[index].title}`}
              >
                {title}
              </h3>
              <p
                className={`type-body text-white/80 lg:mt-2.5 ${columns[index].text ?? ""}`}
              >
                {text}
              </p>
            </div>
          </Fragment>
        ))}
      </Container>
    </section>
  );
}
