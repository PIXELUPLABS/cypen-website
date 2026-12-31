import type { SolutionIllustrationName } from "../home.types";

type Tone = {
  fill: string;
  fillOpacity: number;
  edge: string;
  edgeOpacity: number;
  /** The hard shadow under the cell. */
  base: string;
  baseOpacity: number;
};

const orange = "#d56700";

function getQuietTone(fill: string, fillOpacity: number): Tone {
  return {
    fill,
    fillOpacity,
    edge: "#212121",
    edgeOpacity: 0.05,
    base: "#000",
    baseOpacity: 0.18,
  };
}

function getTone(fill: string, fillOpacity: number, line: string): Tone {
  return {
    fill,
    fillOpacity,
    edge: line,
    edgeOpacity: 1,
    base: line,
    baseOpacity: 1,
  };
}

/** The letters used in the grids below. A capital letter fills 2×2 cells. */
export const tones: Record<string, Tone> = {
  // An asset you know about, and one on the way of an exploit.
  k: getQuietTone("#191919", 0.12),
  p: getQuietTone("#ff7100", 0.1),
  // Found assets, new vulnerabilities, and weaknesses that get worse.
  a: getTone("#ff7100", 0.16, orange),
  b: getTone("#ff7100", 0.22, orange),
  c: getTone("#ff7100", 0.35, orange),
  d: getTone("#ff7100", 0.42, orange),
  e: getTone("#ff7100", 0.65, orange),
  E: getTone("#ff7100", 1, orange),
  // Fixed.
  f: getTone("#65cc5c", 0.32, "#208717"),
  F: getTone("#65cc5c", 0.32, "#208717"),
  // Changed.
  g: getTone("#ad78d7", 0.3, "#8a45c4"),
  // Continuous testing.
  T: getTone("#1c1c1c", 1, "#000"),
};

/** An outlined cell with nothing in it yet. */
export const BLANK = ".";

/** Six rows of six cells. A space is a cell covered by a capital letter. */
export const grids: Record<SolutionIllustrationName, readonly string[]> = {
  visibility: ["kkkk..", "kkkkk.", "akkka.", "kkk...", "kk..c.", "k....."],
  depth: ["bkkkkk", "ppdkkk", "kkpkkk", "kkpekk", "kkkkE ", "kkkk  "],
  remediate: ["fkkkkk", "kkfkkk", "kkkkkk", "kkkfkk", "kkkkF ", "kkkk  "],
  continuous: ["kkkkkk", "kgkkck", "kkT kk", "kk  kk", "kkkkfk", "kkkkkk"],
};

/** What the grids look like before their story starts. */
export const gridsBefore: Record<SolutionIllustrationName, readonly string[]> =
  {
    visibility: ["kkkk..", "kkkkk.", ".kkk..", "kkk...", "kk....", "k....."],
    depth: Array<string>(6).fill("kkkkkk"),
    remediate: ["bkkkkk", "kkdkkk", "kkkkkk", "kkkekk", "kkkkE ", "kkkk  "],
    continuous: Array<string>(6).fill("kkkkkk"),
  };

/** When cells change, in milliseconds, by their row and column. */
export const cellMoments: Record<
  SolutionIllustrationName,
  Record<string, number>
> = {
  visibility: { "2-0": 460, "2-4": 460, "4-4": 820 },
  depth: {
    "0-0": 0,
    "1-0": 200,
    "1-1": 380,
    "1-2": 520,
    "2-2": 720,
    "3-2": 890,
    "3-3": 1060,
    "4-4": 1400,
  },
  remediate: { "4-4": 1350, "3-3": 1650, "1-2": 1850, "0-0": 2050 },
  continuous: { "2-2": 0, "1-1": 250, "1-4": 750, "4-4": 1250 },
};

export type Wave = {
  /** When it first starts, and how long until the next one. */
  at: number;
  period: number;
  /** Where it spreads from. Without it, it goes down the grid. */
  center?: { x: number; y: number };
};

/** The movement that goes through the grid again and again. */
export const waves: Partial<Record<SolutionIllustrationName, Wave>> = {
  visibility: { at: 0, period: 6000 },
  depth: { at: 1420, period: 5000, center: { x: 200.25, y: 215.5 } },
  remediate: { at: 1370, period: 6000, center: { x: 200.25, y: 215.5 } },
};

/** The part of the dithered picture behind the window. */
export const textures: Record<SolutionIllustrationName, string> = {
  visibility: "/images/home/solution-visibility-pattern",
  depth: "/images/home/solution-depth-pattern",
  remediate: "/images/home/solution-testing-pattern",
  continuous: "/images/home/solution-testing-pattern",
};
