import { Artwork } from "@/components/ui/artwork";
import { EmailForm } from "@/components/forms/email-form";
import { AsciiPlanet } from "@/components/ui/ascii-planet";
import { Eyebrow } from "@/components/ui/eyebrow";
import { faqContent } from "../home.content";
import { FaqList } from "./faq-list";

function FaqStrip() {
  return (
    <div className="relative h-6 lg:hidden">
      <Artwork
        src="/images/home/faq-strip-mobile"
        widths={[1179]}
        className="absolute inset-0 size-full object-cover object-left"
      />
    </div>
  );
}

export function FaqSection() {
  const { eyebrow, title, formPlaceholder, items } = faqContent;

  return (
    <section
      aria-labelledby="faq-title"
      className="relative overflow-x-clip bg-ink-mobile lg:bg-transparent lg:pt-[77px] lg:pb-[145.2px]"
    >
      <FaqStrip />
      <div className="absolute top-0 right-0 hidden h-[924px] w-[71.2%] lg:block">
        <Artwork
          src="/images/home/faq-art"
          widths={[1025, 1538, 2050, 3075]}
          sizes="(min-width: 1440px) 71.1vw, 1025px"
          className="absolute inset-0 size-full object-cover"
        />
      </div>

      <div className="relative overflow-clip bg-panel px-6 pt-16 pb-16 md:px-8 lg:ml-8 lg:min-h-[783px] lg:pt-[45px] lg:pr-8 lg:pb-[74px] lg:pl-8 min-[90rem]:ml-[calc(50%-688px)] min-[90rem]:pr-[calc(50vw-664px)]">
        <AsciiPlanet className="absolute top-[441px] left-[-161px] hidden opacity-30 lg:block" />
        <Eyebrow>{eyebrow}</Eyebrow>
        <div className="relative mt-4 flex flex-col gap-[33px] lg:mt-6 lg:flex-row lg:justify-between lg:gap-10">
          <div className="lg:w-[428px] lg:shrink-0 max-xl:lg:w-[360px]">
            <h2
              id="faq-title"
              className="relative max-w-[285px] type-heading max-lg:top-px lg:max-w-none"
            >
              {title}
            </h2>
            <EmailForm
              source="faq"
              placeholder={formPlaceholder}
              className="mt-11 hidden lg:block"
            />
          </div>
          <FaqList items={items} />
        </div>
      </div>
      <FaqStrip />
    </section>
  );
}
