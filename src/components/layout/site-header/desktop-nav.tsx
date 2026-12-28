"use client";

import Link from "next/link";
import { MinusIcon, PlusIcon } from "@/components/ui/icons";
import { mainNavigation } from "@/config/navigation";
import { NavMenuPanel } from "./nav-menu-panel";
import { useNavMenu } from "./use-nav-menu";

const itemStyles =
  "flex h-[17px] items-center gap-2.5 type-label tracking-[0.05em] text-white hover:text-lilac-bright";

export function DesktopNav() {
  const { navRef, openLabel, open, close, closeSoon } = useNavMenu();

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className="mr-auto ml-[46px] hidden lg:block"
    >
      <ul className="flex gap-6 xl:gap-[33px]">
        {mainNavigation.map((entry) => {
          const isOpen = openLabel === entry.label;
          const panelId = `menu-${entry.label.toLowerCase()}`;
          const ToggleIcon = isOpen ? MinusIcon : PlusIcon;

          return (
            <li
              key={entry.label}
              className="relative pl-[13px]"
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                if ("tiles" in entry) open(entry.label);
                else close();
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") closeSoon();
              }}
              onBlur={(event) => {
                // Safari gives no target when a button is clicked, so ignore those.
                const next = event.relatedTarget;
                if (next && !event.currentTarget.contains(next)) close();
              }}
            >
              <span className="absolute inset-y-0 left-0 dash-y-fit text-[#33333c] [--dash-length:4.25px] [--dash-period:8.5px]" />
              {"tiles" in entry ? (
                <>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className={`tap-area ${itemStyles}`}
                    onClick={(event) => {
                      // Hovering has already opened it for a mouse, so only
                      // the keyboard and touch screens can close it here.
                      const isMouse =
                        event.detail > 0 &&
                        window.matchMedia("(hover: hover)").matches;
                      if (isOpen && !isMouse) close();
                      else open(entry.label);
                    }}
                  >
                    {entry.label}
                    <ToggleIcon className="size-2.5" />
                  </button>
                  <NavMenuPanel
                    id={panelId}
                    menu={entry}
                    isOpen={isOpen}
                    onNavigate={close}
                  />
                </>
              ) : (
                <Link
                  href={entry.href}
                  prefetch={false}
                  className={`tap-area ${itemStyles}`}
                >
                  {entry.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
