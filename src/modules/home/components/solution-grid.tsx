import type { SolutionIllustrationName } from "../home.types";
import { BLANK, grids, tones } from "./solution-illustration.data";

const CELL = 32;
/** From the start of one cell to the start of the next. */
const STEP = 37;
const EDGE = 1.25;

type Cell = { x: number; y: number; size: number };

/** The cells of a grid, by the letter they have there. */
function getCells(rows: readonly string[]) {
  const cells: Record<string, Cell[]> = {};
  rows.forEach((row, rowIndex) => {
    Array.from(row).forEach((letter, columnIndex) => {
      if (letter === " ") return;
      const isLarge = letter !== letter.toLowerCase();
      (cells[letter] ??= []).push({
        x: 17.75 + columnIndex * STEP,
        y: 33 + rowIndex * STEP,
        size: isLarge ? CELL + STEP : CELL,
      });
    });
  });
  return cells;
}

/** One path with a square for every cell, `inset` from its edges. */
function getSquares(cells: Cell[], inset = 0) {
  return cells
    .map(({ x, y, size }) => {
      const side = size - inset * 2;
      return `M${x + inset} ${y + inset}h${side}v${side}h${-side}z`;
    })
    .join("");
}

function getBases(cells: Cell[]) {
  return cells
    .map(({ x, y, size }) => `M${x} ${y + size}h${size}v2.4h${-size}z`)
    .join("");
}

/** Each side is its own line, so that the dashes meet in the corners. */
function getDashedSides(cells: Cell[]) {
  const near = EDGE / 2;
  const far = CELL - near;
  return cells
    .map(
      ({ x, y }) =>
        `M${x} ${y + near}h${CELL}M${x} ${y + far}h${CELL}M${x + near} ${y}v${CELL}M${x + far} ${y}v${CELL}`,
    )
    .join("");
}

/** The coloured cells in the browser window. */
export function SolutionGrid({ name }: { name: SolutionIllustrationName }) {
  return Object.entries(getCells(grids[name])).map(([letter, cells]) => {
    if (letter === BLANK) {
      return (
        <path
          key={letter}
          d={getDashedSides(cells)}
          stroke="#353535"
          strokeOpacity={0.28}
          strokeWidth={EDGE}
          strokeDasharray="3.2"
          strokeDashoffset={1.6}
        />
      );
    }
    const tone = tones[letter];
    return (
      <g key={letter}>
        <path
          d={getBases(cells)}
          fill={tone.base}
          fillOpacity={tone.baseOpacity}
        />
        <path
          d={getSquares(cells)}
          fill={tone.fill}
          fillOpacity={tone.fillOpacity}
        />
        <path
          d={getSquares(cells, EDGE / 2)}
          stroke={tone.edge}
          strokeOpacity={tone.edgeOpacity}
          strokeWidth={EDGE}
        />
      </g>
    );
  });
}
