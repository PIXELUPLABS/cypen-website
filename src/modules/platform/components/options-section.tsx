import { Container } from "@/components/ui/container";
import { optionsContent } from "../platform.content";
import { AttackSurfaceArt } from "./attack-surface-art";
import { SectionHeading } from "./section-heading";
import { WebApplicationArt } from "./web-application-art";

const art = {
  "attack-surface": AttackSurfaceArt,
  "web-application": WebApplicationArt,
};

export function OptionsSection() {
  const { eyebrow, title, options } = optionsContent;

  return (
    <section aria-labelledby="options-title">
      <Container className="py-16 lg:py-[120px]">
        <SectionHeading id="options-title" eyebrow={eyebrow} title={title} />
        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-20">
          {options.map(({ image, title: name, text, imageAlt }) => {
            const Illustration = art[image];

            return (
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
                <Illustration alt={imageAlt} />
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
