import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PlusIcon } from "@/components/ui/icons";
import { routes } from "@/config/routes";
import { introContent } from "../home.content";

/** Positions inside the 911px card, measured from its right edge. */
const pluses = [
  "top-[94px] right-[119px]",
  "top-[328px] right-[56px]",
  "top-[490px] right-[226px]",
];

export function IntroSection() {
  return (
    <section
      aria-label="About Cypen"
      className="relative overflow-clip bg-panel-raised lg:bg-ink"
    >
      <div className="absolute inset-x-0 bottom-0 h-[200px] opacity-20 lg:top-[266px] lg:h-auto lg:opacity-100">
        <Image
          src="/images/home/intro-art-mobile.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 1px, (min-width: 808px) 100vw, 808px"
          className="object-cover object-[55%_50%] lg:hidden"
        />
        <Image
          src="/images/home/intro-art.webp"
          alt=""
          fill
          sizes="(min-width: 1440px) 100vw, (min-width: 1024px) 1440px, 1px"
          className="object-cover max-lg:hidden"
        />
      </div>

      <Container className="relative pt-16 pb-[248px] lg:pt-[57px] lg:pb-[136px]">
        <div className="relative isolate flex flex-col gap-[76px] overflow-clip lg:min-h-[528px] lg:w-[66.25%] lg:justify-between lg:bg-[#101010] lg:px-[33px] lg:pt-[26px] lg:pb-[33px]">
          <Image
            src="/images/home/paper-texture.webp"
            alt=""
            fill
            sizes="(min-width: 1440px) 66vw, (min-width: 1024px) 945px, 1px"
            className="hidden object-cover opacity-10 mix-blend-color-burn lg:block"
          />
          <div aria-hidden="true" className="absolute inset-0 max-lg:hidden">
            <Image
              src="/images/home/intro-key.webp"
              alt=""
              width={287}
              height={224}
              sizes="(min-width: 1024px) 287px, 1px"
              className="absolute top-[186px] right-[-143px] max-w-none -rotate-[29.39deg]"
            />
            {pluses.map((position) => (
              <PlusIcon
                key={position}
                className={`absolute size-[13px] text-[#ad78d7] ${position}`}
              />
            ))}
          </div>

          <div className="relative flex max-w-[711px] flex-col gap-7 text-lg leading-7 tracking-[-0.02em] text-white/40 lg:gap-[29px] lg:text-[22px] lg:leading-[29px]">
            <p>
              <span className="text-white">{introContent.lead}</span>{" "}
              {introContent.text}
            </p>
            <p>{introContent.closing}</p>
          </div>
          <ButtonLink
            href={routes.mapAttackSurface}
            variant="secondary"
            size="responsive"
          >
            {introContent.cta}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
