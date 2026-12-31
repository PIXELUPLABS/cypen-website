import { Artwork } from "@/components/ui/artwork";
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
        <Artwork
          src="/images/home/intro-pattern-mobile"
          widths={[2423]}
          className="absolute inset-0 size-full object-cover object-[55%_50%] lg:hidden"
        />
        <Artwork
          src="/images/home/intro-pattern"
          widths={[1440, 2160, 2880, 4320]}
          sizes="(min-width: 1440px) 100vw, 1440px"
          className="absolute inset-0 size-full object-cover max-lg:hidden"
        />
      </div>

      <Container className="relative pt-16 pb-[248px] lg:pt-[57px] lg:pb-[136px]">
        <div className="relative isolate flex flex-col gap-[76px] overflow-clip lg:min-h-[528px] lg:w-[66.25%] lg:justify-between lg:bg-[#101010] lg:px-[33px] lg:pt-[26px] lg:pb-[33px]">
          <Artwork
            src="/images/home/intro-panel"
            widths={[912, 1824, 2736]}
            sizes="(min-width: 1440px) 911px, 66vw"
            className="absolute inset-0 hidden size-full object-cover lg:block"
          />
          <div aria-hidden="true" className="absolute inset-0 max-lg:hidden">
            <Artwork
              src="/images/home/intro-accent-pattern"
              widths={[287, 574, 861]}
              width={287}
              height={224}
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
