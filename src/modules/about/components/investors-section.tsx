import Image from "next/image";
import { Container } from "@/components/ui/container";
import { investorsContent } from "../about.content";

const tile =
  "relative flex h-[104px] flex-1 items-center justify-center bg-[#2d2d2d] md:max-w-[211px] lg:h-[120px] lg:w-[211px] lg:flex-none lg:bg-transparent";

export function InvestorsSection() {
  const { title, text, comingSoon } = investorsContent;

  return (
    <section aria-labelledby="investors-title" className="bg-ink">
      <Container className="py-16 lg:grid lg:grid-cols-[703fr_673fr] lg:items-end lg:pt-[120px] lg:pb-[68px]">
        <h2
          id="investors-title"
          className="text-[28px] leading-[31px] tracking-[-0.02em] lg:text-[42px] lg:leading-[48px]"
        >
          {title[0]}
          <br />
          {title[1]}
        </h2>
        <p className="mt-4 text-sm leading-5 text-white/70 lg:mt-0 lg:max-w-[646px] lg:text-base lg:leading-[21px]">
          {text}
        </p>
        {/* Phones and desktop show different versions of the logos. */}
        <ul className="mt-8 flex gap-3 lg:col-start-2 lg:mt-[47px] lg:gap-4">
          <li className={`${tile} max-md:flex-[166]`}>
            <Image
              src="/images/about/purpose-ventures-mobile.webp"
              alt="Purpose Ventures"
              width={36}
              height={68}
              className="lg:hidden"
            />
            <Image
              src="/images/about/purpose-ventures.webp"
              alt="Purpose Ventures"
              width={167}
              height={52}
              className="max-lg:hidden"
            />
          </li>
          <li className={`${tile} max-md:flex-[167]`}>
            <Image
              src="/images/about/larsen-ventures-mobile.webp"
              alt="Larsen Ventures"
              width={85}
              height={62}
              className="lg:hidden"
            />
            <Image
              src="/images/about/larsen-ventures.webp"
              alt="Larsen Ventures"
              width={98}
              height={71}
              className="max-lg:hidden"
            />
            <span className="absolute top-[49px] left-[54.8px] border border-lilac/15 bg-ink px-[7.2px] py-[3.5px] text-[14.4px] leading-[19px] whitespace-nowrap text-white/70 max-lg:hidden">
              {comingSoon}
            </span>
          </li>
        </ul>
      </Container>
    </section>
  );
}
