import Image from "next/image";
import type { ReactNode } from "react";
import { WarningIcon, WindowDotsIcon } from "@/components/ui/icons";
import type { SolutionStep } from "../home.types";

type SolutionIllustrationProps = {
  /** One or more `SolutionCard`s. */
  children: ReactNode;
  className?: string;
};

/** A small browser window over a dithered picture. */
export function SolutionIllustration({
  children,
  className = "",
}: SolutionIllustrationProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-[297.5px] w-[293px] overflow-clip font-paper text-[16.34px] leading-none text-black ${className}`}
    >
      <Image
        src="/images/home/solution-texture.webp"
        alt=""
        width={293}
        height={254}
        sizes="293px"
        className="absolute top-[43.2px] left-0 h-[254px] opacity-90"
      />
      <div className="absolute top-0 left-[20.4px] h-[232.4px] w-[252.5px] border-[1.1px] border-line/20 bg-white">
        <div className="absolute inset-x-0 top-[14px] h-[1.1px] bg-line/20" />
        <WindowDotsIcon className="absolute top-[2.3px] left-[3.4px] h-[9.84px] text-line/25" />
        {children}
      </div>
    </div>
  );
}

/** What the browser window shows for one step. */
export function SolutionCard({ card }: { card: SolutionStep["card"] }) {
  return (
    <>
      <p className="absolute top-[31px] left-[28.4px]">{card.title}</p>
      <ul className="absolute top-[114.8px] left-[16.5px] flex w-[213.7px] flex-col gap-[6.9px]">
        {card.rows.map((row) => (
          <li
            key={row.label}
            className={`flex h-[29.5px] items-center border-[1.25px] px-[5.9px] whitespace-nowrap ${
              row.isFlagged
                ? "border-[#d56700] bg-[#fcca9f] text-rust shadow-[0_2.4px_0_#d76801,0_0_12.5px_#ed790e3b,inset_0_0_12.5px_#ed790e1c]"
                : "border-[#212121]/5 bg-[#191919]/12 shadow-[0_2.4px_0_#0000002e]"
            }`}
          >
            <span
              className={`shrink-0 font-mono ${card.marker === "*" ? "w-[29px]" : "w-[39px]"}`}
            >
              {card.marker}
            </span>
            <span className="mr-auto">{row.label}</span>
            {row.isFlagged && (
              <WarningIcon className="size-[19px] shrink-0 text-[#d56700]" />
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
