import Image from "next/image";
import { EmailForm } from "@/components/forms/email-form";
import { Artwork } from "@/components/ui/artwork";
import { AsciiPlanet } from "@/components/ui/ascii-planet";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PlusIcon } from "@/components/ui/icons";

const content = {
  eyebrow: "Demo",
  title: "Get proof of what attackers can exploit.",
  lead: "Discover how Cypen",
  text: "continuously finds, validates and helps you fix vulnerabilities across your attack surface.",
};

/** Placed inside the 1440px frame. */
const pluses = [
  "top-[62px] left-[290px] size-[13px] text-[#ad78d7]",
  "top-[28.4px] right-[61px] h-[19px] w-[17px] text-rust",
  "top-[660px] right-[133px] h-[31.6px] w-[17px] text-rust",
];

type DemoSectionProps = {
  /** The page it is on, sent with the request. */
  source: string;
};

/** Closes a page with a request for a demo. */
export function DemoSection({ source }: DemoSectionProps) {
  const { eyebrow, title, lead, text } = content;

  return (
    <section
      aria-labelledby="demo-title"
      className="relative isolate overflow-clip bg-black px-6 pt-14 pb-10 md:px-8 lg:pt-28 lg:pr-6 lg:pb-8 lg:pl-8"
    >
      <Artwork
        src="/images/about/demo-pattern-mobile"
        widths={[1179, 1572]}
        sizes="100vw"
        className="absolute inset-0 -z-10 size-full object-cover object-top lg:hidden"
      />
      <Artwork
        src="/images/about/demo-pattern"
        widths={[1440, 2880, 4305]}
        sizes="(min-width: 1440px) 100vw, 1440px"
        className="absolute inset-0 -z-10 size-full object-cover object-right-top max-lg:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 -z-10 w-full max-w-[1440px] -translate-x-1/2 max-lg:hidden"
      >
        {pluses.map((position) => (
          <PlusIcon
            key={position}
            preserveAspectRatio="none"
            className={`absolute ${position}`}
          />
        ))}
      </div>

      <div className="relative isolate mx-auto max-w-[1384px] overflow-clip bg-[#101010] px-6 pt-6 pb-8 [--cut:56px] [clip-path:polygon(0_0,calc(100%-var(--cut))_0,100%_var(--cut),100%_100%,0_100%)] lg:min-h-[520px] lg:px-[26px] lg:pt-[57.8px] lg:[--cut:168.5px]">
        <Image
          src="/images/home/paper-texture.webp"
          alt=""
          fill
          sizes="(min-width: 1440px) 1384px, (min-width: 1024px) 96vw, 1px"
          className="-z-10 scale-[1.17] object-cover opacity-10 mix-blend-color-burn max-lg:hidden"
        />
        <AsciiPlanet className="absolute top-[-46.1px] left-[759.5px] -z-10 opacity-45 max-lg:hidden" />
        <Eyebrow className="max-lg:w-[50.1px] max-lg:[--brace-end:0px]">
          {eyebrow}
        </Eyebrow>
        <h2
          id="demo-title"
          className="mt-5 max-w-[760px] type-page-title text-[32px] leading-[1.11] text-display max-lg:leading-[36px] lg:mt-[22px] lg:text-[60px] lg:leading-[1.1]"
        >
          {title}
        </h2>
        <p className="relative mt-5 max-w-[666px] leading-6 text-white/40 max-lg:top-px lg:mt-3.5 lg:text-lg lg:leading-[1.35]">
          <span className="text-white">{lead}</span> {text}
        </p>
        <EmailForm
          source={source}
          fieldWidth={300}
          className="mt-10 md:max-w-[457px] lg:mt-[83px] lg:max-w-none"
        />
      </div>
    </section>
  );
}
