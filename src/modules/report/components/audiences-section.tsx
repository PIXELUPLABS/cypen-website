import Image from "next/image";
import { Container } from "@/components/ui/container";
import { audiencesContent } from "../report.content";

export function AudiencesSection() {
  return (
    <section
      aria-labelledby="audiences-title"
      className="py-16 lg:pt-[161px] lg:pb-[120px]"
    >
      <Container>
        <h2
          id="audiences-title"
          className="max-w-[280px] type-heading max-lg:leading-[31px] lg:max-w-none"
        >
          {audiencesContent.title}
        </h2>
        <ul className="mt-8 grid gap-4 md:max-lg:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {audiencesContent.items.map(
            ({ image, phoneImage, label, title, text }) => (
              <li
                key={label}
                className="flex flex-col border border-white/10 bg-panel-raised"
              >
                <Image
                  src={phoneImage}
                  alt=""
                  width={1029}
                  height={695}
                  sizes="(min-width: 768px) 1px, 88vw"
                  className="aspect-[343/231.8] w-full md:hidden"
                />
                <Image
                  src={image}
                  alt=""
                  width={1338}
                  height={900}
                  sizes="(min-width: 1440px) 446px, (min-width: 1024px) 32vw, (min-width: 768px) 47vw, 1px"
                  className="w-full max-md:hidden"
                />
                <div className="flex flex-col items-start p-6 pr-[22px] pb-6 md:pb-[25.5px] lg:pt-[26px] lg:pb-[25px]">
                  <p className="border border-white/10 bg-control px-2 py-1 type-tag text-white/70">
                    {label}
                  </p>
                  <h3 className="mt-4 text-xl leading-6 tracking-[-0.02em] lg:mt-6 lg:text-2xl lg:leading-[30px]">
                    {title[0]} <br className="lg:hidden" />
                    {title[1]}
                  </h3>
                  <p className="mt-2 type-body text-white/60 lg:mt-2.5 lg:max-w-[373px] lg:leading-[21px]">
                    {text}
                  </p>
                </div>
              </li>
            ),
          )}
        </ul>
      </Container>
    </section>
  );
}
