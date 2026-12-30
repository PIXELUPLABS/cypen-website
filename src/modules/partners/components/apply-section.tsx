import Image from "next/image";
import { RequestForm } from "@/components/forms/request-form";
import { Container } from "@/components/ui/container";
import { APPLY_ID, applyContent } from "../partners.content";
import { Pluses } from "./pluses";

const pluses = [
  "top-[72px] right-8 lg:top-[422px] lg:right-auto lg:left-[32%] xl:left-[455px]",
  "top-[446px] left-6 max-lg:hidden",
  "top-[944px] left-[593px] max-lg:hidden",
];

export function ApplySection() {
  const { title, text } = applyContent;

  return (
    <section
      id={APPLY_ID}
      tabIndex={-1}
      aria-labelledby="apply-title"
      className="relative isolate pt-16 pb-16 outline-none md:pt-[66.7px] lg:pt-40 lg:pb-[142px]"
    >
      <Pluses positions={pluses} className="text-rust" />
      <Image
        src="/images/partners/code.webp"
        alt=""
        width={385}
        height={440}
        sizes="(min-width: 1024px) 385px, 1px"
        className="absolute bottom-0 left-0 -z-10 max-lg:hidden"
      />
      <Container className="lg:grid lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:justify-between lg:gap-x-10 xl:grid-cols-[471px_607px]">
        <div className="lg:pt-[9.7px] xl:pl-[5px]">
          <h2
            id="apply-title"
            className="type-heading max-md:text-2xl max-md:leading-[36.57px] max-md:tracking-[-0.005em]"
          >
            {title}
          </h2>
          <p className="mt-[12.8px] leading-6 tracking-[-0.02em] text-white/60 md:mt-[15.7px] lg:mt-[17.7px]">
            {text}
          </p>
        </div>
        <div className="relative mt-[39.2px] max-lg:[--field-gap:16px] md:mt-[39px] lg:mt-0 lg:pl-[13px]">
          <div
            aria-hidden="true"
            className="absolute top-[3px] bottom-0 left-0 dash-y text-white/25 max-lg:hidden"
          />
          <div className="max-w-[594px]">
            <RequestForm
              source="partners"
              look="boxed"
              submitLabel="Submit"
              nextStep="to talk about partnering"
              labelledBy="apply-title"
              sentClassName="lg:min-h-[683px]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
