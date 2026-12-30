"use client";

import Image from "next/image";
import { type CSSProperties, useState } from "react";
import type { NavMenu } from "@/types/navigation";
import { NavTileLink } from "./nav-tile-link";

type NavMenuBox = {
  isAnyOpen: boolean;
  /** Going straight from one open menu to another. */
  isSwitching: boolean;
  x: number;
  /** How many tiles wide it is. */
  tiles: number;
};

/** Below the header item, as wide as the tiles and the artwork of the menu. */
const place = "absolute top-full ";

/**
 * Moves with `left`, not `translate`, so both edges stay in step: the width
 * can't be animated on the graphics card.
 */
function getPlace({ x, tiles }: NavMenuBox): CSSProperties {
  return { left: x, width: `calc(var(--tile) * ${tiles} + 114px)` };
}

/** Opens downwards. From one menu to another it glides and changes its width. */
function getMotion({ isAnyOpen, isSwitching }: NavMenuBox) {
  const moves = isSwitching
    ? "transition-[clip-path,opacity,visibility,left,width]"
    : "transition-[clip-path,opacity,visibility]";
  const state = isAnyOpen
    ? "[clip-path:inset(0)]"
    : "invisible opacity-0 [clip-path:inset(0_0_100%)]";
  return `${moves} ${state} duration-350 ease-glide`;
}

/** The box behind every menu. There is one, so it can move between them. */
export function NavMenuFrame(box: NavMenuBox) {
  return (
    <div
      className={`${place} mt-[21.5px] h-[104px] border border-white/16 bg-panel ${getMotion(box)}`}
      style={getPlace(box)}
    />
  );
}

type NavMenuPanelProps = NavMenuBox & {
  id: string;
  menu: NavMenu;
  isOpen: boolean;
  /** -1 left of the menu on show, 0 for that menu itself, 1 right of it. */
  offset: number;
  onNavigate: () => void;
};

/**
 * The tiles under a header menu. None is highlighted until one is pointed at
 * or focused. The highlight fades in there, and glides from tile to tile.
 */
export function NavMenuPanel({
  id,
  menu,
  isOpen,
  offset,
  onNavigate,
  ...box
}: NavMenuPanelProps) {
  const [highlight, setHighlight] = useState({
    /** Stays after leaving, so it fades out where it was. */
    index: 0,
    isShown: false,
    glides: false,
  });
  const activate = (index: number) =>
    setHighlight(({ isShown }) => ({ index, isShown: true, glides: isShown }));
  const clear = () => setHighlight((last) => ({ ...last, isShown: false }));
  const fade = box.isSwitching
    ? `transition-[opacity,visibility,translate] ease-glide ${offset === 0 ? "duration-350" : "duration-250"}`
    : "";
  const look = offset === 0 ? "" : "invisible opacity-0";
  const slide = ["-translate-x-16", "", "translate-x-16"][offset + 1];

  return (
    <>
      {/* Keeps the menu open while the mouse travels down from the header. */}
      {isOpen && (
        <div className={`${place} h-[125.5px]`} style={getPlace(box)} />
      )}
      <div
        id={id}
        className={`${place} mt-[21.5px] h-[104px] overflow-clip border border-transparent ${getMotion(box)} ${isOpen ? "" : "pointer-events-none"}`}
        style={getPlace(box)}
      >
        <div className={`relative w-max ${fade} ${look} ${slide}`}>
          <div
            className={`absolute inset-y-0 left-0 w-(--tile) border-t-2 border-lilac bg-violet-surface ease-glide ${highlight.glides ? "transition-[translate,opacity] duration-300" : "transition-opacity duration-200"} ${highlight.isShown ? "" : "opacity-0"}`}
            style={{ translate: `${highlight.index * 100}%` }}
          />
          <ul
            className="relative flex"
            onPointerLeave={clear}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) clear();
            }}
          >
            {menu.tiles.map((tile, index) => (
              <li key={tile.label}>
                <NavTileLink
                  tile={tile}
                  isActive={highlight.isShown && index === highlight.index}
                  onActivate={() => activate(index)}
                  onNavigate={() => {
                    clear();
                    onNavigate();
                  }}
                />
              </li>
            ))}
          </ul>
        </div>
        {/* Exported at four times its size; resizing it again would blur it. */}
        <Image
          src={`/images/nav/${menu.art}.webp`}
          alt=""
          width={112}
          height={102}
          unoptimized
          className={`absolute top-0 right-0 h-[102px] w-28 max-w-none ${fade} ${look}`}
        />
      </div>
    </>
  );
}
