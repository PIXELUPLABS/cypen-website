import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";
import { safetyContent } from "../platform.content";
import { Art } from "./art";
import { SafetyCard, SafetyCardText } from "./safety-card";
import { SectionHeading } from "./section-heading";

export function SafetySection() {
  const { eyebrow, title, scope, schedule, trace, impact, review, design } =
    safetyContent;

  return (
    <section id="safety" aria-labelledby="safety-title" className="bg-paper">
      <Container className="py-16 lg:py-[120px]">
        <SectionHeading
          id="safety-title"
          eyebrow={eyebrow}
          title={title}
          tone="light"
        />
        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-20 lg:grid-cols-[repeat(1376,minmax(0,1fr))] lg:gap-x-0">
          <SafetyCard
            title={scope.title}
            text={scope.text}
            textClassName="md:max-w-[381px]"
            className="md:col-span-2 lg:col-[1/755]"
          >
            <Art
              name="safety-scope"
              alt={scope.imageAlt}
              mobile={{
                width: 963,
                height: 339,
              }}
              desktop={{
                width: 2094,
                height: 1059,
                sizes: "(min-width: 768px) 698px",
              }}
              isLossless
              className="max-md:-ml-3 max-md:w-[calc(100%+26px)] max-md:max-w-none md:mx-auto md:max-w-[698px]"
            />
          </SafetyCard>
          <SafetyCard
            title={schedule.title}
            text={schedule.text}
            textClassName="md:max-w-[398px]"
            className="lg:col-[771/1377] lg:pb-3.5"
          >
            <Image
              src="/images/platform/safety-schedule.webp"
              alt={schedule.imageAlt}
              width={1019}
              height={665}
              sizes="(min-width: 768px) 340px, 85vw"
              className="h-auto w-[339.7px] max-md:-mr-0.5 max-md:w-[calc(100%+2px)] max-md:max-w-none lg:-translate-y-[43px]"
            />
          </SafetyCard>
          <SafetyCard
            title={trace.title}
            text={trace.text}
            textClassName="md:max-w-[325px]"
            className="lg:col-[1/449]"
          >
            <Image
              src="/images/platform/safety-trace.webp"
              unoptimized
              alt={trace.imageAlt}
              width={948}
              height={656}
              sizes="(min-width: 768px) 316px, 85vw"
              className="h-auto w-[316px] max-md:-mr-0.5 max-md:w-[calc(100%+2px)] max-md:max-w-none"
            />
          </SafetyCard>
          <SafetyCard
            title={impact.title}
            text={impact.text}
            className="lg:col-[465/913]"
          >
            <Art
              name="safety-impact"
              alt={impact.imageAlt}
              mobile={{ width: 891, height: 546 }}
              desktop={{
                width: 896,
                height: 580,
                sizes: "(min-width: 768px) 299px",
              }}
              isLossless
              className="max-md:w-[calc(100%+2px)] max-md:max-w-none md:mx-auto md:max-w-[298.7px]"
            />
          </SafetyCard>
          <SafetyCard
            title={review.title}
            text={review.text}
            className="lg:col-[929/1377]"
          >
            <Image
              src="/images/platform/safety-review.webp"
              unoptimized
              alt={review.imageAlt}
              width={948}
              height={656}
              sizes="(min-width: 768px) 316px, 85vw"
              className="h-auto w-[316px] max-md:-mr-0.5 max-md:w-[calc(100%+2px)] max-md:max-w-none"
            />
          </SafetyCard>
          <li className="relative flex flex-col items-start justify-between gap-6 border border-hero/12 bg-[#eee] px-6 pt-6 md:col-span-2 md:min-h-[328px] md:pb-[13px] lg:col-span-full lg:px-[21px]">
            <SafetyCardText
              title={design.title}
              text={design.text}
              className="md:max-w-[500px]"
            />
            <ButtonLink
              href={routes.trustHub}
              variant="secondary"
              className="z-10"
            >
              {design.button}
            </ButtonLink>
            <Image
              src="/images/platform/iso-badges.webp"
              alt={design.imageAlt}
              width={1492}
              height={697}
              sizes="(min-width: 768px) 497px, 85vw"
              className="h-auto w-full max-md:aspect-[297/136] max-md:w-[calc(100%+2px)] max-md:max-w-none max-md:object-cover max-md:object-top md:absolute md:right-[14px] md:-bottom-px md:w-[min(497px,55%)]"
            />
          </li>
        </ul>
      </Container>
    </section>
  );
}
