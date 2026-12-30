/** What comes towards the runner in the footer game, and when. */

export type ObstacleKind =
  /** One block. */
  | "block"
  /** Two or three towers, cleared in one jump. */
  | "towers"
  /** Hovers at head height. The runner passes under it, but not mid-jump. */
  | "drone"
  /** Rides up and down. */
  | "lift"
  /** Comes in faster than the ground. */
  | "rush"
  /** Shoots up out of the ground when the runner is near. */
  | "riser";

/** One rectangle of an obstacle. Every one gets its own element. */
export type Part = {
  /** From the left edge of the obstacle. */
  offset: number;
  width: number;
  height: number;
};

/** Every level brings a new kind of obstacle, and another colour. */
const LEVELS: readonly { points: number; kind: ObstacleKind }[] = [
  { points: 0, kind: "block" },
  { points: 60, kind: "towers" },
  { points: 150, kind: "drone" },
  { points: 270, kind: "lift" },
  { points: 420, kind: "rush" },
  { points: 600, kind: "riser" },
];
/** After the last level only the colour changes, this often. */
const LATER_LEVEL = 200;

export const TONES = ["green", "orange", "lilac"] as const;

/** How far up a lift goes, and how long up and down takes. */
export const LIFT = { travel: 36, period: 1.1 };
/** Room for the runner to stand under a drone. */
export const DRONE_BOTTOM = 66;

const random = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export function getLevel(points: number) {
  const last = LEVELS.length - 1;
  const later = Math.floor((points - LEVELS[last].points) / LATER_LEVEL);
  if (later >= 0) return last + later;
  return LEVELS.findIndex((_, index) => points < LEVELS[index + 1].points);
}

/** A kind the level allows. The newer kinds come up more often. */
export function pickKind(level: number, previous: ObstacleKind): ObstacleKind {
  const kinds = LEVELS.slice(0, level + 1)
    .map(({ kind }) => kind)
    .filter((kind) => kind !== previous || level === 0);
  return kinds[Math.floor(kinds.length * Math.random() ** 0.75)];
}

/** The kind that is new in this level, if there is one. */
export function getNewKind(level: number): ObstacleKind | undefined {
  return LEVELS[level]?.kind;
}

/**
 * The rectangles of an obstacle. `getWidest` tells how wide something of a
 * height can be for a full jump to clear it, so that there is always a way.
 */
export function createParts(
  kind: ObstacleKind,
  getWidest: (tall: number) => number,
): Part[] {
  if (kind === "drone") {
    return [{ offset: 0, width: Math.round(random(70, 130)), height: 46 }];
  }

  if (kind === "towers") {
    const tallest = random(58, 96);
    const count = getWidest(tallest) > 130 && Math.random() < 0.55 ? 3 : 2;
    const total = clamp(getWidest(tallest), 58, 56 * count);
    const gap = 10;
    const width = Math.round((total - gap * (count - 1)) / count);
    // Steps up, steps down, or stands tall in the middle.
    const peak = Math.floor(Math.random() * count);
    return Array.from({ length: count }, (_, index) => ({
      offset: index * (width + gap),
      width,
      height: Math.round(tallest * (1 - 0.32 * Math.abs(index - peak))),
    }));
  }

  const ranges = {
    block: [34, 100],
    lift: [34, 56],
    rush: [32, 62],
    riser: [74, 104],
  } as const;
  const [lowest, highest] = ranges[kind];
  const height = Math.round(random(lowest, highest));
  const top = kind === "lift" ? height + LIFT.travel : height;
  const width = Math.round(random(28, clamp(getWidest(top), 30, 130)));
  return [{ offset: 0, width, height }];
}
