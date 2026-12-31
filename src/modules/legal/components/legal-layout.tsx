import type { Route } from "next";
import { MAIN_CONTENT_ID } from "@/components/layout/skip-link";
import { TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { LegalDocument } from "../legal.types";
import { ContentsMenu } from "./contents-menu";
import { ContentsRail } from "./contents-rail";
import { LegalBlock } from "./legal-block";
import { RichText } from "./rich-text";

/** A legal document with its table of contents beside it. */
export function LegalLayout({ document }: { document: LegalDocument }) {
  const { title, updated, path, intro, sections } = document;
  const entries = sections.map(({ id, title }) => ({ id, title }));

  return (
    <Container className="pt-28 pb-16 lg:pt-[160px] lg:pb-[120px]">
      <header>
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-4 type-page-title lg:mt-6">{title}</h1>
        <p className="mt-4 type-label text-white/60 lg:mt-6">{updated}</p>
        <div className="mt-12 dash-x-fit text-white/25 [--dash-length:6px] [--dash-period:8px] max-lg:hidden" />
      </header>

      <div className="max-lg:mt-8 lg:mt-12 lg:grid lg:grid-cols-[minmax(0,320px)_minmax(0,760px)] lg:justify-between lg:gap-16">
        <div>
          <ContentsRail entries={entries} />
          <ContentsMenu entries={entries} />
        </div>

        <article className="type-body text-[15px] leading-6 text-white/60 max-lg:mt-8 max-lg:max-w-[760px] lg:text-base lg:leading-[26px]">
          <div className="flex flex-col gap-4 text-white/80">
            {intro.map((text) => (
              <p key={text}>
                <RichText>{text}</RichText>
              </p>
            ))}
          </div>
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              tabIndex={-1}
              aria-labelledby={`${section.id}-title`}
              className="pt-10 outline-none lg:pt-14"
            >
              <h2
                id={`${section.id}-title`}
                className="mb-4 type-title text-2xl leading-[1.2] text-white lg:mb-5 lg:text-[28px]"
              >
                {section.title}
              </h2>
              <div className="flex flex-col gap-4">
                {section.blocks.map((block, index) => (
                  <LegalBlock key={index} block={block} />
                ))}
              </div>
            </section>
          ))}
          <TextLink
            href={`${path}#${MAIN_CONTENT_ID}` as Route}
            className="mt-12 lg:mt-16"
          >
            Back to top
          </TextLink>
        </article>
      </div>
    </Container>
  );
}
