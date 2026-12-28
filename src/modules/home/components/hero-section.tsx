import Image from "next/image";
import { EmailForm } from "@/components/forms/email-form";
import { heroContent } from "../home.content";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-clip bg-hero lg:h-[841px]"
    >
      {/* Phones and tablets show the artwork below the copy. */}
      <div className="absolute inset-x-0 top-[122px] bottom-0 hidden lg:block">
        <Image
          src="/images/home/hero-art.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1440px) 100vw, (min-width: 1024px) 1440px, 1px"
          className="object-cover object-top"
        />
      </div>

      <div className="px-6 pt-[100px] pb-12 md:px-8 lg:absolute lg:top-[220px] lg:bottom-0 lg:left-0 lg:isolate lg:flex lg:w-[65.65%] lg:flex-col lg:justify-between lg:bg-panel-raised lg:px-0 lg:pt-[39px] lg:pb-14 min-[90rem]:w-[calc(50%+225px)]">
        <Image
          src="/images/home/paper-texture.webp"
          alt=""
          fill
          sizes="(min-width: 1440px) 66vw, (min-width: 1024px) 945px, 1px"
          className="hidden object-cover opacity-60 mix-blend-color-burn lg:block"
        />
        <h1
          id="hero-title"
          className="relative max-w-[345px] type-display text-display md:max-w-[560px] lg:ml-8 lg:max-w-[691px] min-[90rem]:ml-[calc(50vw-688px)]"
        >
          {heroContent.title}
        </h1>
        <EmailForm
          source="hero"
          className="relative mt-10 md:max-w-[457px] lg:mt-0 lg:ml-8 lg:max-w-none min-[90rem]:ml-[calc(50vw-688px)]"
        />
      </div>

      <div className="relative h-[360px] md:h-[440px] lg:hidden">
        <Image
          src="/images/home/hero-art-mobile.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 1px, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
