import { tabGlyphs, type DotTone } from "./tab-glyphs.data";

const TILE = "M54.5 .5 108 27.5 54.5 54.5 1 27.5Z";

const selectedDots: Record<DotTone, string> = {
  bright: "fill-lilac-bright",
  mid: "fill-lilac-bright",
  dim: "fill-[#3a2f44]",
  faint: "fill-[#3a2f44]",
  accent: "fill-[#f0a35e]",
};

const dots: Record<DotTone, string> = {
  bright: "fill-[#e6e6e6]",
  mid: "fill-[#b8b8b8]",
  dim: "fill-[#808080]",
  faint: "fill-[#3d3d3d]",
  accent: "fill-[#e6e6e6]",
};

type TabTileProps = { index: number; isSelected: boolean };

/** The tile above a tab's name. It lifts off its stack when selected. */
export function TabTile({ index, isSelected }: TabTileProps) {
  const layer =
    "transition-[transform,opacity,fill,stroke] duration-400 ease-out";

  return (
    <svg
      viewBox="0 0 145 112"
      aria-hidden="true"
      className="absolute top-0 left-0 h-28 w-[145px]"
    >
      <g transform="translate(18 36)">
        <path
          d={TILE}
          className={`${layer} stroke-white/8 ${isSelected ? "translate-y-[7px] fill-[#141414] stroke-white/12" : "fill-[#121212]"}`}
        />
      </g>
      <g transform="translate(18 31)">
        <path
          d={TILE}
          className={`${layer} ${isSelected ? "translate-y-[6px] fill-[#161616] stroke-white/16" : "fill-[#171717] stroke-white/22"}`}
        />
      </g>
      <path
        d="M18.5 42v16M126.5 42v16M72.5 69v16"
        strokeDasharray="2"
        strokeDashoffset="1"
        className={`${layer} stroke-lilac/60 ${isSelected ? "" : "opacity-0"}`}
      />
      <g className={`${layer} ${isSelected ? "-translate-y-4" : ""}`}>
        <path
          d={TILE}
          transform="translate(18 31)"
          className={`${layer} fill-[#1d1426] stroke-lilac ${isSelected ? "" : "opacity-0"}`}
        />
        <g className={`${layer} ${isSelected ? "" : "opacity-30"}`}>
          {tabGlyphs[index].map(([x, y, tone]) => (
            <ellipse
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              rx={isSelected ? 3 : 2.5}
              ry={isSelected ? 1.86 : 1.55}
              className={`transition-[fill] duration-400 ease-out ${isSelected ? selectedDots[tone] : dots[tone]}`}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
