import type { LegalBlock as LegalBlockContent } from "../legal.types";
import { LegalTable } from "./legal-table";
import { RichText } from "./rich-text";

const LETTERED = /^(\([a-z]\)) /;

/** Lines up the text beside clause numbers and the lists under them. */
const markerColumn =
  "grid grid-cols-[44px_minmax(0,1fr)] lg:grid-cols-[56px_minmax(0,1fr)]";

function LetteredList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-2 pl-11 lg:pl-14">
      {items.map((item) => {
        const [marker, letter] = LETTERED.exec(item) ?? ["", ""];
        return (
          <li key={letter} className="grid grid-cols-[32px_minmax(0,1fr)]">
            <span>{letter} </span>
            <span>
              <RichText>{item.slice(marker.length)}</RichText>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="relative pl-6">
          <span
            aria-hidden="true"
            className="absolute top-[9px] left-0.5 size-1.5 bg-lilac"
          />
          <RichText>{item}</RichText>
        </li>
      ))}
    </ul>
  );
}

export function LegalBlock({ block }: { block: LegalBlockContent }) {
  switch (block.type) {
    case "heading":
      return (
        <h3 className="mt-6 type-title text-lg leading-6 text-white first:mt-0 lg:mt-8 lg:text-xl">
          {block.text}
        </h3>
      );
    case "paragraph":
      return (
        <p>
          <RichText>{block.text}</RichText>
        </p>
      );
    case "clause":
      return (
        <p className={markerColumn}>
          <span className="text-white/85 tabular-nums">{block.number} </span>
          <span>
            <RichText>{block.text}</RichText>
          </span>
        </p>
      );
    case "list":
      return LETTERED.test(block.items[0]) ? (
        <LetteredList items={block.items} />
      ) : (
        <BulletList items={block.items} />
      );
    case "table":
      return <LegalTable table={block} />;
  }
}
