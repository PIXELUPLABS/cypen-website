import { CheckIcon, WarningIcon, WindowDotsIcon } from "@/components/ui/icons";
import type { FindingRow } from "../home.types";

type FindingCardProps = {
  finding: {
    id: string;
    title: string;
    rows: readonly FindingRow[];
    severity: string;
  };
};

const rowTones = {
  neutral: "border-[#212121] bg-[#191919] font-paper text-[#a6a6a1]",
  alert:
    "border-rust bg-[#312114] font-mono text-amber shadow-[0_0_0.46em_#ed790e2e,inset_0_0_1em_#ed790e1a]",
  fixed: "border-green/45 bg-[#122412] font-paper text-green",
} as const;

/** Strips of dither showing through at the card's left edge. */
const slivers = ["top-[3.25em] h-[4.53em]", "top-[14.66em] h-[5.9em]"];

/**
 * The phone card is the desktop card scaled down, so every size is in `em`
 * and the font size on the wrapper sets the scale (1em = 15.592px on desktop).
 */
export function FindingCard({ finding }: FindingCardProps) {
  return (
    <div className="relative w-[31.857em] max-w-full border-[0.0984em] border-line bg-[#0e0e0e] text-[9.323px] leading-[1.25] tracking-[0.03em] shadow-[0_2.286em_4.5em_#000000b3] lg:text-[15.592px]">
      {slivers.map((position) => (
        <div
          key={position}
          className={`absolute left-0 w-[0.221em] bg-[url(/images/home/finding-sliver-10.webp)] bg-size-[100%_100%] opacity-70 ${position}`}
        />
      ))}

      <div className="flex h-[2.155em] items-center justify-between border-b-[0.0984em] border-line pr-[1.18em] pl-[0.59em]">
        <WindowDotsIcon className="h-[0.8em] w-auto text-line" />
        <span className="font-paper text-[0.8856em] text-[#85857e]">
          {finding.id}
        </span>
      </div>

      <div className="flex h-[5.88em] items-center gap-[0.787em] px-[1.968em] pt-[1.771em] pb-[2.071em] lg:h-[6.01em]">
        <WarningIcon className="size-[1.571em] text-rust" />
        <span className="font-mono text-[1.571em] leading-[1.3] text-[#deded8]">
          {finding.title}
        </span>
      </div>

      <ul className="flex h-[14.82em] flex-col gap-[0.59em] px-[1.968em] pb-[1.968em] lg:h-[14.88em]">
        {finding.rows.map((row) => (
          <li
            key={row.label}
            className={`flex flex-1 items-center gap-[0.984em] border-[0.0984em] px-[0.984em] uppercase ${rowTones[row.tone]}`}
          >
            <span
              aria-hidden="true"
              className={`font-mono text-[1.0824em] ${row.tone === "neutral" ? "text-[#85857e]" : ""}`}
            >
              {"{}"}
            </span>
            <span className="mr-auto">{row.label}</span>
            {row.tone === "alert" && (
              <WarningIcon className="size-[1.378em] text-rust" />
            )}
            {row.tone === "fixed" && <CheckIcon className="size-[1.05em]" />}
          </li>
        ))}
      </ul>

      <div className="flex h-[3.155em] items-center justify-between border-t-[0.0984em] border-line pr-[0.394em] pl-[1.968em] font-mono uppercase">
        <span className="text-[0.984em] text-[#b7b7b0]">Severity</span>
        <span className="border-[0.0984em] border-[#a15a1d] bg-[#3b2a19] px-[0.984em] py-[0.394em] text-amber">
          {finding.severity}
        </span>
      </div>
    </div>
  );
}
