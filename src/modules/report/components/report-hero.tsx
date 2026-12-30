import Image from "next/image";
import { Container } from "@/components/ui/container";
import { PhonePaper } from "@/components/ui/phone-paper";
import { heroContent } from "../report.content";
import { DownloadLink } from "./download-link";

export function ReportHero() {
  const { title, subtitle, paragraphs } = heroContent;

  return (
    <section aria-labelledby="report-title" className="pt-28 lg:pt-[196px]">
      <Container className="text-center">
        <h1
          id="report-title"
          className="mx-auto max-w-[345px] type-page-title text-balance max-lg:tracking-[0.0058em] md:max-w-none"
        >
          {title}
        </h1>
        <p className="relative mt-4 type-body-lg text-white/60 max-lg:top-px">
          {subtitle}
        </p>
      </Container>

      <div className="relative isolate mt-10 pb-10 lg:mt-20 lg:pb-[112.5px]">
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[485px] md:h-[420px]">
          <Image
            src="/images/report/band-mobile.webp"
            alt=""
            fill
            sizes="(min-width: 768px) 1px, 100vw"
            className="object-cover md:hidden"
          />
          <Image
            src="/images/report/band.webp"
            alt=""
            fill
            sizes="(min-width: 768px) 100vw, 1px"
            className="object-cover max-md:hidden"
          />
        </div>
        <Container>
          <div className="relative isolate mx-auto max-w-[1213.2px] overflow-clip bg-[#101010] lg:flex lg:min-h-[443.45px] lg:justify-between">
            <Image
              src="/images/home/paper-texture.webp"
              alt=""
              fill
              sizes="(min-width: 1280px) 1213px, (min-width: 1024px) 96vw, 1px"
              className="-z-10 object-cover opacity-10 mix-blend-color-burn max-lg:hidden"
            />
            <PhonePaper />
            <div className="flex flex-col items-start justify-between gap-6 p-6 pb-0 lg:min-w-0 lg:gap-8 lg:py-8 lg:pr-0 lg:pl-[32.6px] xl:w-[769px] xl:shrink-0">
              <div className="relative flex flex-col gap-6 tracking-[-0.02em] text-white/60 max-lg:top-px lg:gap-[29px] lg:text-[22px] lg:leading-[29px]">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <DownloadLink />
            </div>
            <Image
              src="/images/report/cover-mobile.webp"
              alt=""
              width={1188}
              height={1000}
              sizes="(min-width: 1024px) 1px, (min-width: 768px) 420px, 88vw"
              preload
              className="mx-auto mt-6 aspect-[297/250] w-[calc(100%-48px)] max-w-[420px] lg:hidden"
            />
            <Image
              src="/images/report/cover.webp"
              alt=""
              width={1325}
              height={1169}
              sizes="(min-width: 1024px) 442px, 1px"
              preload
              className="h-auto w-[36.4%] self-end max-xl:shrink-0 max-lg:hidden"
            />
          </div>
        </Container>
      </div>
    </section>
  );
}
