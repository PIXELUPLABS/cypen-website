import { heroContent } from "../partners.content";
import { ApplyLink } from "./apply-link";
import { Handshake } from "./handshake";
import { Pluses } from "./pluses";

const pluses = [
  "top-[72px] left-2 lg:top-[107px] lg:left-0",
  "top-[228px] right-4 lg:top-[295px] lg:right-[5px]",
  "top-[404px] right-[61px] max-lg:hidden",
  "top-[547px] left-[118px] max-lg:hidden",
  "top-[301px] left-[209px] max-xl:hidden",
];

export function PartnersHero() {
  const { title, text, button } = heroContent;

  return (
    <section
      aria-labelledby="partners-title"
      className="relative isolate pt-[99px] lg:pt-[197px]"
    >
      <Pluses positions={pluses} className="text-[#535353]" />
      <div className="flex flex-col items-center px-6 text-center">
        <h1
          id="partners-title"
          className="type-page-title max-md:tracking-[-0.0096em]"
        >
          {title}
        </h1>
        <p className="mt-4 type-body-lg text-white/60 max-lg:leading-[21.33px] max-md:mt-[15.4px] max-md:leading-[21.5px]">
          {text}
        </p>
        <div className="mt-[23.5px] flex max-md:mt-6 lg:mt-[34px]">
          <ApplyLink>{button}</ApplyLink>
        </div>
      </div>
      <Handshake className="mt-[50px] lg:mt-[105.7px]" />
    </section>
  );
}
