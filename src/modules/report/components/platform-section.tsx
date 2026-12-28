import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { platformContent } from "../report.content";

export function PlatformSection() {
  const { eyebrow, title, paragraphs, imageAlt, features } = platformContent;

  return (
    <section
      aria-labelledby="platform-title"
      className="py-16 lg:pt-[120px] lg:pb-[120px]"
    >
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <div className="mt-4 flex flex-col gap-4 lg:mt-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <h2 id="platform-title" className="type-heading">
            {title[0]} <br />
            {title[1]}
          </h2>
          <div className="flex flex-col gap-4 text-sm leading-5 tracking-[-0.02em] text-white/65 lg:w-[439px] lg:gap-3 lg:text-base lg:leading-[21px]">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="relative mt-8 lg:mt-[68px]">
          <Image
            src="/images/report/platform-dashboard-mobile.webp"
            alt={imageAlt}
            width={1372}
            height={1192}
            sizes="(min-width: 768px) 1px, 88vw"
            className="w-full border border-white/12 md:hidden"
          />
          <Image
            src="/images/report/platform-dashboard.webp"
            alt={imageAlt}
            width={4122}
            height={2154}
            sizes="(min-width: 1440px) 1376px, (min-width: 768px) 96vw, 1px"
            className="w-full border border-white/12 max-md:hidden"
          />
          <ul className="mt-8 grid gap-2 md:max-xl:mt-4 md:max-xl:grid-cols-2 xl:absolute xl:inset-x-0 xl:bottom-[30px] xl:mt-0 xl:flex xl:justify-center xl:gap-8">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 border border-white/10 bg-control p-2 text-sm leading-[18px] tracking-[-0.02em] text-white/85"
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                  className="size-4 shrink-0 text-green"
                >
                  <path d="m6.66 10.1 6.13-6.12.94.94-7.07 7.07-4.24-4.24.94-.95 3.3 3.3Z" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
