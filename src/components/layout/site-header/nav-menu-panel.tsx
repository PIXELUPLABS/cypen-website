"use client";

import Image from "next/image";
import { useState } from "react";
import type { NavMenu } from "@/types/navigation";
import { NavTileLink } from "./nav-tile-link";

type NavMenuPanelProps = {
  id: string;
  menu: NavMenu;
  isOpen: boolean;
  onNavigate: () => void;
};

/**
 * The tiles under a header menu. The first is highlighted until another one is
 * pointed at or focused. The clear strip above it keeps the menu open while the
 * mouse travels down from the header.
 */
export function NavMenuPanel({
  id,
  menu,
  isOpen,
  onNavigate,
}: NavMenuPanelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reset = () => setActiveIndex(0);

  return (
    <div
      id={id}
      onPointerLeave={reset}
      onBlur={reset}
      className={`absolute top-full -left-[3.5px] mt-[21.5px] flex border border-white/16 bg-panel transition-[opacity,visibility] duration-200 ease-out before:absolute before:inset-x-0 before:bottom-full before:h-[22.5px] ${isOpen ? "" : "invisible opacity-0"}`}
    >
      <ul className="flex">
        {menu.tiles.map((tile, index) => (
          <li key={tile.label}>
            <NavTileLink
              tile={tile}
              isActive={index === activeIndex}
              onActivate={() => setActiveIndex(index)}
              onNavigate={onNavigate}
            />
          </li>
        ))}
      </ul>
      {/* Exported at four times its size; resizing it again would blur it. */}
      <Image
        src={`/images/nav/${menu.art}.webp`}
        alt=""
        width={112}
        height={102}
        unoptimized
        className="h-[102px] w-28 max-w-none"
      />
    </div>
  );
}
