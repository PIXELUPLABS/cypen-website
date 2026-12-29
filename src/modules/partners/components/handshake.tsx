import { brightCells, handshakeRows } from "./handshake.art";

type Cell = readonly [row: number, column: number];

/** The sleeves carry on past the design, for screens wider than it. */
const SLEEVE = 100;

/** The width of a letter. Unlike `ch`, it holds while the font loads. */
const toEm = (letters: number) => `${+(letters * 0.6).toFixed(1)}em`;

const text = handshakeRows
  .map((row) =>
    row.startsWith("/")
      ? "/".repeat(SLEEVE) + row + "/".repeat(SLEEVE)
      : " ".repeat(SLEEVE) + row,
  )
  .join("\n");

/** Letters that light up now and then: scattered, but the same every time. */
function pickCells(count: number): Cell[] {
  const cells = handshakeRows.flatMap((row, rowIndex) =>
    [...row].flatMap((letter, column) =>
      letter === " " ? [] : [[rowIndex, column] as const],
    ),
  );
  let seed = 7;
  return Array.from({ length: count }, () => {
    seed = (seed * 16807) % 2147483647;
    return cells[seed % cells.length];
  });
}

const split = (cells: readonly Cell[], count: number) =>
  Array.from({ length: count }, (_, group) =>
    cells.filter((_, index) => index % count === group),
  );

/** The letters of a group fade together, and each group at its own pace. */
const groups = [
  ...split(brightCells, 3).map((cells) => ({ cells, isBright: true })),
  ...split(pickCells(200), 10).map((cells) => ({ cells, isBright: false })),
].map((group, index) => ({
  ...group,
  // A fade takes a quarter of this: 2.4 to 3.6 seconds.
  duration: 9.6 + ((index * 5) % 13) * 0.4,
  delay: -((index * 3.7) % 12),
}));

/**
 * A handshake drawn in characters. Only the brightness of its letters moves,
 * from 16% to 40% white, by fading a lighter copy of them in and out.
 */
export function Handshake({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-[31em] overflow-hidden font-mono text-[clamp(4.994px,4.994px+(100vw-393px)*0.00848,13.873px)] leading-none opacity-80 select-none [content-visibility:auto] ${className}`}
    >
      <div className="absolute top-0 left-1/2 w-[103.8em] -translate-x-1/2 lg:ml-[-5px]">
        <pre
          className="absolute top-0 font-mono text-white/16"
          style={{ left: toEm(-SLEEVE) }}
        >
          {text}
        </pre>
        {groups.map(({ cells, isBright, duration, delay }, index) => (
          <div
            key={index}
            className={`absolute inset-x-0 top-0 h-[31em] animate-glimmer text-white/28.5 ${isBright ? "" : "opacity-0"}`}
            style={{
              animationDuration: `${duration.toFixed(1)}s`,
              animationDelay: `${delay.toFixed(1)}s`,
            }}
          >
            {cells.map(([row, column], cellIndex) => (
              <span
                key={cellIndex}
                className="absolute"
                style={{ top: `${row}em`, left: toEm(column) }}
              >
                {handshakeRows[row][column]}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
