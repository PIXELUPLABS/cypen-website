import { Artwork } from "@/components/ui/artwork";
import { assetProfile } from "../attack-surface.content";

const dot = "size-[8px] rounded-full border-[1.1px] border-white/35";

/** The login page of the example app. */
function Screenshot() {
  return (
    <div className="relative h-[227.4px] w-[295.7px] shrink-0 border border-white/10 bg-[#141414]">
      <p className="flex h-[25.7px] items-center border-b border-white/10 bg-[#1b1b1b] pt-[2.4px] pl-2 font-paper text-[7.9px] text-white/45 uppercase">
        {assetProfile.screenshot}
      </p>
      <div className="mx-auto flex w-[61.9%] flex-col items-center">
        <span className="mt-[31.6px] h-[11.4px] w-[74.5%] bg-white/50" />
        <span className="mt-[33.2px] h-[24.7px] w-full border border-white/12" />
        <span className="mt-[8.9px] h-[24.7px] w-full border border-white/12" />
        <span className="mt-[13.7px] flex h-[27.7px] w-full items-center justify-center bg-lilac/80 text-[10.2px] font-medium tracking-[-0.02em] text-[#2a0640]">
          {assetProfile.signIn}
        </span>
      </div>
    </div>
  );
}

/**
 * An example of what Cypen knows about one asset. Runs off the card. Phones
 * show the desktop window scaled down, in steps so it always reaches the edge.
 */
export function AssetProfile({ className = "" }: { className?: string }) {
  const { title, domain, tag, risk, details, reasonTitle, reason } =
    assetProfile;

  return (
    <div
      className={`[--scale:0.4352] max-md:h-[calc(455px*var(--scale))] min-[457px]:[--scale:0.641] sm:[--scale:0.8] ${className}`}
    >
      <div className="relative h-full overflow-hidden border border-white/22 bg-ink-mobile max-md:h-[455px] max-md:w-[882.4px] max-md:origin-top-left max-md:scale-(--scale)">
        <Artwork
          src="/images/attack-surface/window-pattern"
          widths={[5, 10, 15, 20]}
          width={5}
          height={419}
          className="absolute top-[36.6px] -left-px h-[419px] w-[5px] max-w-none max-xl:hidden"
        />
        <Artwork
          src="/images/attack-surface/window-pattern-mobile"
          widths={[9]}
          width={9}
          height={726}
          className="absolute top-[36.9px] -left-px h-[417.1px] w-[5.17px] max-w-none md:hidden"
        />
        <div className="flex h-[36.4px] items-center border-b border-white/14 bg-[#121212] pl-[14.8px] md:max-xl:h-[37px] md:max-xl:pl-4">
          <div aria-hidden="true" className="flex gap-[5.7px]">
            <span className={dot} />
            <span className={`${dot} bg-white/25`} />
            <span className={`${dot} bg-white/25`} />
          </div>
          <p className="ml-[17px] font-paper text-[10.2px] text-white/60 uppercase">
            {title}
          </p>
        </div>
        <div className="px-[26.2px] pt-[23.4px] pb-6">
          <div className="flex flex-wrap items-center gap-x-[14px] gap-y-3">
            <h3 className="relative top-[1.5px] text-[20.5px] leading-[30.7px] tracking-[-0.02em] xl:top-[2.8px]">
              {domain}
            </h3>
            <p className="relative top-[1.5px] border border-white/10 bg-control px-2 py-1 font-paper text-[11.9px] leading-[15.8px] tracking-[-0.02em] text-white/70 uppercase max-md:left-[1.8px] xl:top-[2.8px] xl:left-[1.3px]">
              {tag}
            </p>
            <p className="ml-auto flex items-center gap-[9.1px] border border-orange-muted/30 bg-[#3a220e] px-[11.4px] py-2 font-mono text-[11.4px] leading-[14.8px] tracking-[0.06em] text-orange-light shadow-[0_0_2px_rgb(192_117_47/0.45)]">
              <span className="size-[6.8px] bg-orange-muted" />
              {risk}
            </p>
          </div>
          <div className="mt-[24.4px] flex gap-[46.2px] md:max-xl:gap-6">
            <Screenshot />
            <dl className="grid flex-1 grid-cols-2 content-start gap-[9.9px] pt-[0.5px]">
              {details.map(({ label, value }) => (
                <div
                  key={label}
                  className="min-w-0 border border-white/7 bg-[#111] py-[12px] pr-2 pl-3"
                >
                  <dt className="font-paper text-[9.1px] leading-[11px] text-white/45 uppercase">
                    {label}
                  </dt>
                  <dd className="mt-2 text-[14.8px] leading-[19px] tracking-[-0.02em]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="-mx-[26.2px] mt-[18.1px] border-t border-white/10 px-[26.6px] pt-[29px]">
            <h4 className="font-paper text-[10.2px] leading-3 text-orange-light uppercase">
              <span aria-hidden="true" className="mr-[12px]">
                {"{ }"}
              </span>
              {reasonTitle}
            </h4>
            <p className="mt-[12.9px] text-[14.8px] leading-5 tracking-[-0.02em] text-white/75">
              {reason}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
