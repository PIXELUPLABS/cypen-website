import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";
import { DemoForm } from "./components/demo-form";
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
          className="type-page-title text-[40px] leading-[1.1] tracking-[calc(-0.03em+var(--display-tracking-offset))] lg:text-[60px] lg:leading-[1.1]"
        >
          {title[0]} <br />
          {title[1]}
        </h1>
        <DemoForm className="mt-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-[5px]" />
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
        <Image
          src="/images/demo/footer-art.webp"
          alt=""
          width={832}
          height={156}
          sizes="(min-width: 1024px) 208px, 152px"
          className="h-auto w-[152px] max-w-none lg:w-[208px]"
        />
      </div>
    </section>
  );
}
