import Image from "next/image";
import { Container } from "@/components/ui/container";
import { optionsContent } from "../platform.content";
import { Art } from "./art";
import { SectionHeading } from "./section-heading";

const CARD_SIZES = "(min-width: 1440px) 591px, (min-width: 768px) 45vw";

const art = {
  "attack-surface": (alt: string) => (
    <div className="mt-4 max-md:mb-[-7.2px] md:mx-auto md:mt-8 md:w-[86.9%] lg:mt-[33px]">
      <Art
        name="attack-surface"
        alt={alt}
        mobile={{ width: 1029, height: 868 }}
        desktop={{ width: 1773, height: 1356, sizes: CARD_SIZES }}
      />
    </div>
  ),
  "web-application": (alt: string) => (
    <Image
      src="/images/platform/web-application.webp"
      alt={alt}
      width={1758}
      height={1125}
      sizes={`${CARD_SIZES}, 85vw`}
      className="mx-auto mt-6 h-auto w-[86.6%] max-md:mb-[0.9px] md:mt-10 md:w-[86.2%] lg:mt-[81px]"
    />
  ),
};

export function OptionsSection() {
  const { eyebrow, title, options } = optionsContent;

  return (
    <section aria-labelledby="options-title">
      <Container className="py-16 lg:py-[120px]">
        <SectionHeading id="options-title" eyebrow={eyebrow} title={title} />
        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-20">
          {options.map(({ image, title: name, text, imageAlt }) => (
            <li
              key={image}
              className="overflow-hidden border border-white/8 bg-panel pt-5 pb-6 lg:pt-[23px] xl:min-h-[640px]"
            >
              <div className="px-4 lg:px-[23px]">
                <h3 className="type-title text-lg leading-[20.25px] lg:text-2xl lg:leading-[27px]">
                  {name}
                </h3>
                <p className="mt-2 max-w-[480px] leading-6 tracking-[-0.02em] text-white/64 lg:mt-[13px]">
                  {text}
                </p>
              </div>
              {art[image](imageAlt)}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
