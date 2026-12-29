import { Ascii404 } from "./ascii-404";
import { tallArt, wideArt } from "./ascii-404.data";

type PixelIcon = {
  icon: string;
  color: string;
  /** The top left corner in the design, in pixels. */
  x: number;
  y: number;
};

const wideIcons: readonly PixelIcon[] = [
  { icon: "how-cypen-works", color: "text-lilac", x: 270, y: 154 },
  { icon: "safety-and-control", color: "text-orange-light", x: 60, y: 644 },
  { icon: "integrations", color: "text-green", x: 284, y: 804 },
  { icon: "validate-exposure", color: "text-green", x: 800, y: 84 },
  { icon: "map-attack-surface", color: "text-amber", x: 620, y: 794 },
  { icon: "sample-report", color: "text-lilac", x: 1270, y: 114 },
  { icon: "blog", color: "text-orange-light", x: 1060, y: 644 },
  { icon: "how-cypen-works", color: "text-green", x: 1256, y: 804 },
];

const tallIcons: readonly PixelIcon[] = [
  { icon: "how-cypen-works", color: "text-lilac", x: 78, y: 760 },
  { icon: "validate-exposure", color: "text-green", x: 182, y: 56 },
  { icon: "sample-report", color: "text-orange-light", x: 330, y: 180 },
  { icon: "safety-and-control", color: "text-orange-light", x: 20, y: 610 },
  { icon: "map-attack-surface", color: "text-amber", x: 182, y: 790 },
  { icon: "blog", color: "text-orange-light", x: 286, y: 620 },
];

type PixelIconsProps = {
  icons: readonly PixelIcon[];
  /** Size of the design they are placed in. */
  width: number;
  height: number;
  className: string;
};

function PixelIcons({ icons, width, height, className }: PixelIconsProps) {
  return icons.map(({ icon, color, x, y }) => (
    <span
      key={`${x}-${y}`}
      className={`absolute bg-ink p-2 opacity-60 ${color} ${className}`}
      style={{ left: `${(x / width) * 100}%`, top: `${(y / height) * 100}%` }}
    >
      <span
        className="block size-full bg-current mask-contain mask-center mask-no-repeat"
        style={{ maskImage: `url(/icons/nav/${icon}.svg)` }}
      />
    </span>
  ));
}

/** Landscape screens get the wide design, upright ones the phone design. */
export default function BackdropArt() {
  return (
    <>
      <Ascii404 art={wideArt} className="upright:hidden" />
      <PixelIcons
        icons={wideIcons}
        width={1440}
        height={907}
        className="size-[42px] upright:hidden"
      />
      <Ascii404 art={tallArt} className="not-upright:hidden" />
      <PixelIcons
        icons={tallIcons}
        width={393}
        height={852}
        className="size-[30px] not-upright:hidden"
      />
    </>
  );
}
