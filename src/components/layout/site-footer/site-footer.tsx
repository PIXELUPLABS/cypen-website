import Link from "next/link";
import { EmailForm } from "@/components/forms/email-form";
import { LogoLarge } from "@/components/ui/logo-large";
import { footerNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { FooterArt } from "./footer-art";
import { FooterGame } from "./footer-game";

export function SiteFooter() {
  return (
    <footer className="relative overflow-clip bg-ink-mobile lg:bg-ink">
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-16 md:px-8 lg:min-h-[966px] lg:gap-0 lg:pt-0 lg:pb-[44px]">
        <FooterGame />
        <FooterArt />

        {/* Leaves room for the game and the pictures. */}
        <div className="hidden h-[357px] shrink-0 lg:block" />

        <nav
          aria-label="Footer"
          className="relative flex max-w-[329px] flex-wrap justify-between gap-y-8 md:max-w-none md:flex-nowrap lg:mt-[52px] lg:w-[56%]"
        >
          {footerNavigation.map((group) => (
            <div
              key={group.label}
              className="flex flex-col gap-[18px] max-[345px]:nth-4:ml-4 max-md:nth-4:min-w-[116px] max-md:nth-5:mr-auto lg:gap-8 max-md:nth-2:[&>ul]:max-w-24"
            >
              <h2 className="flex h-[19px] w-fit items-center bg-white/10 pr-[calc(5px-0.13em)] pl-[5px] font-paper text-xs leading-none font-medium tracking-[0.13em] text-white/70 uppercase md:mr-[0.13em]">
                {group.label}
              </h2>
              <ul className="flex max-w-[101px] flex-col gap-3 text-xs leading-4 tracking-[-0.02em] text-white/80">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      prefetch={false}
                      className="tap-area inline-block transition-colors after:-inset-y-1.5 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="relative flex flex-col-reverse gap-10 max-lg:mt-[60px] lg:mt-auto lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="flex flex-col gap-4 lg:w-[51.4%] lg:gap-[18px]">
            <LogoLarge className="h-auto w-[295px] max-w-full lg:w-full" />
            <p className="max-w-[282px] text-xs leading-4 font-medium tracking-[0.13em] text-white/50 lg:max-w-none">
              © 2026 {siteConfig.legalName}. All rights reserved.
            </p>
          </div>
          <EmailForm
            source="footer"
            // On phones the message under the form may be wider than the field.
            className="w-full max-w-[315px] md:max-w-[457px] lg:mr-[7px] lg:mb-[3px] lg:w-[31.8vw] max-md:[&>[role=alert]]:w-[calc(100vw-48px)]"
            fieldWidth="full"
          />
        </div>
      </div>
    </footer>
  );
}
