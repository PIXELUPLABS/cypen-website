"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { CloseIcon, MinusIcon, PlusIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { mainNavigation } from "@/config/navigation";
import { routes } from "@/config/routes";
import { useMenuDialog } from "./use-menu-dialog";

const rowStyles =
  "flex w-full items-center justify-between py-5 font-paper text-lg leading-[1.2] font-medium tracking-[-0.02em] text-white uppercase";

export function MobileMenu() {
  const pathname = usePathname();
  const { dialogRef, open, close } = useMenuDialog();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label="Open menu"
        onClick={open}
        className="tap-area flex h-7 w-6 flex-col justify-center gap-2 after:-inset-x-2.5"
      >
        <span className="h-0.5 w-full bg-white" />
        <span className="h-0.5 w-full bg-white" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ink px-6 pt-6 pb-10 text-white open:flex open:flex-col open:justify-between open:gap-10 md:px-8"
      >
        <div className="flex flex-col gap-10">
          <div className="flex items-center justify-between">
            <Link href={routes.home} onClick={close} className="tap-area block">
              <Logo className="h-6 w-auto" />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="tap-area after:-inset-x-2.5"
            >
              <CloseIcon className="h-7 w-6" />
            </button>
          </div>

          <nav aria-label="Main">
            <ul>
              {mainNavigation.map((entry) => (
                <li key={entry.label} className="group/entry">
                  <div className="dash-x text-white/25 group-first/entry:invisible" />
                  {"tiles" in entry ? (
                    <details name="mobile-menu" className="group">
                      <summary
                        className={`${rowStyles} list-none [&::-webkit-details-marker]:hidden`}
                      >
                        {entry.label}
                        <PlusIcon className="size-3.5 group-open:hidden" />
                        <MinusIcon className="hidden size-3.5 group-open:block" />
                      </summary>
                      <ul className="pb-4 pl-2.5">
                        {entry.tiles.map((tile) => (
                          <li key={tile.label}>
                            <Link
                              href={tile.href}
                              prefetch={false}
                              onClick={close}
                              aria-current={
                                pathname === tile.href ? "page" : undefined
                              }
                              className="flex items-center gap-3 py-2.5 leading-6 tracking-[-0.02em] text-white/60 before:h-5 before:w-1 hover:text-white aria-[current=page]:text-white aria-[current=page]:before:bg-violet"
                            >
                              {tile.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link
                      href={entry.href}
                      prefetch={false}
                      onClick={close}
                      className={rowStyles}
                    >
                      {entry.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <ButtonLink href={routes.bookDemo} size="lg" onClick={close}>
          Get demo
        </ButtonLink>
      </dialog>
    </div>
  );
}
