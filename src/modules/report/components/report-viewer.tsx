"use client";

import type { KeyboardEvent } from "react";
import { EmailForm } from "@/components/forms/email-form";
import { useReportDeck } from "../hooks/use-report-deck";
import {
  downloadFormId,
  downloadLabel,
  reportSections,
} from "../report.content";
import { PageStack } from "./page-stack";
import styles from "./page-stack.module.css";
import { ReportTabs, tabId } from "./report-tabs";

const INITIAL_PAGE = 1;
const PANEL_ID = "report-panel";
const count = reportSections.length;
const pad = (value: number) => String(value).padStart(2, "0");

type ArrowButtonProps = {
  label: string;
  isNext?: boolean;
  isDisabled: boolean;
  onClick: () => void;
};

function ArrowButton({
  label,
  isNext = false,
  isDisabled,
  onClick,
}: ArrowButtonProps) {
  // `aria-disabled`, not `disabled`, so the button keeps focus on the last page.
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={isDisabled}
      onClick={onClick}
      className="grid size-[42px] place-items-center border border-white/40 bg-ink transition-[border-color,opacity] duration-200 hover:border-white aria-disabled:cursor-default aria-disabled:border-white/40 aria-disabled:opacity-40"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={`size-6 ${isNext ? "-scale-x-100" : ""}`}
      >
        <path d="m10.83 12 4.95 4.95-1.42 1.42L8 12l6.36-6.36 1.42 1.41L10.83 12Z" />
      </svg>
    </button>
  );
}

/** The nine pages of the report. Tabs, arrows and arrow keys all move it. */
export function ReportViewer() {
  const { active, show, sheets } = useReportDeck(INITIAL_PAGE, count);
  const section = reportSections[active];

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") show(active - 1);
    else if (event.key === "ArrowRight") show(active + 1);
    else return;
    event.preventDefault();
  }

  return (
    <>
      <ReportTabs active={active} panelId={PANEL_ID} onSelect={show} />
      <div
        id={PANEL_ID}
        role="tabpanel"
        aria-labelledby={tabId(active)}
        className="mt-8 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:gap-[42px]"
      >
        <div
          role="group"
          aria-label="Report preview"
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="relative isolate h-[520px] min-w-0 overflow-clip border border-white/8 bg-cover/10 md:h-[780px] lg:flex-1"
        >
          <PageStack sheets={sheets} />
          <p
            aria-live="polite"
            className="absolute bottom-[20px] left-[19px] z-10 font-paper text-xs leading-[14px] text-[#bdbdb5] lg:bottom-[21px]"
          >
            <span className="sr-only">Page </span>
            {pad(active + 1)} / {pad(count)}
          </p>
          <div className="absolute right-[11px] bottom-[11px] z-10 flex gap-1.5 lg:right-[13px] lg:bottom-[13px]">
            <ArrowButton
              label="Previous page"
              isDisabled={active === 0}
              onClick={() => show(active - 1)}
            />
            <ArrowButton
              label="Next page"
              isNext
              isDisabled={active === count - 1}
              onClick={() => show(active + 1)}
            />
          </div>
        </div>

        <div className="lg:w-[36%] lg:max-w-[436px] lg:shrink-0 lg:pt-6">
          <div key={active} className={`${styles.details} lg:min-h-[484px]`}>
            <p className="font-mono text-sm leading-5 lg:text-base lg:leading-[21px]">
              {pad(active + 1)}
            </p>
            <h3 className="mt-3 type-title text-2xl leading-[27px] text-white/80 lg:mt-[11px] lg:leading-[1.2]">
              {section.title}
            </h3>
            <p className="mt-3 w-fit border border-lilac/15 bg-violet-surface px-2 py-1 type-tag text-[#be89d2] max-lg:pr-[9px] lg:mt-[11px]">
              {section.audience}
            </p>
            {section.text && (
              <p className="mt-3 max-w-[420px] text-sm leading-5 text-[#bdbdb5]/70 lg:mt-[11px] lg:text-base lg:leading-[21px]">
                {section.text}
              </p>
            )}
            <ol className="mt-6 lg:mt-[39px]">
              {section.contents.map((item, index) => (
                <li
                  key={item}
                  className="flex items-center gap-3.5 border-b border-white/8 py-[15px] leading-[21px] text-[#bdbdb5]/80 first:border-t first:border-t-white/12"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-5 shrink-0 place-items-center rounded-[2px] border border-white/5 bg-white/13 font-mono text-[11px] leading-none text-white/80 max-lg:border-white/4 max-lg:bg-white/10"
                  >
                    {index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
          <div id={downloadFormId} className="scroll-mt-[60vh]">
            <EmailForm
              source="sample-report"
              placeholder="Enter email"
              submitLabel={downloadLabel}
              isStacked
              fieldWidth={285}
              className="mt-6 lg:mt-0"
            />
          </div>
        </div>
      </div>
    </>
  );
}
