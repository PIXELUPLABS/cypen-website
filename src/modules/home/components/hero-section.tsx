import { Artwork } from "@/components/ui/artwork";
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
        <Artwork
          src="/images/home/hero-pattern"
          widths={[1440, 2160, 2880, 4320]}
          sizes="(min-width: 1440px) 100vw, 1440px"
          preload="(min-width: 1024px)"
          className="size-full object-cover object-top"
        />
      </div>

      <div className="px-6 pt-[100px] pb-12 md:px-8 lg:absolute lg:top-[220px] lg:bottom-0 lg:left-0 lg:isolate lg:flex lg:w-[65.65%] lg:flex-col lg:justify-between lg:bg-panel-raised lg:px-0 lg:pt-[39px] lg:pb-14 min-[90rem]:w-[calc(50%+225px)]">
        <Artwork
          src="/images/home/hero-panel"
          widths={[945, 1890, 2835]}
          sizes="(min-width: 1440px) 65.6vw, 945px"
          className="absolute inset-0 hidden size-full object-cover lg:block"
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
        <Artwork
          src="/images/home/hero-pattern-mobile"
          widths={[1179]}
          preload="(max-width: 1023.98px)"
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    </section>
  );
}
