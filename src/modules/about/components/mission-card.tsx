import Image from "next/image";
import { missionContent } from "../about.content";

export function MissionCard() {
  return (
    <div className="relative isolate flex flex-col gap-5 overflow-clip bg-[#101010] p-6 lg:min-h-[443.5px] lg:justify-between lg:gap-10 lg:pt-[33px] lg:pr-[43px] lg:pb-[57px] lg:pl-9">
      <Image
        src="/images/home/paper-texture.webp"
        alt=""
        fill
        sizes="(min-width: 1280px) 1217px, (min-width: 768px) 95vw, 1px"
        loading="eager"
        className="-z-10 object-cover opacity-10 mix-blend-color-burn max-md:hidden"
      />
      {/* The white behind it is part of the blend. */}
      <div className="absolute top-0 left-0 -z-10 w-[768px] bg-white mix-blend-color-burn md:hidden">
        <Image
          src="/images/about/mission-paper.webp"
          alt=""
          width={1920}
          height={1100}
          sizes="(min-width: 768px) 1px, 768px"
          loading="eager"
          className="w-full opacity-10"
        />
      </div>
      <Image
        src="/images/about/mark.svg"
        alt=""
        width={445}
        height={445}
        unoptimized
        className="absolute -top-[60px] -right-[77px] -z-10 max-w-none opacity-3 max-lg:hidden"
      />
      <p className="max-w-[562px] text-lg leading-7 text-white/85 lg:text-[22px] lg:leading-[29px]">
        {missionContent.statement}
      </p>
      <div>
        <p className="text-sm leading-5 text-white/55 lg:text-lg lg:leading-[23px]">
          {missionContent.mission}
        </p>
        <div className="mt-[19px] dash-x-fit text-white/25 [--dash-length:6px] [--dash-period:8px] lg:mt-3.5" />
      </div>
    </div>
  );
}
