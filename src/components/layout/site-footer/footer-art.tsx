import { Artwork } from "@/components/ui/artwork";
import { PlusIcon } from "@/components/ui/icons";

/** Desktop positions, relative to the 1440px frame. `FooterGame` has two more. */
const desktopPluses = [
  "top-[68px] left-[71.4%] size-[11px]",
  "top-[606px] left-[56.95%] size-[11px]",
  "top-[786px] left-[90.7%] size-[11px]",
];

/** Phone positions, relative to the art block. */
const phonePluses = [
  "top-[24px] left-[16px] size-[13px]",
  "top-[232px] left-6 size-2.5",
  "-top-[47px] right-[36px] size-2.5",
  "-top-[27px] left-[116px] size-2",
  "top-[572px] right-[30px] size-5",
];

/** Dashed guides, dithered pictures and crosses. All decorative. */
export function FooterArt() {
  return (
    <>
      {/* Phone and tablet */}
      <div aria-hidden="true" className="relative h-[264px] lg:hidden">
        <div className="absolute top-[152px] left-1/2 dash-x h-0.5 w-screen -translate-x-1/2 text-white/25" />
        {phonePluses.map((position) => (
          <PlusIcon
            key={position}
            className={`absolute text-rust ${position}`}
          />
        ))}
        <div className="absolute top-0 right-0 h-[235px] w-[200px]">
          <Artwork
            src="/images/layout/footer-pattern-purple-mobile"
            widths={[600]}
            className="absolute inset-0 size-full object-cover"
          />
        </div>
        <div className="absolute top-[104px] right-[170px] h-[61.5px] w-[131px]">
          <Artwork
            src="/images/layout/footer-pattern-green"
            widths={[213, 426, 639]}
            sizes="131px"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-6 dash-y text-white/25 md:right-8 lg:hidden"
      />

      {/* Desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        <div className="absolute inset-y-0 left-[63.4%] dash-y text-white/25" />
        {/* The left part of this line is the ground in `FooterGame`. */}
        <div className="absolute inset-x-0 top-[357px] h-px [clip-path:inset(-2px_calc(50%-50vw)_-2px_63.4%)]">
          <div className="absolute left-1/2 dash-x w-screen -translate-x-1/2 text-white/25" />
        </div>
        <div className="absolute top-[349px] left-[calc(63.4%-8px)] size-4 bg-chip-inverse" />
        {desktopPluses.map((position) => (
          <PlusIcon
            key={position}
            className={`absolute text-rust ${position}`}
          />
        ))}
        <div className="absolute top-[458px] left-[88.25%] h-[262px] w-[168.5px]">
          <Artwork
            src="/images/layout/footer-code"
            widths={[169, 337, 506]}
            sizes="168px"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
        <div className="absolute top-[152px] left-[63.4%] h-[429px] w-[25.35%]">
          <Artwork
            src="/images/layout/footer-pattern-purple"
            widths={[365, 730, 1094]}
            sizes="(min-width: 1440px) 365px, 26vw"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    </>
  );
}
