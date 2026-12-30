import { Container } from "@/components/ui/container";
import { findingContent } from "../platform.content";
import { Art } from "./art";
import { SectionHeading } from "./section-heading";

export function FindingSection() {
  const { eyebrow, title, screenshotAlt, items } = findingContent;

  return (
    <section aria-labelledby="finding-title">
      <Container className="py-16 lg:pt-20 lg:pb-[120px]">
        <SectionHeading
          id="finding-title"
          eyebrow={eyebrow}
          title={title}
          titleClassName="max-md:tracking-[-0.02em]"
        />
        <div className="mt-8 grid gap-8 md:gap-4 lg:mt-[68px] xl:grid-cols-[960fr_400fr]">
          <Art
            name="findings"
            alt={screenshotAlt}
            mobile={{ width: 1035, height: 1877 }}
            desktop={{
              width: 2880,
              height: 1800,
              sizes:
                "(min-width: 1440px) 960px, (min-width: 1280px) 68vw, (min-width: 768px) 95vw",
            }}
          />
          <ul className="flex flex-col border border-white/12 bg-panel px-4 md:bg-cover xl:px-6">
            {items.map((item, index) => (
              <li
                key={item}
                className="relative flex min-h-[49.9px] flex-1 items-center gap-3 py-1.5 tracking-[-0.02em] max-md:min-h-[50px] max-md:first:min-h-[49px]"
              >
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 dash-x-fit text-white/16 [--dash-length:4px] [--dash-period:8px]"
                  />
                )}
                <svg
                  viewBox="0 0 18 18"
                  aria-hidden="true"
                  className="size-5 shrink-0 fill-green md:size-[18px]"
                >
                  <path d="m7.493 11.367 6.895-6.894 1.06 1.06-7.955 7.955L2.72 8.715l1.06-1.06z" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
