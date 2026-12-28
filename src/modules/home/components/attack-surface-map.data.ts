/*
 * Positions for `AttackSurfaceMap`, taken from the Figma storyboard. They all
 * share one ground, measured from the middle of the "Known assets" tile.
 */

type System = { kind: "ai" | "ghost" | "risky"; x: number; y: number };

/** The camera of each map frame: where the known tile sits, and how large. */
export const cameras = {
  known: { x: 573.18, y: 322.82, scale: 2.38, systemSize: 1.21 },
  grown: { x: 544, y: 300, scale: 1, systemSize: 1 },
  merged: { x: 555, y: 318, scale: 0.4706, systemSize: 0.678 },
  cve: { x: 544, y: 360, scale: 0.6588, systemSize: 0.806 },
} as const;

/** In painting order, back to front. `isLate` tiles join at the CVE frame. */
export const tiles = [
  { id: 15, x: 170.0, y: -194.29, pulse: 0, isLate: true },
  { id: 1, x: 85.0, y: -145.72, pulse: 0.0225, isLate: false },
  { id: 16, x: -255.0, y: -145.71, pulse: 0, isLate: true },
  { id: 2, x: -170.0, y: -97.14, pulse: 0.0225, isLate: false },
  { id: 3, x: 0.0, y: -97.14, pulse: 0.0225, isLate: false },
  { id: 17, x: -255.0, y: -48.57, pulse: 0, isLate: true },
  { id: 4, x: -85.0, y: -48.57, pulse: 0.0225, isLate: false },
  { id: 5, x: 85.0, y: -48.57, pulse: 0.0225, isLate: false },
  { id: 6, x: 255.0, y: -48.57, pulse: 0.0225, isLate: false },
  { id: 7, x: -170.0, y: -0.0, pulse: 0.0225, isLate: false },
  { id: 8, x: 170.0, y: -0.0, pulse: 0.0225, isLate: false },
  { id: 9, x: -85.0, y: 48.57, pulse: 0.09, isLate: false },
  { id: 10, x: 85.0, y: 48.57, pulse: 0.09, isLate: false },
  { id: 18, x: 255.0, y: 48.57, pulse: 0, isLate: true },
  { id: 11, x: -170.0, y: 97.14, pulse: 0.09, isLate: false },
  { id: 12, x: 0.0, y: 97.14, pulse: 0.09, isLate: false },
  { id: 13, x: 170.0, y: 97.14, pulse: 0.09, isLate: false },
  { id: 19, x: -255.0, y: 145.71, pulse: 0, isLate: true },
  { id: 14, x: 85.0, y: 145.71, pulse: 0.0225, isLate: false },
  { id: 20, x: 255.0, y: 145.71, pulse: 0, isLate: true },
  { id: 21, x: 170.0, y: 194.29, pulse: 0, isLate: true },
];

export const knownSystems: System[] = [
  { kind: "ai", x: 53.6, y: 12.0 },
  { kind: "ghost", x: 68.8, y: -15.2 },
  { kind: "ghost", x: -9.6, y: 104.9 },
  { kind: "ghost", x: 93.8, y: 4.0 },
  { kind: "ghost", x: 42.2, y: -75.5 },
  { kind: "ghost", x: -171.2, y: 4.2 },
];

export const grownSystems: System[] = [
  { kind: "ai", x: 133.7, y: -166.4 },
  { kind: "ghost", x: -191.5, y: -133.4 },
  { kind: "ghost", x: 125.1, y: -120.1 },
  { kind: "ai", x: -123.5, y: -119.2 },
  { kind: "risky", x: -233.8, y: -109.2 },
  { kind: "ai", x: -234.8, y: -85.6 },
  { kind: "risky", x: 232.0, y: -84.0 },
  { kind: "ghost", x: 283.3, y: -80.9 },
  { kind: "ai", x: 198.2, y: -64.6 },
  { kind: "ai", x: -186.8, y: -58.2 },
  { kind: "ai", x: 324.3, y: -57.5 },
  { kind: "ai", x: -191.0, y: -36.6 },
  { kind: "risky", x: 300.8, y: -26.2 },
  { kind: "ghost", x: -238.5, y: -9.4 },
  { kind: "ai", x: 209.0, y: 26.3 },
  { kind: "ghost", x: 221.3, y: 77.9 },
  { kind: "ghost", x: -114.9, y: 114.2 },
  { kind: "ghost", x: 213.8, y: 120.7 },
  { kind: "ai", x: -153.2, y: 136.1 },
  { kind: "ai", x: 129.7, y: 168.7 },
];

export const cveSystems: System[] = [
  { kind: "ai", x: -272.5, y: -184.3 },
  { kind: "ghost", x: 42.9, y: -170.2 },
  { kind: "ai", x: -315.8, y: -159.5 },
  { kind: "risky", x: 148.1, y: -133.2 },
  { kind: "ai", x: -128.6, y: -122.0 },
  { kind: "ghost", x: -293.4, y: -119.1 },
  { kind: "ghost", x: 106.5, y: -109.4 },
  { kind: "ghost", x: 232.6, y: -84.3 },
  { kind: "ai", x: 107.8, y: -84.1 },
  { kind: "risky", x: 288.5, y: -78.0 },
  { kind: "ghost", x: -290.6, y: -76.8 },
  { kind: "ai", x: 200.7, y: -66.1 },
  { kind: "ai", x: 143.8, y: -63.5 },
  { kind: "risky", x: -324.1, y: -39.4 },
  { kind: "ai", x: -274.9, y: -11.3 },
  { kind: "ghost", x: 308.8, y: 66.4 },
  { kind: "ai", x: -285.7, y: 114.7 },
  { kind: "risky", x: -47.5, y: 118.6 },
  { kind: "ai", x: -135.7, y: 126.1 },
  { kind: "ai", x: 33.7, y: 165.0 },
  { kind: "risky", x: -299.8, y: 168.7 },
  { kind: "ai", x: 299.5, y: 168.9 },
  { kind: "ai", x: -223.1, y: 176.1 },
  { kind: "risky", x: 234.7, y: 205.9 },
  { kind: "ghost", x: 199.1, y: 226.2 },
];

export const edges = {
  known: "M0.34 -48.65L85.44 -0.02L0.34 48.6L-84.75 -0.02L0.34 -48.65Z",
  grown:
    "M85 -194.29L0 -145.72L-85 -97.15L-170 -145.72L-255 -97.15L-170 -48.58L-255 0L-170 48.57L-255 97.14L-170 145.71L-85 97.14L0 145.71L85 194.28L170 145.71L255 97.14L170 48.57L255 0L340 -48.58L255 -97.15L170 -48.58L85 -97.15L170 -145.72L85 -194.29Z",
  cve: "M170 -242.86L85 -194.29L0 -145.71L-85 -97.14L-170 -145.71L-255 -194.29L-340 -145.71L-255 -97.14L-340 -48.57L-255 0L-170 48.57L-255 97.14L-340 145.71L-255 194.29L-170 145.71L-85 97.14L0 145.71L85 194.29L170 242.86L255 194.29L340 145.71L255 97.14L340 48.57L255 0L340 -48.57L255 -97.14L170 -48.57L85 -97.14L170 -145.71L255 -194.29L170 -242.86Z",
};
