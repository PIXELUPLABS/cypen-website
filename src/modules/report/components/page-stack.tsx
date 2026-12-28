import Image from "next/image";
import { reportSections } from "../report.content";
import type { useReportDeck } from "../hooks/use-report-deck";
import styles from "./page-stack.module.css";

type PageStackProps = {
  sheets: ReturnType<typeof useReportDeck>["sheets"];
};

const places = {
  [-2]: styles.previous,
  [-1]: styles.previous,
  0: styles.current,
  1: styles.next,
  2: styles.next,
} as Record<number, string>;

/** The current page, with the next one behind it and the last one sliding out. */
export function PageStack({ sheets }: PageStackProps) {
  return (
    <div className={styles.stack}>
      {sheets.map(({ key, offset, page, isVisible }) => {
        const section = reportSections[page];
        const isCurrent = offset === 0;

        return (
          <div
            key={key}
            aria-hidden={!isCurrent}
            className={`${styles.sheet} ${places[offset]} ${isVisible ? "" : styles.hidden}`}
          >
            <Image
              src="/images/report/page-empty.webp"
              alt=""
              width={1296}
              height={1714}
              sizes="(min-width: 768px) 457px, 302px"
              className="absolute inset-0 size-full"
            />
            {section && Math.abs(offset) < 2 && (
              <Image
                src={section.image}
                alt={
                  isCurrent ? `Page of the sample report: ${section.title}` : ""
                }
                fill
                sizes="(min-width: 768px) 457px, 302px"
                className={`${styles.page} ${isCurrent ? "" : styles.blank}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
