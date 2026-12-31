import Link from "next/link";
import { RequestForm } from "@/components/forms/request-form";
import { Artwork } from "@/components/ui/artwork";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";
import { demoContent } from "./demo.content";

export function DemoPage() {
  const { title, privacy, privacyLink } = demoContent;

  return (
    <section
      aria-labelledby="demo-title"
      className="relative flex-1 pt-[92px] pb-10 lg:pt-[147.84px] lg:pb-[65.16px]"
    >
      <Container className="lg:grid lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:justify-between lg:gap-x-10 xl:grid-cols-[453px_607px]">
        <h1
          id="demo-title"
          className="relative type-page-title text-[40px] leading-[1.1] tracking-[-0.03em] lg:text-[60px] lg:leading-[1.1]"
        >
          {title[0]} <br />
          {title[1]}
        </h1>
        <div className="relative mt-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-[5px] lg:pl-[13px]">
          <div
            aria-hidden="true"
            className="absolute top-[3px] bottom-0 left-0 dash-y-fit text-white/25 [--dash-length:6.03px] [--dash-period:8.04px] max-lg:hidden"
          />
          <div className="max-w-[594px] max-lg:[&_[type=submit]>span]:pr-[11px]">
            <RequestForm
              source="demo"
              look="boxed"
              submitLabel="Get demo"
              nextStep="to set up your demo"
              labelledBy="demo-title"
              sentClassName="lg:min-h-[598px]"
            />
          </div>
        </div>
        <p className="mt-6 type-body text-white/60 max-lg:max-w-[594px] lg:mt-[338px] lg:text-lg lg:leading-[23px]">
          {privacy}{" "}
          <Link
            href={routes.privacyPolicy}
            prefetch={false}
            className="transition-colors hover:text-white"
          >
            {privacyLink}
          </Link>
          .
        </p>
      </Container>
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-[calc(50%+2.5px)] h-2.5 overflow-hidden lg:left-[calc(50%-313px)] lg:h-[39px]"
      >
        <Artwork
          src="/images/demo/footer-pattern-mobile"
          widths={[152, 304, 456, 608]}
          width={152}
          height={10}
          className="max-w-none lg:hidden"
        />
        <Artwork
          src="/images/demo/footer-pattern"
          widths={[208, 416, 624, 832]}
          width={208}
          height={39}
          className="max-w-none max-lg:hidden"
        />
      </div>
    </section>
  );
}
