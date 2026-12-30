import Image from "next/image";
import { assetProfile } from "../attack-surface.content";

const dot = "size-[8px] rounded-full border-[1.1px] border-white/35";

/** The login page of the example app. */
function Screenshot() {
  return (
    <div className="relative shrink-0 border border-white/10 bg-[#141414] max-md:mt-[0.8px] max-md:ml-[0.5px] max-md:h-[215.2px] max-md:w-[calc(100%+3px)] max-md:max-w-[280px] md:h-[227.4px] md:w-[295.7px] md:max-w-none">
      <p className="flex h-[24.3px] items-center border-b border-white/10 bg-[#1b1b1b] pl-2 font-paper text-[7.5px] text-white/45 uppercase md:h-[25.7px] md:text-[7.9px]">
        {assetProfile.screenshot}
      </p>
      <div className="mx-auto flex w-[62.3%] flex-col items-center md:w-[61.9%]">
        <span className="mt-[29.6px] h-[10.8px] w-[74.5%] bg-white/50 md:mt-[31.6px] md:h-[11.4px]" />
        <span className="mt-[31.4px] h-[23.4px] w-full border border-white/12 md:mt-[33.2px] md:h-[24.7px]" />
        <span className="mt-[8.4px] h-[23.4px] w-full border border-white/12 md:mt-[8.9px] md:h-[24.7px]" />
        <span className="mt-[12.5px] flex h-[26.2px] w-full items-center justify-center bg-lilac/80 text-[9.7px] font-medium tracking-[-0.02em] text-[#2a0640] max-md:pt-[2px] max-md:pr-[1.5px] md:mt-[13.7px] md:h-[27.7px] md:text-[10.2px]">
          {assetProfile.signIn}
        </span>
      </div>
    </div>
  );
}

/** An example of what Cypen knows about one asset. Runs off the card. */
export function AssetProfile({ className = "" }: { className?: string }) {
  const { title, domain, tag, risk, details, reasonTitle, reason } =
    assetProfile;

  return (
    <div
      className={`relative overflow-hidden border border-white/22 bg-ink-mobile ${className}`}
    >
      <Image
        src="/images/attack-surface/window-edge.webp"
        alt=""
        width={15}
        height={1148}
        className="absolute top-[36.6px] -left-px h-[418.6px] w-[4.9px] max-xl:hidden"
      />
      <div className="flex h-[37px] items-center border-b border-white/14 bg-[#121212] pl-4 xl:h-[36.4px] xl:pl-[14.8px]">
        <div aria-hidden="true" className="flex gap-[5.7px]">
          <span className={dot} />
          <span className={`${dot} bg-white/25`} />
          <span className={`${dot} bg-white/25`} />
        </div>
        <p className="ml-[17px] font-paper text-[10.2px] text-white/60 uppercase max-md:relative max-md:top-px">
          {title}
        </p>
      </div>
      <div className="pt-5 pr-6 pb-6 pl-4 md:px-[26.2px] md:pt-[23.4px]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-3 md:gap-x-[14px]">
          <h3 className="w-full text-[20.5px] leading-[31px] tracking-[-0.02em] md:relative md:top-[1.5px] md:w-auto md:leading-[30.7px]">
            {domain}
          </h3>
          <p className="border border-white/10 bg-control px-2 pt-[4.7px] pb-[3.3px] font-paper text-[11.9px] leading-[15.8px] tracking-[-0.02em] text-white/70 uppercase md:relative md:top-[1.5px] md:py-1">
            {tag}
          </p>
          <p className="flex items-center gap-[7.2px] border border-orange-muted/30 bg-[#3a220e] px-[8.7px] pt-[7.2px] pb-[5.5px] font-mono text-[9px] leading-[11.6px] tracking-[0.06em] text-orange-light shadow-[0_0_2px_rgb(192_117_47/0.45)] md:ml-auto md:gap-[9.1px] md:px-[11.4px] md:py-2 md:text-[11.4px] md:leading-[14.8px]">
            <span className="size-[5.4px] bg-orange-muted md:size-[6.8px]" />
            {risk}
          </p>
        </div>
        <div className="mt-4 flex flex-col gap-4 md:mt-[24.4px] md:flex-row md:gap-6 xl:gap-[46.2px]">
          <Screenshot />
          <dl className="grid flex-1 grid-cols-2 content-start gap-2 md:gap-[9.9px] md:pt-[0.5px]">
            {details.map(({ label, value }) => (
              <div
                key={label}
                className="min-w-0 border border-white/7 bg-[#111] py-[12px] pr-2 pl-3 md:py-[12px]"
              >
                <dt className="font-paper text-[9.1px] leading-[11px] text-white/45 uppercase">
                  {label}
                </dt>
                <dd className="mt-2 text-xs leading-4 tracking-[-0.02em] md:text-[14.8px] md:leading-[19px]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-5 md:-mx-[26.2px] md:mt-[18.1px] md:border-t md:border-white/10 md:px-[26.6px] md:pt-[29px]">
          <h4 className="font-paper text-[10px] leading-3 text-orange-light uppercase md:text-[10.2px]">
            <span aria-hidden="true" className="mr-[12px]">
              {"{ }"}
            </span>
            {reasonTitle}
          </h4>
          <p className="mt-2.5 text-sm leading-5 tracking-[-0.02em] text-white/75 md:mt-[12.9px] md:text-[14.8px]">
            {reason}
          </p>
        </div>
      </div>
    </div>
  );
}
