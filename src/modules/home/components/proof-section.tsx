import { Artwork } from "@/components/ui/artwork";
import { Container } from "@/components/ui/container";
import { proofContent } from "../home.content";
import { FindingCard } from "./finding-card";
import { GoogleLogo } from "./google-logo";

export function ProofSection() {
  return (
    <section
      aria-label="Proof: an exposure found at Google"
      className="relative overflow-clip bg-ink-mobile lg:bg-ink"
    >
      <div className="absolute inset-x-0 top-0 h-[86px] overflow-clip bg-cover lg:h-[195px]">
        <Artwork
          src="/images/home/proof-texture-mobile"
          widths={[1179]}
          width={393}
          height={87}
          className="absolute top-[-0.3px] w-full opacity-8 lg:hidden"
        />
        <Artwork
          src="/images/home/proof-texture"
          widths={[1440, 2160, 2880, 4320]}
          sizes="(min-width: 1440px) 100vw, 1440px"
          className="absolute inset-0 size-full object-cover max-lg:hidden"
        />
        <div className="absolute inset-0 bg-ink/35" />
      </div>

      <Container className="relative pb-16 lg:grid lg:grid-cols-[minmax(0,673px)_497px] lg:gap-[clamp(40px,9.86vw,142px)] lg:pb-[63.5px]">
        <div className="flex flex-col lg:justify-between lg:pt-[99px]">
          <p className="hidden max-w-[413px] type-title text-[27px] leading-[1.2] text-white/60 lg:block">
            {proofContent.statement}
          </p>
          <div>
            <GoogleLogo className="-ml-1 h-10 w-auto max-lg:mt-[34px] lg:ml-0 lg:h-[47.78px]" />
            <p className="mt-[60px] type-title text-xl leading-7 text-white/60 max-lg:font-sans max-lg:font-normal max-lg:tracking-[-0.02em] md:max-w-[560px] lg:mt-[79px] lg:max-w-none lg:text-[22px] lg:leading-[1.2]">
              Cypen{" "}
              <span className="text-white">
                uncovered an exposure in Google’s attack surface
              </span>
              , after a system change put previously protected data at risk.
            </p>
            <p className="mt-6 text-sm leading-5 tracking-[-0.02em] text-white/60 lg:mt-9 lg:text-base lg:leading-6">
              Google <span className="text-green">fixed</span> the issue after
              our <span className="text-white">VRP report.</span>
            </p>
          </div>
        </div>

        <div className="mt-6 lg:mt-0 lg:pt-[147px]">
          <FindingCard finding={proofContent.finding} />
        </div>
      </Container>
    </section>
  );
}
