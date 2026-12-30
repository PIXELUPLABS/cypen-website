/** The seven storyboard frames, plus the moments between them. */
export const cardSteps = {
  known: 1,
  grown: 2,
  spotted: 3,
  merged: 4,
  nextEdge: 5,
  cve: 6,
  beam: 7,
  unsure: 8,
  report: 9,
  faster: 10,
  flood: 11,
  exploitable: 12,
} as const;

/** The step that shows each slide best as a still picture. */
export const STILL_STEPS = [
  cardSteps.spotted,
  cardSteps.unsure,
  cardSteps.exploitable,
] as const;

/** When each step above starts, in milliseconds. */
export const CARD_MOMENTS = [
  300, 2600, 4700, 7400, 8500, 11400, 12700, 13500, 17600, 19600, 21400, 23600,
] as const;
