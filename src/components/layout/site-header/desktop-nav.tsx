"use client";

import Link from "next/link";
import { PlusMinusIcon } from "@/components/ui/icons";
import { mainNavigation } from "@/config/navigation";
import { NavMenuFrame, NavMenuPanel } from "./nav-menu-panel";
import { useNavMenu } from "./use-nav-menu";

const itemStyles =
  "flex h-[17px] items-center gap-2.5 type-label tracking-[0.05em] text-white transition-colors duration-200 ease-out hover:text-lilac-bright";

export function DesktopNav() {
  const menu = useNavMenu();
  const { navRef, openLabel, shownLabel, open, close, closeSoon } = menu;
  const shownIndex = mainNavigation.findIndex(
    ({ label }) => label === shownLabel,
  );
  const shown = mainNavigation[shownIndex];
  const box = {
    isAnyOpen: openLabel !== null,
    isSwitching: menu.isSwitching,
    x: menu.x,
    tiles: shown && "tiles" in shown ? shown.tiles.length : 0,
  };

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className="relative mr-auto ml-[46px] hidden [--tile:184px] lg:block xl:[--tile:208px]"
    >
      <NavMenuFrame {...box} />
      <ul className="flex gap-6 xl:gap-[33px]">
        {mainNavigation.map((entry, index) => {
          const isOpen = openLabel === entry.label;
          const panelId = `menu-${entry.label.toLowerCase()}`;

          return (
            <li
              key={entry.label}
              className="pl-[13px]"
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                if ("tiles" in entry) open(entry.label, event.currentTarget);
                else close();
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") closeSoon();
              }}
              onBlur={(event) => {
                // Safari gives no target when a button is clicked, so ignore those.
                const next = event.relatedTarget;
                if (!isOpen || !next) return;
                if (!event.currentTarget.contains(next)) close();
              }}
            >
              <span className="absolute inset-y-0 -ml-[13px] dash-y-fit text-[#33333c] [--dash-length:4.25px] [--dash-period:8.5px]" />
              {"tiles" in entry ? (
                <>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className={`group tap-area ${itemStyles}`}
                    onClick={(event) => {
                      // Hovering has already opened it for a mouse, so only
                      // the keyboard and touch screens can close it here.
                      const isMouse =
                        event.detail > 0 &&
                        window.matchMedia("(hover: hover)").matches;
                      if (isOpen && !isMouse) close();
                      else
                        open(entry.label, event.currentTarget.closest("li")!);
                    }}
                  >
                    {entry.label}
                    <PlusMinusIcon className="size-2.5" />
                  </button>
                  <NavMenuPanel
                    id={panelId}
                    menu={entry}
                    isOpen={isOpen}
                    offset={Math.sign(index - shownIndex)}
                    {...box}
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
