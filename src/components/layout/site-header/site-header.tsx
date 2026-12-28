import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { routes } from "@/config/routes";
import { DesktopNav } from "./desktop-nav";
import { HeaderBar } from "./header-bar";
import { MobileMenu } from "./mobile-menu";

/** Sits on top of the page's first section, which leaves room for it. */
export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <HeaderBar>
        <Link href={routes.home} className="tap-area block shrink-0">
          <Logo className="h-6 w-auto lg:h-[31.889px]" />
        </Link>
        <DesktopNav />
        <ButtonLink href={routes.bookDemo} className="max-lg:hidden">
          Get demo
        </ButtonLink>
        <MobileMenu />
      </HeaderBar>
    </header>
  );
}
