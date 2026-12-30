import Image from "next/image";
import Link from "next/link";
import { EmailForm } from "@/components/forms/email-form";
import { routes } from "@/config/routes";
import { heroContent } from "../platform.content";
import { Art } from "./art";

export function PlatformHero() {
  const { title, text, sampleReport, screenshotAlt } = heroContent;

  return (
    <section
      aria-labelledby="platform-title"
      className="relative isolate overflow-x-clip pt-[100px] lg:pt-[197px]"
    >
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[240px] lg:h-[401px]">
        <Image
          src="/images/platform/hero-band-phone.webp"
          alt=""
          fill
          fetchPriority="low"
          sizes="(min-width: 768px) 1px, 100vw"
          className="object-cover md:hidden"
        />
        <Image
          src="/images/platform/hero-band.webp"
          alt=""
          fill
          sizes="(min-width: 1597px) 100vw, (min-width: 768px) 1597px, 1px"
          className="object-cover object-top max-md:hidden"
        />
      </div>

      <div className="flex flex-col items-center px-6 md:px-8">
        <h1
          id="platform-title"
          className="text-center type-page-title max-lg:text-balance max-md:leading-[47px] max-md:tracking-[0.0033em]"
        >
          {title[0]} <br className="max-lg:hidden" />
          {title[1]}
        </h1>
        <p className="mt-4 max-w-[768px] text-center type-body-lg text-white/60 max-lg:leading-[21.33px] max-md:leading-[21.4px] lg:mt-[18px] lg:max-w-[750px]">
          {text}
        </p>
        <EmailForm
          source="platform-hero"
          className="mt-8 w-full md:max-w-[457px] lg:mt-[34px] lg:w-auto lg:max-w-none"
        >
          <Link
            href={routes.sampleReport}
            prefetch={false}
            className="tap-area flex h-[29px] items-center border border-white/20 bg-[#1a1a1a] px-2.5 font-mono text-sm leading-none font-semibold whitespace-nowrap uppercase transition-colors duration-200 hover:bg-control-border max-[345px]:px-1.5 max-[345px]:text-xs"
          >
            {sampleReport}
          </Link>
        </EmailForm>
      </div>

      <div className="mx-auto mt-8 max-w-[1184px] pl-6 md:mt-14 md:px-8 md:pb-10 lg:mt-[133px] lg:pb-[69px]">
        <div className="max-md:pb-12">
          <Art
            name="app-model"
            alt={screenshotAlt}
            mobile={{ width: 1107, height: 1200 }}
            desktop={{
              width: 3360,
              height: 2100,
              sizes: "(min-width: 1184px) 1120px, (min-width: 768px) 95vw",
            }}
            isUrgent
          />
        </div>
      </div>
    </section>
  );
}
