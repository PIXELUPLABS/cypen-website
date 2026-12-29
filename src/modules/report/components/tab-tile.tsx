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

/** Goes a little too far and comes back, like something light being lifted. */
const spring =
  "transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]";
const fade = "transition-[opacity,fill,stroke] duration-400 ease-out";

/** The dots light up from left to right, starting while the tile rises. */
const getDotDelay = (x: number) => `${Math.round(80 + (x - 44) * 4)}ms`;

type TabTileProps = { index: number; isSelected: boolean };

/**
 * The tile above a tab's name. It gives way while pressed. When selected it
 * lifts off its stack and its dots light up.
 */
export function TabTile({ index, isSelected }: TabTileProps) {
  return (
    <svg
      viewBox="0 0 145 112"
      aria-hidden="true"
      className="absolute top-0 left-0 h-28 w-[145px] transition-transform duration-150 ease-out group-active:translate-y-[3px]"
    >
      <g transform="translate(18 36)">
        <g className={`${spring} ${isSelected ? "translate-y-[7px]" : ""}`}>
          <path
            d={TILE}
            className={`${fade} ${isSelected ? "fill-[#141414] stroke-white/12" : "fill-[#121212] stroke-white/8"}`}
          />
        </g>
      </g>
      <g transform="translate(18 31)">
        <g className={`${spring} ${isSelected ? "translate-y-[6px]" : ""}`}>
          <path
            d={TILE}
            className={`${fade} ${isSelected ? "fill-[#161616] stroke-white/16" : "fill-[#171717] stroke-white/22"}`}
          />
        </g>
      </g>
      <path
        d="M18.5 42v16M126.5 42v16M72.5 69v16"
        strokeDasharray="2"
        strokeDashoffset="1"
        className={`stroke-lilac/60 transition-opacity ease-out ${isSelected ? "delay-200 duration-400 motion-reduce:delay-0" : "opacity-0 duration-100"}`}
      />
      <g className={`${spring} ${isSelected ? "-translate-y-4" : ""}`}>
        <path
          d={TILE}
          transform="translate(18 31)"
          className={`${fade} fill-[#1d1426] stroke-lilac ${isSelected ? "" : "opacity-0"}`}
        />
        <g className={`${fade} ${isSelected ? "" : "opacity-30"}`}>
          {tabGlyphs[index].map(([x, y, tone]) => (
            <ellipse
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              rx={3}
              ry={1.86}
              className={`origin-center transition-[fill,scale] [transform-box:fill-box] motion-reduce:delay-0! ${isSelected ? `duration-400 ease-[cubic-bezier(0.3,2.2,0.5,1)] ${selectedDots[tone]}` : `scale-[0.833] duration-300 ease-out ${dots[tone]}`}`}
              style={{
                transitionDelay: isSelected ? getDotDelay(x) : undefined,
              }}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
