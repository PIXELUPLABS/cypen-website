import type { CSSProperties } from "react";
import type { SolutionIllustrationName } from "../home.types";
import {
  BLANK,
  cellMoments,
  grids,
  gridsBefore,
  tones,
  type Wave,
  waves,
} from "./solution-illustration.data";
import { WarningSign } from "./solution-details";
import styles from "./solution-motion.module.css";

const CELL = 32;
/** From the start of one cell to the start of the next. */
const STEP = 37;
const EDGE = 1.25;

type CellData = {
  id: string;
  letter: string;
  x: number;
  y: number;
  size: number;
};

function getCells(rows: readonly string[]): CellData[] {
  return rows.flatMap((row, rowIndex) =>
    Array.from(row).flatMap((letter, columnIndex) => {
      if (letter === " ") return [];
      const isLarge = letter !== letter.toLowerCase();
      return {
        id: `${rowIndex}-${columnIndex}`,
        letter,
        x: 17.75 + columnIndex * STEP,
        y: 33 + rowIndex * STEP,
        size: isLarge ? CELL + STEP : CELL,
      };
    }),
  );
}

function Cell({ letter, x, y, size }: CellData) {
  if (letter === BLANK) {
    const near = EDGE / 2;
    const far = CELL - near;
    return (
      // Each side is its own line, so that the dashes meet in the corners.
      <path
        d={`M${x} ${y + near}h${CELL}M${x} ${y + far}h${CELL}M${x + near} ${y}v${CELL}M${x + far} ${y}v${CELL}`}
        stroke="#353535"
        strokeOpacity={0.28}
        strokeWidth={EDGE}
        strokeDasharray="3.2"
        strokeDashoffset={1.6}
      />
    );
  }

  const tone = tones[letter];
  const inset = EDGE / 2;
  const side = size - EDGE;
  return (
    <>
      <path
        d={`M${x} ${y + size}h${size}v2.4h${-size}z`}
        fill={tone.base}
        fillOpacity={tone.baseOpacity}
      />
      <path
        d={`M${x} ${y}h${size}v${size}h${-size}z`}
        fill={tone.fill}
        fillOpacity={tone.fillOpacity}
      />
      <path
        d={`M${x + inset} ${y + inset}h${side}v${side}h${-side}z`}
        stroke={tone.edge}
        strokeOpacity={tone.edgeOpacity}
        strokeWidth={EDGE}
      />
    </>
  );
}

/** How far a wave pushes a cell, and when it gets there. */
function getShove({ x, y }: CellData, { at, period, center }: Wave) {
  if (!center) {
    return {
      // As fast as the scan, and once, like it.
      "--at": Math.round(at + (y - 30) * 4.9),
      "--times": 1,
      "--period": `${period}ms`,
      "--x": "0px",
      "--y": "3px",
    } as CSSProperties;
  }
  const dx = x + CELL / 2 - center.x;
  const dy = y + CELL / 2 - center.y;
  const distance = Math.hypot(dx, dy);
  const push = (14 * Math.exp(-distance / 100)) / distance;
  return {
    "--at": Math.round(at + distance * 2.4),
    "--period": `${period}ms`,
    "--x": `${(dx * push).toFixed(2)}px`,
    "--y": `${(dy * push).toFixed(2)}px`,
  } as CSSProperties;
}

/** The cells in the browser window. */
export function SolutionGrid({ name }: { name: SolutionIllustrationName }) {
  const cells = getCells(grids[name]);
  const moments = cellMoments[name];
  const wave = waves[name];
  const before = getCells(gridsBefore[name]).filter(
    ({ id, letter }) => cells.find((cell) => cell.id === id)?.letter !== letter,
  );

  return (
    <>
      <g className={styles.before}>
        {before.map((cell) => (
          <Cell key={cell.id} {...cell} />
        ))}
        {name === "remediate" && <WarningSign />}
      </g>
      {cells
        .filter(({ id }) => !(id in moments))
        .map((cell) => (
          <g
            key={cell.id}
            className={wave && cell.letter !== BLANK ? styles.shove : undefined}
            style={wave && getShove(cell, wave)}
          >
            <Cell {...cell} />
          </g>
        ))}
      {cells
        .filter(({ id }) => id in moments)
        .map((cell) => (
          <g
            key={cell.id}
            className={styles.pop}
            style={{ "--at": moments[cell.id] } as CSSProperties}
          >
            {/* Hides the cell it replaces. */}
            <path
              className={styles.before}
              d={`M${cell.x} ${cell.y}h${cell.size}v${cell.size + 2.4}h${-cell.size}z`}
              fill="#fff"
            />
            <Cell {...cell} />
          </g>
        ))}
    </>
  );
}
