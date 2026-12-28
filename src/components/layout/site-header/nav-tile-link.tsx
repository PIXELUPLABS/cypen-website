import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { NavTile } from "@/types/navigation";

type NavTileLinkProps = {
  tile: NavTile;
  isActive: boolean;
  onActivate: () => void;
  onNavigate: () => void;
};

const fade = "transition-opacity duration-150 ease-out";

/** One tile in a header menu. */
export function NavTileLink({
  tile,
  isActive,
  onActivate,
  onNavigate,
}: NavTileLinkProps) {
  const shownWhenActive = `${fade} ${isActive ? "" : "opacity-0"}`;

  return (
    <Link
      href={tile.href}
      prefetch={false}
      onClick={onNavigate}
      onPointerEnter={onActivate}
      onFocus={onActivate}
      className={`relative flex h-[102px] w-[184px] items-end gap-2 p-4 pr-[17px] transition-colors duration-150 ease-out focus-visible:-outline-offset-2 xl:w-[208px] ${isActive ? "bg-violet-surface" : "bg-panel"}`}
    >
      <span
        className={`absolute inset-x-0 top-0 h-0.5 bg-lilac ${shownWhenActive}`}
      />
      <span className="absolute inset-y-0 right-0 dash-y-fit text-white/20 [--dash-length:5.9px] [--dash-period:calc(102px/13)]" />
      <Image
        src={`/icons/nav/${tile.icon}.svg`}
        alt=""
        width={20}
        height={20}
        className={`absolute top-3 left-4 size-[19.5px] ${fade} ${isActive ? "opacity-90" : "opacity-50"}`}
      />
      <span
        className={`flex-1 text-sm leading-[18px] tracking-[-0.02em] transition-colors duration-150 ease-out ${isActive ? "text-white" : "text-white/70"}`}
      >
        {tile.label}
      </span>
      <ArrowRightIcon
        className={`mb-[3.5px] size-[15px] shrink-0 text-[#d6b4e4] ${shownWhenActive}`}
      />
    </Link>
  );
}
